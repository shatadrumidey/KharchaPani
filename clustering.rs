use std::sync::atomic::Ordering;
use tauri::{Manager, State};
use crate::{
    db::{connection::open_db, schema::run_migrations},
    error::AppError,
    security::auth_cmd::db_path,
    state::AppState,
    sync::drive_client::DriveClient,
};

#[tauri::command]
pub async fn sync_to_drive(app_handle: tauri::AppHandle, state: State<'_, AppState>) -> Result<(), AppError> {
    if !state.is_unlocked.load(Ordering::SeqCst) {
        return Err(AppError::Locked);
    }

    let client = DriveClient::new(&app_handle).await?;

    let db_path = db_path(&app_handle)?;

    // Checkpoint WAL to ensure all data is flushed to the main DB file
    {
        let db = state.db.lock().map_err(|_| AppError::Internal("Lock poisoned".into()))?;
        let conn = db.as_ref().ok_or(AppError::Locked)?;
        conn.execute_batch("PRAGMA wal_checkpoint(TRUNCATE);")?;
    }

    client.upload_backup(std::path::Path::new(&db_path)).await?;

    Ok(())
}

#[tauri::command]
pub async fn restore_from_drive(app_handle: tauri::AppHandle, state: State<'_, AppState>) -> Result<bool, AppError> {
    let client = DriveClient::new(&app_handle).await?;

    let Some(file_id) = client.find_backup().await? else {
        return Ok(false);
    };

    let db_path = db_path(&app_handle)?;

    // Get the encryption key before closing the DB
    let key_hex = {
        let key_guard = state.key_hex.lock().map_err(|_| AppError::Internal("Lock poisoned".into()))?;
        key_guard.clone().ok_or(AppError::Locked)?
    };

    // Close the current DB connection before overwriting
    {
        let mut db_guard = state.db.lock().map_err(|_| AppError::Internal("Lock poisoned".into()))?;
        *db_guard = None;
    }

    // Download the backup
    client.download_backup(&file_id, std::path::Path::new(&db_path)).await?;

    // Verify integrity by opening and running a test query
    let conn = open_db(&db_path, &key_hex).map_err(|_| AppError::SyncError("Restored backup is corrupt or key mismatch".into()))?;
    run_migrations(&conn)?;

    // Restore DB connection and mark as unlocked
    {
        let mut db_guard = state.db.lock().map_err(|_| AppError::Internal("Lock poisoned".into()))?;
        *db_guard = Some(conn);
    }
    state.is_unlocked.store(true, Ordering::SeqCst);

    Ok(true)
}

#[tauri::command]
pub async fn disconnect_google_drive(app_handle: tauri::AppHandle) -> Result<(), AppError> {
    // Delete the local token cache to sign out
    let token_cache = app_handle
        .path()
        .app_data_dir()
        .map_err(|e| AppError::Internal(e.to_string()))?
        .join("token_cache.json");

    if token_cache.exists() {
        std::fs::remove_file(&token_cache)
            .map_err(|e| AppError::Internal(format!("Failed to delete token cache: {}", e)))?;
    }

    // Also remove client_secret.json if present
    let client_secret = app_handle
        .path()
        .app_data_dir()
        .map_err(|e| AppError::Internal(e.to_string()))?
        .join("client_secret.json");

    if client_secret.exists() {
        let _ = std::fs::remove_file(&client_secret);
    }

    // Clear any stored biometric key from the OS keychain
    let _ = crate::security::keychain::delete_key();

    Ok(())
}
