use std::sync::atomic::Ordering;
use tauri::State;

use crate::{
    analytics::{
        aggregation::{
            get_balance_trend, get_category_breakdown, get_dashboard_summary,
            get_income_vs_expense, get_top_counterparties, Granularity, ViewMode,
        },
        clustering::run_clustering,
        forecasting::forecast_eom,
        recurring::detect_recurring,
    },
    db::schema::get_config,
    error::AppError,
    state::AppState,
};

// ─── Dashboard ────────────────────────────────────────────────────────────────

#[tauri::command]
pub async fn get_dashboard(
    period: String,
    state: State<'_, AppState>,
) -> Result<crate::analytics::aggregation::DashboardSummary, AppError> {
    if !state.is_unlocked.load(Ordering::SeqCst) { return Err(AppError::Locked); }
    let db = state.db.lock().map_err(|_| AppError::Internal("Lock poisoned".into()))?;
    let conn = db.as_ref().ok_or(AppError::Locked)?;
    get_dashboard_summary(&period, conn)
}

// ─── Category Breakdown ───────────────────────────────────────────────────────

#[tauri::command]
pub async fn get_category_breakdown_cmd(
    period: String,
    view_mode: ViewMode,
    state: State<'_, AppState>,
) -> Result<Vec<crate::analytics::aggregation::CategoryBreakdown>, AppError> {
    if !state.is_unlocked.load(Ordering::SeqCst) { return Err(AppError::Locked); }
    let db = state.db.lock().map_err(|_| AppError::Internal("Lock poisoned".into()))?;
    let conn = db.as_ref().ok_or(AppError::Locked)?;
    get_category_breakdown(&period, &view_mode, conn)
}

// ─── Balance Trend ────────────────────────────────────────────────────────────

#[tauri::command]
pub async fn get_balance_trend_cmd(
    start: String,
    end: String,
    state: State<'_, AppState>,
) -> Result<Vec<crate::analytics::aggregation::BalancePoint>, AppError> {
    if !state.is_unlocked.load(Ordering::SeqCst) { return Err(AppError::Locked); }
    let db = state.db.lock().map_err(|_| AppError::Internal("Lock poisoned".into()))?;
    let conn = db.as_ref().ok_or(AppError::Locked)?;
    get_balance_trend(&start, &end, conn)
}

// ─── Income vs Expense ────────────────────────────────────────────────────────

#[tauri::command]
pub async fn get_income_vs_expense_cmd(
    granularity: Granularity,
    start: String,
    end: String,
    state: State<'_, AppState>,
) -> Result<Vec<crate::analytics::aggregation::IncomeExpensePoint>, AppError> {
    if !state.is_unlocked.load(Ordering::SeqCst) { return Err(AppError::Locked); }
    let db = state.db.lock().map_err(|_| AppError::Internal("Lock poisoned".into()))?;
    let conn = db.as_ref().ok_or(AppError::Locked)?;
    get_income_vs_expense(&granularity, &start, &end, conn)
}

// ─── Top Counterparties ───────────────────────────────────────────────────────

#[tauri::command]
pub async fn get_top_counterparties_cmd(
    period: String,
    txn_type: String,
    state: State<'_, AppState>,
) -> Result<Vec<crate::analytics::aggregation::CategoryBreakdown>, AppError> {
    if !state.is_unlocked.load(Ordering::SeqCst) { return Err(AppError::Locked); }
    let db = state.db.lock().map_err(|_| AppError::Internal("Lock poisoned".into()))?;
    let conn = db.as_ref().ok_or(AppError::Locked)?;
    get_top_counterparties(&period, &txn_type, conn)
}

// ─── Recurring Payments ───────────────────────────────────────────────────────

#[derive(Debug, serde::Serialize)]
pub struct RecurringPayment {
    pub id: i64,
    pub label: Option<String>,
    pub amount_paise: i64,
    pub day_of_month: u32,
    pub txn_type: String,
    pub is_active: bool,
    pub merchant_display_name: Option<String>,
}

#[tauri::command]
pub async fn get_recurring_payments(
    state: State<'_, AppState>,
) -> Result<Vec<RecurringPayment>, AppError> {
    if !state.is_unlocked.load(Ordering::SeqCst) { return Err(AppError::Locked); }
    let db = state.db.lock().map_err(|_| AppError::Internal("Lock poisoned".into()))?;
    let conn = db.as_ref().ok_or(AppError::Locked)?;

    let mut stmt = conn.prepare(
        "SELECT rg.id, rg.label, rg.amount_paise, rg.day_of_month, rg.txn_type, rg.is_active,
                m.display_name
         FROM recurring_groups rg
         LEFT JOIN merchants m ON rg.merchant_id = m.id
         ORDER BY rg.day_of_month ASC",
    )?;
    let rows = stmt.query_map([], |row| Ok(RecurringPayment {
        id: row.get(0)?, label: row.get(1)?, amount_paise: row.get(2)?,
        day_of_month: row.get::<_, u32>(3)?, txn_type: row.get(4)?,
        is_active: row.get::<_, bool>(5)?, merchant_display_name: row.get(6)?,
    }))?.collect::<Result<Vec<_>, _>>()?;
    Ok(rows)
}

// ─── Merchant Suggestions ─────────────────────────────────────────────────────

#[derive(Debug, serde::Serialize)]
pub struct MerchantSuggestion {
    pub merchant_id: i64,
    pub display_name: String,
    pub category: Option<String>,
    pub transaction_count: i64,
    pub total_amount_paise: i64,
    pub sample_transactions: Vec<String>,
}

#[tauri::command]
pub async fn get_merchant_suggestions(
    state: State<'_, AppState>,
) -> Result<Vec<MerchantSuggestion>, AppError> {
    if !state.is_unlocked.load(Ordering::SeqCst) { return Err(AppError::Locked); }
    let db = state.db.lock().map_err(|_| AppError::Internal("Lock poisoned".into()))?;
    let conn = db.as_ref().ok_or(AppError::Locked)?;

    // Unconfirmed merchants (suggested by clustering, not yet named by user)
    let mut stmt = conn.prepare(
        "SELECT m.id, m.display_name, m.category,
                COUNT(t.id) AS txn_count,
                COALESCE(SUM(t.amount_paise), 0) AS total
         FROM merchants m
         LEFT JOIN transactions t ON t.merchant_id = m.id
         WHERE m.id NOT IN (
             SELECT merchant_id FROM merchant_mappings WHERE confirmed_by_user = 1
         )
         GROUP BY m.id
         ORDER BY txn_count DESC
         LIMIT 30",
    )?;

    let mut suggestions = Vec::new();
    let rows: Vec<(i64, String, Option<String>, i64, i64)> = stmt
        .query_map([], |row| {
            Ok((row.get(0)?, row.get(1)?, row.get(2)?, row.get(3)?, row.get(4)?))
        })?
        .collect::<Result<Vec<_>, _>>()?;

    for (id, display_name, category, txn_count, total) in rows {
        // Grab up to 3 sample raw descriptions for context
        let mut sample_stmt = conn.prepare(
            "SELECT raw_description FROM transactions WHERE merchant_id = ?1 LIMIT 3",
        )?;
        let samples: Vec<String> = sample_stmt
            .query_map([id], |r| r.get(0))?
            .filter_map(|r| r.ok())
            .collect();

        suggestions.push(MerchantSuggestion {
            merchant_id: id, display_name, category,
            transaction_count: txn_count, total_amount_paise: total,
            sample_transactions: samples,
        });
    }
    Ok(suggestions)
}

// ─── Confirm Merchant Mapping ─────────────────────────────────────────────────

#[tauri::command]
pub async fn confirm_merchant_mapping(
    merchant_id: i64,
    display_name: String,
    category: Option<String>,
    state: State<'_, AppState>,
) -> Result<(), AppError> {
    if !state.is_unlocked.load(Ordering::SeqCst) { return Err(AppError::Locked); }
    let db = state.db.lock().map_err(|_| AppError::Internal("Lock poisoned".into()))?;
    let conn = db.as_ref().ok_or(AppError::Locked)?;

    let now = std::time::SystemTime::now()
        .duration_since(std::time::UNIX_EPOCH).map(|d| d.as_secs() as i64).unwrap_or(0);

    conn.execute(
        "UPDATE merchants SET display_name=?1, category=?2, updated_at=?3 WHERE id=?4",
        rusqlite::params![display_name, category, now, merchant_id],
    )?;
    conn.execute(
        "UPDATE merchant_mappings SET confirmed_by_user=1 WHERE merchant_id=?1",
        [merchant_id],
    )?;
    Ok(())
}

// ─── EOM Forecast ─────────────────────────────────────────────────────────────

#[tauri::command]
pub async fn get_forecast(state: State<'_, AppState>) -> Result<crate::analytics::forecasting::ForecastResult, AppError> {
    if !state.is_unlocked.load(Ordering::SeqCst) { return Err(AppError::Locked); }
    let db = state.db.lock().map_err(|_| AppError::Internal("Lock poisoned".into()))?;
    let conn = db.as_ref().ok_or(AppError::Locked)?;

    let alpha: f64 = get_config(conn, "ewma_alpha")?
        .and_then(|v| v.parse().ok())
        .unwrap_or(0.4);
    forecast_eom(alpha, conn)
}

// ─── Run All Analytics (post-import hook) ────────────────────────────────────

/// Run clustering + recurring detection. Called by the frontend after a successful import.
#[tauri::command]
pub async fn run_post_import_analytics(
    state: State<'_, AppState>,
) -> Result<(), AppError> {
    if !state.is_unlocked.load(Ordering::SeqCst) { return Err(AppError::Locked); }
    let db = state.db.lock().map_err(|_| AppError::Internal("Lock poisoned".into()))?;
    let conn = db.as_ref().ok_or(AppError::Locked)?;
    run_clustering(conn)?;
    detect_recurring(conn)?;
    Ok(())
}
