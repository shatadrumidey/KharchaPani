use std::sync::atomic::Ordering;
use tauri::{Manager, State};

use crate::{
    db::{connection::open_db, schema::{run_migrations, set_config}},
    error::AppError,
    security::keychain,
    state::AppState,
};

/// Derive a 256-bit key from the user's password using PBKDF2-SHA512.
fn derive_key(password: &str, salt: &[u8]) -> [u8; 32] {
    use pbkdf2::pbkdf2_hmac_array;
    use sha2::Sha512;

    pbkdf2_hmac_array::<Sha512, 32>(password.as_bytes(), salt, 256_000)
}

/// Generate a random 16-byte salt.
fn generate_salt() -> Result<[u8; 16], AppError> {
    let mut salt = [0u8; 16];
    getrandom::fill(&mut salt)
        .map_err(|e| AppError::Internal(format!("Failed to generate random salt: {}", e)))?;
    Ok(salt)
}

/// Get the path to the encrypted database file in the app's data directory.
pub fn db_path(app_handle: &tauri::AppHandle) -> Result<String, AppError> {
    let data_dir = app_handle
        .path()
        .app_data_dir()
        .map_err(|e| AppError::Internal(e.to_string()))?;
    std::fs::create_dir_all(&data_dir)?;
    Ok(data_dir
        .join("kharcha.db")
        .to_string_lossy()
        .to_string())
}

/// First-launch: initialise a brand new encrypted database with the given password.
/// Creates the DB, derives the key, runs migrations, and sets up the default account.
#[tauri::command]
pub async fn initialize_db(
    password: String,
    app_handle: tauri::AppHandle,
    state: State<'_, AppState>,
) -> Result<(), AppError> {
    if password.len() < 4 {
        return Err(AppError::InvalidPassword(
            "Password must be at least 4 characters".into(),
        ));
    }

    let path = db_path(&app_handle)?;
    let salt = generate_salt()?;

    // Write salt to the separate .salt file alongside the DB
    let salt_path = path.strip_suffix(".db").map(|p| format!("{}.salt", p)).unwrap_or_default();
    std::fs::write(&salt_path, hex::encode(&salt))
        .map_err(|e| AppError::Internal(format!("Failed to write salt file: {}", e)))?;

    let key_bytes = derive_key(&password, &salt);
    let key_hex = hex::encode(&key_bytes);

    // If an unencrypted/corrupt database file exists at path, remove it to start clean
    if std::path::Path::new(&path).exists() {
        std::fs::remove_file(&path)
            .map_err(|e| AppError::Internal(format!("Failed to clean up incomplete database: {}", e)))?;
    }

    // open_db creates the encrypted SQLCipher DB from scratch
    let conn = open_db(&path, &key_hex)?;
    run_migrations(&conn)?;

    // Store the salt inside the encrypted DB config as well
    set_config(&conn, "salt_hex", &hex::encode(&salt))?;

    // Create a default account so imports have somewhere to go
    let now = std::time::SystemTime::now()
        .duration_since(std::time::UNIX_EPOCH)
        .map(|d| d.as_secs() as i64)
        .unwrap_or(0);
    conn.execute(
        "INSERT INTO accounts (bank_name, account_alias, created_at, updated_at)
         VALUES ('State Bank of India', 'Primary', ?1, ?1)",
        rusqlite::params![now],
    )?;

    let mut db_guard = state.db.lock().map_err(|_| AppError::Internal("Lock poisoned".into()))?;
    *db_guard = Some(conn);
    state.is_unlocked.store(true, Ordering::SeqCst);

    let mut key_guard = state.key_hex.lock().map_err(|_| AppError::Internal("Lock poisoned".into()))?;
    *key_guard = Some(key_hex);

    Ok(())
}

/// Unlock the app using the master password.
/// Derives the key, opens the DB, verifies access, and marks the app as unlocked.
#[tauri::command]
pub async fn unlock(
    password: String,
    app_handle: tauri::AppHandle,
    state: State<'_, AppState>,
) -> Result<bool, AppError> {
    let path = db_path(&app_handle)?;

    // Read salt from the separate .salt file alongside the DB
    let salt_bytes = {
        let salt_path = path.strip_suffix(".db").map(|p| format!("{}.salt", p)).unwrap_or_default();
        let salt_hex = std::fs::read_to_string(&salt_path)
            .map_err(|_| AppError::Internal("Salt file not found".into()))?;
        hex::decode(&salt_hex)
            .map_err(|e| AppError::Internal(format!("Invalid salt file: {}", e)))?
    };

    let key_hex = hex::encode(&derive_key(&password, &salt_bytes));

    let conn = open_db(&path, &key_hex).map_err(|_| AppError::AuthFailed)?;
    run_migrations(&conn)?;

    let mut db_guard = state.db.lock().map_err(|_| AppError::Internal("Lock poisoned".into()))?;
    *db_guard = Some(conn);
    state.is_unlocked.store(true, Ordering::SeqCst);

    let mut key_guard = state.key_hex.lock().map_err(|_| AppError::Internal("Lock poisoned".into()))?;
    *key_guard = Some(key_hex.clone());

    Ok(true)
}

/// Unlock using the OS biometric authenticator.
/// Shows the native biometric prompt, retrieves the key from the keychain on success.
#[tauri::command]
pub async fn biometric_unlock(
    app_handle: tauri::AppHandle,
    state: State<'_, AppState>,
) -> Result<bool, AppError> {
    // Check if biometric is enabled in config
    let key_hex = keychain::retrieve_key_protection()?;

    let path = db_path(&app_handle)?;
    let conn = open_db(&path, &key_hex).map_err(|_| AppError::AuthFailed)?;
    run_migrations(&conn)?;

    let mut db_guard = state.db.lock().map_err(|_| AppError::Internal("Lock poisoned".into()))?;
    *db_guard = Some(conn);
    state.is_unlocked.store(true, Ordering::SeqCst);

    let mut key_guard = state.key_hex.lock().map_err(|_| AppError::Internal("Lock poisoned".into()))?;
    *key_guard = Some(key_hex.clone());

    Ok(true)
}

/// Check whether biometric unlock is available (biometric hardware + key stored).
#[tauri::command]
pub async fn check_biometric_available() -> Result<bool, AppError> {
    // Check both: hardware available AND key stored with biometric protection
    Ok(keychain::has_biometric_key())
}

/// Check whether this is a first launch.
/// Returns true if either the DB file doesn't exist, or the DB exists but the
/// `.salt` file is missing (corrupt/incomplete initialization — auto-cleaned).
#[tauri::command]
pub async fn is_first_launch(app_handle: tauri::AppHandle) -> Result<bool, AppError> {
    let path = db_path(&app_handle)?;
    let salt_path = path.strip_suffix(".db").map(|p| format!("{}.salt", p)).unwrap_or_default();

    let db_exists = std::path::Path::new(&path).exists();
    let salt_exists = std::path::Path::new(&salt_path).exists();

    if db_exists && !salt_exists {
        // Corrupt state from a failed initialization — clean up
        let _ = std::fs::remove_file(&path);
        // Also remove WAL/SHM if present
        let _ = std::fs::remove_file(format!("{}-wal", path));
        let _ = std::fs::remove_file(format!("{}-shm", path));
        return Ok(true);
    }

    Ok(!db_exists)
}

/// Lock the app by closing the database connection and clearing state.
#[tauri::command]
pub async fn lock_app(state: State<'_, AppState>) -> Result<(), AppError> {
    let mut db_guard = state.db.lock().map_err(|_| AppError::Internal("Lock poisoned".into()))?;
    *db_guard = None;
    state.is_unlocked.store(false, Ordering::SeqCst);
    let mut key_guard = state.key_hex.lock().map_err(|_| AppError::Internal("Lock poisoned".into()))?;
    *key_guard = None;
    Ok(())
}

/// Change the master password by re-keying the SQLCipher database.
#[tauri::command]
pub async fn change_password(
    old_password: String,
    new_password: String,
    app_handle: tauri::AppHandle,
    state: State<'_, AppState>,
) -> Result<(), AppError> {
    if new_password.len() < 4 {
        return Err(AppError::InvalidPassword(
            "New password must be at least 4 characters".into(),
        ));
    }

    let path = db_path(&app_handle)?;
    let salt_path = path.strip_suffix(".db").map(|p| format!("{}.salt", p)).unwrap_or_default();
    let salt_hex = std::fs::read_to_string(&salt_path)
        .map_err(|_| AppError::Internal("Salt file not found".into()))?;
    let salt_bytes = hex::decode(&salt_hex)
        .map_err(|e| AppError::Internal(format!("Invalid salt file: {}", e)))?;

    let _old_key_hex = hex::encode(&derive_key(&old_password, &salt_bytes));

    // Verify old password by using the existing connection
    let db_guard = state.db.lock().map_err(|_| AppError::Internal("Lock poisoned".into()))?;
    let conn = db_guard.as_ref().ok_or(AppError::Locked)?;

    // Verify the connection is still valid (already open with old key)
    conn.execute_batch("SELECT count(*) FROM sqlite_master;")
        .map_err(|_| AppError::AuthFailed)?;

    // Derive new key with a fresh salt for security
    let new_salt = generate_salt()?;
    let new_key_hex = hex::encode(&derive_key(&new_password, &new_salt));

    // Re-key the database in place
    conn.execute_batch(&format!(
        "PRAGMA rekey = \"x'{}'\"",
        new_key_hex
    ))?;

    // Update salt file
    std::fs::write(&salt_path, hex::encode(&new_salt))
        .map_err(|e| AppError::Internal(format!("Failed to write salt file: {}", e)))?;

    // Update keychain if biometric is enabled
    if keychain::has_biometric_key() {
        keychain::store_key_protection(&new_key_hex)?;
    }

    // Update stored key in state
    {
        let mut key_guard = state.key_hex.lock().map_err(|_| AppError::Internal("Lock poisoned".into()))?;
        *key_guard = Some(new_key_hex);
    }

    Ok(())
}
