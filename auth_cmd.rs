use rusqlite::Connection;
use crate::error::AppError;

/// Current schema version. Bump this whenever a migration is added.
const _CURRENT_SCHEMA_VERSION: u32 = 1;

/// Run all pending schema migrations against the provided connection.
/// Migrations are version-gated via the `app_config` table and are idempotent.
pub fn run_migrations(conn: &Connection) -> Result<(), AppError> {
    // Ensure app_config exists first (bootstrap table for version tracking)
    conn.execute_batch("
        CREATE TABLE IF NOT EXISTS app_config (
            key   TEXT PRIMARY KEY,
            value TEXT NOT NULL
        );
    ")?;

    // Read current schema version
    let schema_version: u32 = conn
        .query_row(
            "SELECT value FROM app_config WHERE key = 'schema_version'",
            [],
            |row| row.get::<_, String>(0),
        )
        .map(|v| v.parse().unwrap_or(0))
        .unwrap_or(0);

    if schema_version < 1 {
        migration_v1(conn)?;
        set_config(conn, "schema_version", "1")?;
    }

    // Future migrations: if schema_version < 2 { migration_v2(conn)?; set_config(..., "2")?; }

    Ok(())
}

/// Migration v1: Create all core tables and indexes.
fn migration_v1(conn: &Connection) -> Result<(), AppError> {
    conn.execute_batch("
        CREATE TABLE IF NOT EXISTS accounts (
            id                      INTEGER PRIMARY KEY AUTOINCREMENT,
            bank_name               TEXT NOT NULL,
            account_number_masked   TEXT,
            account_alias           TEXT NOT NULL DEFAULT 'Primary',
            created_at              INTEGER NOT NULL,
            updated_at              INTEGER NOT NULL
        );

        CREATE TABLE IF NOT EXISTS transactions (
            id                      INTEGER PRIMARY KEY AUTOINCREMENT,
            account_id              INTEGER NOT NULL REFERENCES accounts(id),
            txn_date                TEXT NOT NULL,
            value_date              TEXT,
            raw_description         TEXT NOT NULL,
            normalized_counterparty TEXT,
            upi_handle              TEXT,
            ref_no                  TEXT,
            amount_paise            INTEGER NOT NULL,
            txn_type                TEXT NOT NULL CHECK(txn_type IN ('DEBIT','CREDIT')),
            balance_paise           INTEGER,
            dedup_hash              TEXT NOT NULL UNIQUE,
            recurring_group_id      INTEGER REFERENCES recurring_groups(id),
            merchant_id             INTEGER REFERENCES merchants(id),
            created_at              INTEGER NOT NULL
        );

        CREATE INDEX IF NOT EXISTS idx_txn_date         ON transactions(txn_date);
        CREATE INDEX IF NOT EXISTS idx_txn_type         ON transactions(txn_type);
        CREATE INDEX IF NOT EXISTS idx_txn_merchant     ON transactions(merchant_id);
        CREATE INDEX IF NOT EXISTS idx_txn_counterparty ON transactions(normalized_counterparty);
        CREATE INDEX IF NOT EXISTS idx_txn_dedup        ON transactions(dedup_hash);

        CREATE TABLE IF NOT EXISTS tags (
            id          INTEGER PRIMARY KEY AUTOINCREMENT,
            name        TEXT NOT NULL UNIQUE,
            color_hex   TEXT NOT NULL DEFAULT '#6366f1',
            icon        TEXT,
            priority    INTEGER NOT NULL DEFAULT 0,
            created_at  INTEGER NOT NULL
        );

        CREATE TABLE IF NOT EXISTS transaction_tags (
            id              INTEGER PRIMARY KEY AUTOINCREMENT,
            transaction_id  INTEGER NOT NULL REFERENCES transactions(id) ON DELETE CASCADE,
            tag_id          INTEGER NOT NULL REFERENCES tags(id) ON DELETE CASCADE,
            created_at      INTEGER NOT NULL,
            UNIQUE(transaction_id, tag_id)
        );

        CREATE INDEX IF NOT EXISTS idx_tt_txn ON transaction_tags(transaction_id);
        CREATE INDEX IF NOT EXISTS idx_tt_tag ON transaction_tags(tag_id);

        CREATE TABLE IF NOT EXISTS event_ranges (
            id          INTEGER PRIMARY KEY AUTOINCREMENT,
            tag_id      INTEGER NOT NULL REFERENCES tags(id) ON DELETE CASCADE,
            start_date  TEXT NOT NULL,
            end_date    TEXT NOT NULL
        );

        CREATE TABLE IF NOT EXISTS merchants (
            id            INTEGER PRIMARY KEY AUTOINCREMENT,
            display_name  TEXT NOT NULL,
            category      TEXT,
            created_at    INTEGER NOT NULL,
            updated_at    INTEGER NOT NULL
        );

        CREATE TABLE IF NOT EXISTS merchant_mappings (
            id                INTEGER PRIMARY KEY AUTOINCREMENT,
            merchant_id       INTEGER NOT NULL REFERENCES merchants(id) ON DELETE CASCADE,
            raw_pattern       TEXT,
            upi_handle        TEXT,
            confirmed_by_user INTEGER NOT NULL DEFAULT 0
        );

        CREATE TABLE IF NOT EXISTS recurring_groups (
            id            INTEGER PRIMARY KEY AUTOINCREMENT,
            label         TEXT,
            amount_paise  INTEGER NOT NULL,
            day_of_month  INTEGER NOT NULL CHECK(day_of_month BETWEEN 1 AND 31),
            txn_type      TEXT NOT NULL CHECK(txn_type IN ('DEBIT','CREDIT')),
            merchant_id   INTEGER REFERENCES merchants(id),
            is_active     INTEGER NOT NULL DEFAULT 1
        );

        CREATE TABLE IF NOT EXISTS import_log (
            id                  INTEGER PRIMARY KEY AUTOINCREMENT,
            account_id          INTEGER NOT NULL REFERENCES accounts(id),
            source_filename     TEXT NOT NULL,
            source_type         TEXT NOT NULL CHECK(source_type IN ('PDF','CSV')),
            date_range_start    TEXT,
            date_range_end      TEXT,
            records_imported    INTEGER NOT NULL DEFAULT 0,
            duplicates_skipped  INTEGER NOT NULL DEFAULT 0,
            errors              INTEGER NOT NULL DEFAULT 0,
            imported_at         INTEGER NOT NULL
        );

        -- Default app config values
        INSERT OR IGNORE INTO app_config (key, value) VALUES
            ('last_sync_timestamp', '0'),
            ('gdrive_enabled', 'false'),
            ('theme', 'dark'),
            ('biometric_enabled', 'false'),
            ('clustering_version', '0'),
            ('ewma_alpha', '0.4');
    ")?;

    Ok(())
}

/// Get a config value by key, returning None if not found.
pub fn get_config(conn: &Connection, key: &str) -> Result<Option<String>, AppError> {
    let result = conn.query_row(
        "SELECT value FROM app_config WHERE key = ?1",
        [key],
        |row| row.get::<_, String>(0),
    );
    match result {
        Ok(v) => Ok(Some(v)),
        Err(rusqlite::Error::QueryReturnedNoRows) => Ok(None),
        Err(e) => Err(AppError::Database(e)),
    }
}

/// Set a config value, inserting or replacing as needed.
pub fn set_config(conn: &Connection, key: &str, value: &str) -> Result<(), AppError> {
    conn.execute(
        "INSERT OR REPLACE INTO app_config (key, value) VALUES (?1, ?2)",
        [key, value],
    )?;
    Ok(())
}
