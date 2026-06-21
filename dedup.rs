use std::sync::atomic::Ordering;
use std::time::{SystemTime, UNIX_EPOCH};
use tauri::{Emitter, Manager, State};

use crate::{
    db::{
        queries::insert_import_log,
        schema::{get_config, set_config},
    },
    error::AppError,
    ingestion::{
        csv_parser::parse_csv,
        dedup::filter_duplicates,
        normalizer::normalize_batch,
        pdf_parser::{delete_file_silently, parse_pdf_to_csv},
    },
    state::AppState,
};

// ─── Progress event payloads ──────────────────────────────────────────────────

/// All possible import stage identifiers emitted as Tauri events.
#[derive(Debug, Clone, serde::Serialize)]
#[serde(rename_all = "SCREAMING_SNAKE_CASE")]
pub enum ImportStage {
    _Idle,
    _SelectingFile,
    Parsing,
    Normalizing,
    Deduplicating,
    Inserting,
    _Clustering,
    Complete,
    _Error,
}

/// Payload emitted with each `import::progress` event.
#[derive(Debug, Clone, serde::Serialize)]
pub struct ImportProgress {
    pub stage: ImportStage,
    pub processed: u32,
    pub total: u32,
    pub message: String,
}

/// Final result returned from the import command over IPC.
#[derive(Debug, Clone, serde::Serialize, serde::Deserialize)]
pub struct ImportResult {
    pub imported: u32,
    pub duplicates_skipped: u32,
    pub parse_errors: u32,
    pub account_id: i64,
    pub source_filename: String,
    pub date_range_start: Option<String>,
    pub date_range_end: Option<String>,
}

// ─── Helpers ─────────────────────────────────────────────────────────────────

fn now_unix() -> i64 {
    SystemTime::now()
        .duration_since(UNIX_EPOCH)
        .map(|d| d.as_secs() as i64)
        .unwrap_or(0)
}

fn emit_progress(
    app: &tauri::AppHandle,
    stage: ImportStage,
    processed: u32,
    total: u32,
    message: impl Into<String>,
) {
    let _ = app.emit(
        "import::progress",
        ImportProgress {
            stage,
            processed,
            total,
            message: message.into(),
        },
    );
}

// ─── Core import pipeline ─────────────────────────────────────────────────────

/// Run the full import pipeline for a CSV file path.
/// Emits `import::progress` events at each stage.
/// Returns `ImportResult` summarising the operation.
async fn run_import_pipeline(
    csv_path: &str,
    source_filename: &str,
    source_type: &str, // "CSV" | "PDF"
    account_id: i64,
    app: &tauri::AppHandle,
    state: &AppState,
) -> Result<ImportResult, AppError> {
    // Mark import as in-progress for crash recovery
    {
        let db = state.db.lock().map_err(|_| AppError::Internal("Lock poisoned".into()))?;
        let conn = db.as_ref().ok_or(AppError::Locked)?;
        set_config(conn, "import_in_progress", source_filename)?;
        set_config(conn, "import_account_id", &account_id.to_string())?;
    }

    // ── Stage 1: PARSING ────────────────────────────────────────────────────
    emit_progress(app, ImportStage::Parsing, 0, 0, "Reading CSV…");
    let raw_records = parse_csv(csv_path)?;
    let total = raw_records.len() as u32;
    emit_progress(
        app,
        ImportStage::Parsing,
        total,
        total,
        format!("Parsed {} rows", total),
    );

    // ── Stage 2: NORMALIZING ─────────────────────────────────────────────────
    emit_progress(app, ImportStage::Normalizing, 0, total, "Normalizing fields…");
    let (normalized, parse_errors) = normalize_batch(&raw_records);
    let parse_errors_count = parse_errors.len() as u32;
    let normalized_count = normalized.len() as u32;
    emit_progress(
        app,
        ImportStage::Normalizing,
        normalized_count,
        total,
        format!("{} normalised, {} parse errors", normalized_count, parse_errors_count),
    );

    if normalized.is_empty() {
        return Err(AppError::ParseError(
            "All rows failed normalisation — check CSV format".into(),
        ));
    }

    // Collect date range before consuming the vec
    let date_range_start = normalized.iter().map(|r| r.txn_date.clone()).min();
    let date_range_end = normalized.iter().map(|r| r.txn_date.clone()).max();

    // ── Stage 3: DEDUPLICATING ───────────────────────────────────────────────
    emit_progress(
        app,
        ImportStage::Deduplicating,
        0,
        normalized_count,
        "Checking for duplicates…",
    );
    let dedup_result = {
        let db = state.db.lock().map_err(|_| AppError::Internal("Lock poisoned".into()))?;
        let conn = db.as_ref().ok_or(AppError::Locked)?;
        filter_duplicates(conn, normalized)?
    };

    let duplicates_skipped = dedup_result.duplicates_count as u32;
    let new_records = dedup_result.new_records;
    let new_count = new_records.len() as u32;

    emit_progress(
        app,
        ImportStage::Deduplicating,
        new_count,
        normalized_count,
        format!("{} new, {} duplicates skipped", new_count, duplicates_skipped),
    );

    if new_records.is_empty() {
        return Err(AppError::AllDuplicates { count: normalized_count as usize });
    }

    // ── Stage 4: INSERTING (chunked) ─────────────────────────────────────────
    emit_progress(app, ImportStage::Inserting, 0, new_count, "Inserting records…");

    const CHUNK_SIZE: usize = 500;
    let mut inserted_count: u32 = 0;
    let created_at = now_unix();

    for chunk in new_records.chunks(CHUNK_SIZE) {
        let db = state.db.lock().map_err(|_| AppError::Internal("Lock poisoned".into()))?;
        let conn = db.as_ref().ok_or(AppError::Locked)?;

        let tx = conn.unchecked_transaction()?;
        let mut chunk_inserted: u32 = 0;

        for record in chunk {
            let result = tx.execute(
                "INSERT INTO transactions (
                    account_id, txn_date, value_date, raw_description,
                    normalized_counterparty, upi_handle, ref_no,
                    amount_paise, txn_type, balance_paise, dedup_hash, created_at
                ) VALUES (?1,?2,?3,?4,?5,?6,?7,?8,?9,?10,?11,?12)",
                rusqlite::params![
                    account_id,
                    record.txn_date,
                    record.value_date,
                    record.raw_description,
                    record.normalized_counterparty,
                    record.upi_handle,
                    record.ref_no,
                    record.amount_paise,
                    record.txn_type,
                    record.balance_paise,
                    record.dedup_hash,
                    created_at,
                ],
            );
            match result {
                Ok(_) => chunk_inserted += 1,
                Err(e) if e.to_string().contains("UNIQUE") => {
                    // Duplicate hash collision — skip silently
                }
                Err(e) => {
                    tx.rollback()?;
                    return Err(AppError::Database(e));
                }
            }
        }

        tx.commit()?;
        inserted_count += chunk_inserted;

        emit_progress(
            app,
            ImportStage::Inserting,
            inserted_count,
            new_count,
            format!("Inserted {} / {}", inserted_count, new_count),
        );
    }

    // ── Stage 5: Log & cleanup ───────────────────────────────────────────────
    {
        let db = state.db.lock().map_err(|_| AppError::Internal("Lock poisoned".into()))?;
        let conn = db.as_ref().ok_or(AppError::Locked)?;

        insert_import_log(
            conn,
            account_id,
            source_filename,
            source_type,
            date_range_start.as_deref(),
            date_range_end.as_deref(),
            inserted_count,
            duplicates_skipped,
            parse_errors_count,
            created_at,
        )?;

        // Clear crash-recovery flag
        set_config(conn, "import_in_progress", "")?;
    }

    // ── Stage 6: Post-import analytics ───────────────────────────────────────
    {
        let db = state.db.lock().map_err(|_| AppError::Internal("Lock poisoned".into()))?;
        let conn = db.as_ref().ok_or(AppError::Locked)?;
        let _ = crate::analytics::clustering::run_clustering(conn);
        let _ = crate::analytics::recurring::detect_recurring(conn);

        // Auto-tag newly imported transactions with any existing event tags
        let now = now_unix();
        let stmt = conn.prepare(
            "SELECT er.tag_id, er.start_date, er.end_date
             FROM event_ranges er
             JOIN tags t ON t.id = er.tag_id",
        ).ok();
        if let Some(mut stmt) = stmt {
            let ranges: Vec<(i64, String, String)> = stmt
                .query_map([], |row| Ok((row.get(0)?, row.get(1)?, row.get(2)?)))
                .ok()
                .map(|r| r.filter_map(|r| r.ok()).collect())
                .unwrap_or_default();
            for (tag_id, start, end) in ranges {
                let _ = conn.execute(
                    "INSERT OR IGNORE INTO transaction_tags (transaction_id, tag_id, created_at)
                     SELECT id, ?1, ?2 FROM transactions
                     WHERE txn_date >= ?3 AND txn_date <= ?4",
                    rusqlite::params![tag_id, now, start, end],
                );
            }
        }
    }

    emit_progress(
        app,
        ImportStage::Complete,
        inserted_count,
        new_count,
        format!(
            "Done — {} imported, {} duplicates skipped, {} errors",
            inserted_count, duplicates_skipped, parse_errors_count
        ),
    );

    Ok(ImportResult {
        imported: inserted_count,
        duplicates_skipped,
        parse_errors: parse_errors_count,
        account_id,
        source_filename: source_filename.to_string(),
        date_range_start,
        date_range_end,
    })
}

// ─── Tauri Commands ───────────────────────────────────────────────────────────

/// Import a CSV bank statement directly.
#[tauri::command]
pub async fn import_csv(
    path: String,
    account_id: i64,
    app_handle: tauri::AppHandle,
    state: State<'_, AppState>,
) -> Result<ImportResult, AppError> {
    if !state.is_unlocked.load(Ordering::SeqCst) {
        return Err(AppError::Locked);
    }

    let filename = std::path::Path::new(&path)
        .file_name()
        .map(|n| n.to_string_lossy().to_string())
        .unwrap_or_else(|| path.clone());

    run_import_pipeline(&path, &filename, "CSV", account_id, &app_handle, &state).await
}

/// Import a PDF bank statement — converts to CSV first, then runs the pipeline.
/// Deletes the temp CSV and the source PDF on success.
#[tauri::command]
pub async fn import_pdf(
    path: String,
    account_id: i64,
    app_handle: tauri::AppHandle,
    state: State<'_, AppState>,
) -> Result<ImportResult, AppError> {
    if !state.is_unlocked.load(Ordering::SeqCst) {
        return Err(AppError::Locked);
    }

    emit_progress(&app_handle, ImportStage::Parsing, 0, 0, "Converting PDF to CSV…");

    // Locate the bundled sidecar script using the resolver API
    let script_path = app_handle
        .path()
        .resolve("resources/pdf_to_csv.py", tauri::path::BaseDirectory::Resource)
        .map_err(|e| AppError::Internal(format!("Failed to resolve script path: {}", e)))?;

    let csv_path = parse_pdf_to_csv(&path, &script_path)?;

    let filename = std::path::Path::new(&path)
        .file_name()
        .map(|n| n.to_string_lossy().to_string())
        .unwrap_or_else(|| path.clone());

    let result =
        run_import_pipeline(&csv_path, &filename, "PDF", account_id, &app_handle, &state).await;

    // Always clean up the temp CSV regardless of success or failure
    delete_file_silently(&csv_path);

    // Delete the source PDF on success
    if result.is_ok() {
        delete_file_silently(&path);
    }

    result
}

/// Check if an import was in-progress when the app last crashed.
/// Returns the filename if a recovery is needed, None otherwise.
#[tauri::command]
pub async fn check_import_recovery(state: State<'_, AppState>) -> Result<Option<String>, AppError> {
    let db = state.db.lock().map_err(|_| AppError::Internal("Lock poisoned".into()))?;
    let conn = db.as_ref().ok_or(AppError::Locked)?;

    match get_config(conn, "import_in_progress")? {
        Some(v) if !v.is_empty() => Ok(Some(v)),
        _ => Ok(None),
    }
}

/// List all past import log entries for the Data section in Settings.
#[tauri::command]
pub async fn list_import_log(state: State<'_, AppState>) -> Result<Vec<ImportLogEntry>, AppError> {
    let db = state.db.lock().map_err(|_| AppError::Internal("Lock poisoned".into()))?;
    let conn = db.as_ref().ok_or(AppError::Locked)?;

    let mut stmt = conn.prepare(
        "SELECT id, account_id, source_filename, source_type,
                date_range_start, date_range_end,
                records_imported, duplicates_skipped, errors, imported_at
         FROM import_log
         ORDER BY imported_at DESC
         LIMIT 50",
    )?;

    let entries = stmt
        .query_map([], |row| {
            Ok(ImportLogEntry {
                id: row.get(0)?,
                account_id: row.get(1)?,
                source_filename: row.get(2)?,
                source_type: row.get(3)?,
                date_range_start: row.get(4)?,
                date_range_end: row.get(5)?,
                records_imported: row.get(6)?,
                duplicates_skipped: row.get(7)?,
                errors: row.get(8)?,
                imported_at: row.get(9)?,
            })
        })?
        .collect::<Result<Vec<_>, _>>()?;

    Ok(entries)
}

#[derive(Debug, Clone, serde::Serialize, serde::Deserialize)]
pub struct ImportLogEntry {
    pub id: i64,
    pub account_id: i64,
    pub source_filename: String,
    pub source_type: String,
    pub date_range_start: Option<String>,
    pub date_range_end: Option<String>,
    pub records_imported: u32,
    pub duplicates_skipped: u32,
    pub errors: u32,
    pub imported_at: i64,
}
