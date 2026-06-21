use rusqlite::Connection;

use crate::error::AppError;
use crate::ingestion::normalizer::NormalizedRecord;

/// Result of deduplication against the existing database.
#[derive(Debug)]
pub struct DedupResult {
    /// Records that are new and should be inserted.
    pub new_records: Vec<NormalizedRecord>,
    /// Number of incoming records that were already in the DB.
    pub duplicates_count: usize,
}

/// Filter `incoming` records against the DB, returning only truly new ones.
/// Uses batched hash queries to stay within SQLite's SQL_MAX_VARIABLE_NUMBER limit.
pub fn filter_duplicates(
    conn: &Connection,
    incoming: Vec<NormalizedRecord>,
) -> Result<DedupResult, AppError> {
    if incoming.is_empty() {
        return Ok(DedupResult {
            new_records: vec![],
            duplicates_count: 0,
        });
    }

    const BATCH_SIZE: usize = 500;
    let mut existing_hashes = std::collections::HashSet::new();

    let hashes: Vec<String> = incoming.iter().map(|r| r.dedup_hash.clone()).collect();

    for batch in hashes.chunks(BATCH_SIZE) {
        let placeholders = (1..=batch.len())
            .map(|i| format!("?{}", i))
            .collect::<Vec<_>>()
            .join(",");
        let sql = format!(
            "SELECT dedup_hash FROM transactions WHERE dedup_hash IN ({})",
            placeholders
        );

        let mut stmt = conn.prepare(&sql)?;
        let params: Vec<&dyn rusqlite::ToSql> =
            batch.iter().map(|h| h as &dyn rusqlite::ToSql).collect();

        for hash in stmt
            .query_map(params.as_slice(), |row| row.get::<_, String>(0))?
            .collect::<Result<Vec<_>, _>>()?
        {
            existing_hashes.insert(hash);
        }
    }

    let duplicates_count = incoming
        .iter()
        .filter(|r| existing_hashes.contains(&r.dedup_hash))
        .count();

    let new_records = incoming
        .into_iter()
        .filter(|r| !existing_hashes.contains(&r.dedup_hash))
        .collect();

    Ok(DedupResult {
        new_records,
        duplicates_count,
    })
}
