use rusqlite::Connection;
use crate::error::AppError;

// ── Transaction Queries ─────────────────────────────────────────────────────


// ── Tag Queries ──────────────────────────────────────────────────────────────

/// Insert a new tag. Returns the new tag ID.
pub fn insert_tag(
    conn: &Connection,
    name: &str,
    color_hex: &str,
    icon: Option<&str>,
    priority: i32,
    created_at: i64,
) -> Result<i64, AppError> {
    match conn.execute(
        "INSERT INTO tags (name, color_hex, icon, priority, created_at) VALUES (?1,?2,?3,?4,?5)",
        rusqlite::params![name, color_hex, icon, priority, created_at],
    ) {
        Ok(_) => Ok(conn.last_insert_rowid()),
        Err(e) if e.to_string().contains("UNIQUE") => Err(AppError::DuplicateTag(name.to_string())),
        Err(e) => Err(AppError::Database(e)),
    }
}

/// List all tags with transaction counts.
pub fn list_tags(conn: &Connection) -> Result<Vec<(i64, String, String, Option<String>, i32, i64)>, AppError> {
    let mut stmt = conn.prepare(
        "SELECT t.id, t.name, t.color_hex, t.icon, t.priority, COUNT(tt.id) as txn_count
         FROM tags t
         LEFT JOIN transaction_tags tt ON t.id = tt.tag_id
         GROUP BY t.id
         ORDER BY t.priority DESC, t.name ASC",
    )?;
    let rows = stmt
        .query_map([], |row| {
            Ok((
                row.get::<_, i64>(0)?,
                row.get::<_, String>(1)?,
                row.get::<_, String>(2)?,
                row.get::<_, Option<String>>(3)?,
                row.get::<_, i32>(4)?,
                row.get::<_, i64>(5)?,
            ))
        })?
        .collect::<Result<Vec<_>, _>>()?;
    Ok(rows)
}

/// Bulk-insert transaction-tag mappings.
pub fn tag_transactions(conn: &Connection, txn_ids: &[i64], tag_id: i64, created_at: i64) -> Result<(), AppError> {
    for &txn_id in txn_ids {
        conn.execute(
            "INSERT OR IGNORE INTO transaction_tags (transaction_id, tag_id, created_at) VALUES (?1,?2,?3)",
            rusqlite::params![txn_id, tag_id, created_at],
        )?;
    }
    Ok(())
}

/// Bulk-delete transaction-tag mappings.
pub fn untag_transactions(conn: &Connection, txn_ids: &[i64], tag_id: i64) -> Result<(), AppError> {
    for &txn_id in txn_ids {
        conn.execute(
            "DELETE FROM transaction_tags WHERE transaction_id = ?1 AND tag_id = ?2",
            rusqlite::params![txn_id, tag_id],
        )?;
    }
    Ok(())
}

// ── Import Log Queries ───────────────────────────────────────────────────────

/// Insert an import log entry. Returns the new log ID.
pub fn insert_import_log(
    conn: &Connection,
    account_id: i64,
    source_filename: &str,
    source_type: &str,
    date_range_start: Option<&str>,
    date_range_end: Option<&str>,
    records_imported: u32,
    duplicates_skipped: u32,
    errors: u32,
    imported_at: i64,
) -> Result<i64, AppError> {
    conn.execute(
        "INSERT INTO import_log (
            account_id, source_filename, source_type,
            date_range_start, date_range_end,
            records_imported, duplicates_skipped, errors, imported_at
        ) VALUES (?1,?2,?3,?4,?5,?6,?7,?8,?9)",
        rusqlite::params![
            account_id, source_filename, source_type,
            date_range_start, date_range_end,
            records_imported, duplicates_skipped, errors, imported_at
        ],
    )?;
    Ok(conn.last_insert_rowid())
}
