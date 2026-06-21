use keyring::Entry;
use crate::error::AppError;

const KEYRING_SERVICE: &str = "com.kharchapani.app";
const KEYRING_USER: &str = "db_key";

fn get_entry() -> Result<Entry, AppError> {
    Entry::new(KEYRING_SERVICE, KEYRING_USER)
        .map_err(|e| AppError::Internal(e.to_string()))
}

/// Store the derived key hex in the OS keychain with biometric/OS protection.
pub fn store_key_protection(key_hex: &str) -> Result<(), AppError> {
    let entry = get_entry()?;
    entry
        .set_password(key_hex)
        .map_err(|e| AppError::Internal(format!("Keychain store failed: {}", e)))?;
    Ok(())
}

/// Retrieve the stored key hex from the OS keychain.
/// On platforms that support it, this triggers the biometric/OS authentication prompt.
pub fn retrieve_key_protection() -> Result<String, AppError> {
    let entry = get_entry()?;
    entry
        .get_password()
        .map_err(|e| AppError::Internal(format!("Keychain retrieve failed: {}", e)))
}

/// Delete the stored key from the OS keychain.
pub fn delete_key() -> Result<(), AppError> {
    let entry = get_entry()?;
    entry
        .delete_credential()
        .map_err(|e| AppError::Internal(format!("Keychain delete failed: {}", e)))?;
    Ok(())
}

/// Check whether a biometric key is stored (biometric unlock is available).
pub fn has_biometric_key() -> bool {
    retrieve_key_protection().is_ok()
}
