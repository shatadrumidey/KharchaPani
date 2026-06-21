use std::sync::atomic::Ordering;
use tauri::State;
use serde::{Deserialize, Serialize};
use crate::{
    db::queries::{tag_transactions as db_tag, untag_transactions as db_untag},
    error::AppError,
    state::AppState,
};

/// A raw transaction row returned from SQLite.
#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct TransactionRow {
    pub id: i64,
    pub account_id: i64,
    pub txn_date: String,
    pub value_date: Option<String>,
    pub raw_description: String,
    pub normalized_counterparty: Option<String>,
    pub upi_handle: Option<String>,
    pub ref_no: Option<String>,
    pub amount_paise: i64,
    pub txn_type: String,
    pub balance_paise: Option<i64>,
    pub dedup_hash: String,
    pub recurring_group_id: Option<i64>,
    pub merchant_id: Option<i64>,
    pub created_at: i64,
}

#[derive(Debug, Serialize)]
pub struct PaginatedResult {
    pub items: Vec<TransactionRow>,
    pub total_count: i64,
}

#[derive(Debug, Deserialize)]
pub struct TransactionFilters {
    pub start_date: Option<String>,
    pub end_date: Option<String>,
    pub txn_type: Option<String>,
    pub min_amount: Option<i64>,
    pub max_amount: Option<i64>,
    pub tag_id: Option<i64>,
    pub merchant_id: Option<i64>,
    pub search: Option<String>,
    pub recurring_only: Option<bool>,
}

#[tauri::command]
pub async fn get_transactions(
    filters: TransactionFilters,
    limit: u32,
    offset: u32,
    state: State<'_, AppState>,
) -> Result<PaginatedResult, AppError> {
    if !state.is_unlocked.load(Ordering::SeqCst) {
        return Err(AppError::Locked);
    }
    let db = state.db.lock().map_err(|_| AppError::Internal("Lock poisoned".into()))?;
    let conn = db.as_ref().ok_or(AppError::Locked)?;

    let mut where_clauses = Vec::new();
    let mut params: Vec<Box<dyn rusqlite::ToSql>> = Vec::new();

    if let Some(s) = filters.start_date {
        where_clauses.push("txn_date >= ?".to_string());
        params.push(Box::new(s));
    }
    if let Some(e) = filters.end_date {
        where_clauses.push("txn_date <= ?".to_string());
        params.push(Box::new(e));
    }
    if let Some(t) = filters.txn_type {
        where_clauses.push("txn_type = ?".to_string());
        params.push(Box::new(t));
    }
    if let Some(min) = filters.min_amount {
        where_clauses.push("amount_paise >= ?".to_string());
        params.push(Box::new(min));
    }
    if let Some(max) = filters.max_amount {
        where_clauses.push("amount_paise <= ?".to_string());
        params.push(Box::new(max));
    }
    if let Some(tid) = filters.tag_id {
        where_clauses.push("id IN (SELECT transaction_id FROM transaction_tags WHERE tag_id = ?)".to_string());
        params.push(Box::new(tid));
    }
    if let Some(mid) = filters.merchant_id {
        where_clauses.push("merchant_id = ?".to_string());
        params.push(Box::new(mid));
    }
    if let Some(search) = filters.search {
        where_clauses.push("(raw_description LIKE ? OR normalized_counterparty LIKE ?)".to_string());
        let s = format!("%{}%", search);
        params.push(Box::new(s.clone()));
        params.push(Box::new(s));
    }
    if let Some(true) = filters.recurring_only {
        where_clauses.push("recurring_group_id IS NOT NULL".to_string());
    }

    let where_sql = if where_clauses.is_empty() {
        String::from("WHERE 1=1")
    } else {
        format!("WHERE {}", where_clauses.join(" AND "))
    };

    // Get total count for pagination
    let count_query = format!("SELECT COUNT(*) FROM transactions {}", where_sql);
    let total_count: i64 = conn.query_row(&count_query, rusqlite::params_from_iter(params.iter().map(|p| p.as_ref())), |row| row.get(0))?;

    // Get paginated rows
    let query = format!(
        "SELECT id, account_id, txn_date, value_date, raw_description,
                normalized_counterparty, upi_handle, ref_no,
                amount_paise, txn_type, balance_paise, dedup_hash,
                recurring_group_id, merchant_id, created_at
         FROM transactions {} ORDER BY txn_date DESC, id DESC LIMIT ? OFFSET ?",
        where_sql
    );
    params.push(Box::new(limit as i64));
    params.push(Box::new(offset as i64));

    let mut stmt = conn.prepare(&query)?;
    let rows = stmt.query_map(rusqlite::params_from_iter(params), |row| {
        Ok(TransactionRow {
            id: row.get(0)?,
            account_id: row.get(1)?,
            txn_date: row.get(2)?,
            value_date: row.get(3)?,
            raw_description: row.get(4)?,
            normalized_counterparty: row.get(5)?,
            upi_handle: row.get(6)?,
            ref_no: row.get(7)?,
            amount_paise: row.get(8)?,
            txn_type: row.get(9)?,
            balance_paise: row.get(10)?,
            dedup_hash: row.get(11)?,
            recurring_group_id: row.get(12)?,
            merchant_id: row.get(13)?,
            created_at: row.get(14)?,
        })
    })?.collect::<Result<Vec<_>, _>>()?;

    Ok(PaginatedResult { items: rows, total_count })
}

#[tauri::command]
pub async fn tag_transactions(
    txn_ids: Vec<i64>,
    tag_id: i64,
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

    db_tag(conn, &txn_ids, tag_id, now)
}

#[tauri::command]
pub async fn untag_transactions(
    txn_ids: Vec<i64>,
    tag_id: i64,
    state: State<'_, AppState>,
) -> Result<(), AppError> {
    if !state.is_unlocked.load(Ordering::SeqCst) {
        return Err(AppError::Locked);
    }
    let db = state.db.lock().map_err(|_| AppError::Internal("Lock poisoned".into()))?;
    let conn = db.as_ref().ok_or(AppError::Locked)?;

    db_untag(conn, &txn_ids, tag_id)
}

#[tauri::command]
pub async fn get_transaction_detail(
    id: i64,
    state: State<'_, AppState>,
) -> Result<TransactionDetail, AppError> {
    if !state.is_unlocked.load(Ordering::SeqCst) {
        return Err(AppError::Locked);
    }
    let db = state.db.lock().map_err(|_| AppError::Internal("Lock poisoned".into()))?;
    let conn = db.as_ref().ok_or(AppError::Locked)?;

    let txn = conn.query_row(
        "SELECT id, account_id, txn_date, value_date, raw_description,
                normalized_counterparty, upi_handle, ref_no,
                amount_paise, txn_type, balance_paise, dedup_hash,
                recurring_group_id, merchant_id, created_at
         FROM transactions WHERE id = ?1",
        [id],
        |row| {
            Ok(TransactionRow {
                id: row.get(0)?,
                account_id: row.get(1)?,
                txn_date: row.get(2)?,
                value_date: row.get(3)?,
                raw_description: row.get(4)?,
                normalized_counterparty: row.get(5)?,
                upi_handle: row.get(6)?,
                ref_no: row.get(7)?,
                amount_paise: row.get(8)?,
                txn_type: row.get(9)?,
                balance_paise: row.get(10)?,
                dedup_hash: row.get(11)?,
                recurring_group_id: row.get(12)?,
                merchant_id: row.get(13)?,
                created_at: row.get(14)?,
            })
        },
    )?;

    let mut stmt = conn.prepare(
        "SELECT t.id, t.name, t.color_hex, t.icon, t.priority, 0
         FROM tags t
         INNER JOIN transaction_tags tt ON t.id = tt.tag_id
         WHERE tt.transaction_id = ?1",
    )?;
    let tags = stmt.query_map([id], |row| {
        Ok(crate::commands::tag_cmd::Tag {
            id: row.get(0)?,
            name: row.get(1)?,
            color_hex: row.get(2)?,
            icon: row.get(3)?,
            priority: row.get(4)?,
            txn_count: row.get(5)?,
        })
    })?.collect::<Result<Vec<_>, _>>()?;

    Ok(TransactionDetail {
        transaction: txn,
        tags,
    })
}

#[derive(Debug, Serialize)]
pub struct TransactionDetail {

    pub transaction: TransactionRow,
    pub tags: Vec<crate::commands::tag_cmd::Tag>,
}
