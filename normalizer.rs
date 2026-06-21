use std::sync::atomic::Ordering;
use tauri::State;
use crate::{
    db::queries::{insert_tag, list_tags as db_list_tags},
    error::AppError,
    state::AppState,
};

#[derive(Debug, serde::Serialize)]
pub struct Tag {
    pub id: i64,
    pub name: String,
    pub color_hex: String,
    pub icon: Option<String>,
    pub priority: i32,
    pub txn_count: i64,
}

#[tauri::command]
pub async fn create_tag(
    name: String,
    color_hex: String,
    icon: Option<String>,
    priority: i32,
    state: State<'_, AppState>,
) -> Result<i64, AppError> {
    if !state.is_unlocked.load(Ordering::SeqCst) {
        return Err(AppError::Locked);
    }
    let db = state.db.lock().map_err(|_| AppError::Internal("Lock poisoned".into()))?;
    let conn = db.as_ref().ok_or(AppError::Locked)?;

    let now = std::time::SystemTime::now()
        .duration_since(std::time::UNIX_EPOCH)
        .map(|d| d.as_secs() as i64)
        .unwrap_or(0);

    insert_tag(conn, &name, &color_hex, icon.as_deref(), priority, now)
}

#[tauri::command]
pub async fn list_tags(state: State<'_, AppState>) -> Result<Vec<Tag>, AppError> {
    if !state.is_unlocked.load(Ordering::SeqCst) {
        return Err(AppError::Locked);
    }
    let db = state.db.lock().map_err(|_| AppError::Internal("Lock poisoned".into()))?;
    let conn = db.as_ref().ok_or(AppError::Locked)?;

    let db_tags = db_list_tags(conn)?;
    Ok(db_tags
        .into_iter()
        .map(|(id, name, color_hex, icon, priority, txn_count)| Tag {
            id,
            name,
            color_hex,
            icon,
            priority,
            txn_count,
        })
        .collect())
}

#[tauri::command]
pub async fn delete_tag(id: i64, state: State<'_, AppState>) -> Result<(), AppError> {
    if !state.is_unlocked.load(Ordering::SeqCst) {
        return Err(AppError::Locked);
    }
    let db = state.db.lock().map_err(|_| AppError::Internal("Lock poisoned".into()))?;
    let conn = db.as_ref().ok_or(AppError::Locked)?;

    conn.execute("DELETE FROM tags WHERE id = ?1", [id])?;
    Ok(())
}

#[tauri::command]
pub async fn update_tag_priority(
    id: i64,
    priority: i32,
    state: State<'_, AppState>,
) -> Result<(), AppError> {
    if !state.is_unlocked.load(Ordering::SeqCst) {
        return Err(AppError::Locked);
    }
    let db = state.db.lock().map_err(|_| AppError::Internal("Lock poisoned".into()))?;
    let conn = db.as_ref().ok_or(AppError::Locked)?;

    conn.execute("UPDATE tags SET priority = ?1 WHERE id = ?2", [priority as i64, id])?;
    Ok(())
}

#[tauri::command]
pub async fn create_event_tag(
    name: String,
    start_date: String,
    end_date: String,
    color_hex: String,
    icon: Option<String>,
    priority: Option<i32>,
    state: State<'_, AppState>,
) -> Result<(), AppError> {
    if !state.is_unlocked.load(Ordering::SeqCst) {
        return Err(AppError::Locked);
    }
    let db = state.db.lock().map_err(|_| AppError::Internal("Lock poisoned".into()))?;
    let conn = db.as_ref().ok_or(AppError::Locked)?;

    let now = std::time::SystemTime::now()
        .duration_since(std::time::UNIX_EPOCH)
        .map(|d| d.as_secs() as i64)
        .unwrap_or(0);

    // Create the tag with provided icon and priority (defaults if not specified)
    let tag_icon = icon.as_deref().or(Some("calendar_today"));
    let tag_priority = priority.unwrap_or(10);
    let tag_id = insert_tag(conn, &name, &color_hex, tag_icon, tag_priority, now)?;

    // Insert into event_ranges
    conn.execute(
        "INSERT INTO event_ranges (tag_id, start_date, end_date) VALUES (?1, ?2, ?3)",
        rusqlite::params![tag_id, start_date, end_date],
    )?;

    // Auto-tag matching transactions
    conn.execute(
        "INSERT OR IGNORE INTO transaction_tags (transaction_id, tag_id, created_at)
         SELECT id, ?1, ?2 FROM transactions
         WHERE txn_date >= ?3 AND txn_date <= ?4",
        rusqlite::params![tag_id, now, start_date, end_date],
    )?;

    Ok(())
}
