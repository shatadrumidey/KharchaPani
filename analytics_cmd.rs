use rusqlite::Connection;
use crate::error::AppError;

/// Opens (or creates) an encrypted SQLCipher database at the given path,
/// using the provided raw key bytes derived from the user's password.
///
/// Applies all required PRAGMA settings for SQLCipher 4.x security and
/// enables WAL mode for improved concurrent read performance.
pub fn open_db(path: &str, key_hex: &str) -> Result<Connection, AppError> {
    let conn = Connection::open(path)?;

    // SQLCipher 4.x hardened settings — MUST be set BEFORE the key
    conn.execute_batch("
        PRAGMA cipher_page_size = 4096;
        PRAGMA kdf_iter = 256000;
        PRAGMA cipher_hmac_algorithm = HMAC_SHA512;
        PRAGMA cipher_kdf_algorithm = PBKDF2_HMAC_SHA512;
    ")?;

    // Apply SQLCipher encryption key
    conn.execute_batch(&format!("PRAGMA key = \"x'{}'\";", key_hex))?;

    // Verify the key works by running a test query
    conn.execute_batch("SELECT count(*) FROM sqlite_master;")?;

    // Performance & reliability settings (after key since they don't affect encryption)
    conn.execute_batch("
        PRAGMA journal_mode = WAL;
        PRAGMA busy_timeout = 5000;
        PRAGMA foreign_keys = ON;
        PRAGMA synchronous = NORMAL;
    ")?;

    Ok(conn)
}
