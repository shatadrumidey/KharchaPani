mod analytics;
mod commands;
mod db;
mod error;
mod ingestion;
mod security;
mod state;
mod sync;

use commands::analytics_cmd::{
    confirm_merchant_mapping, get_balance_trend_cmd, get_category_breakdown_cmd,
    get_dashboard, get_forecast, get_income_vs_expense_cmd, get_merchant_suggestions,
    get_recurring_payments, get_top_counterparties_cmd, run_post_import_analytics,
};
use commands::import_cmd::{check_import_recovery, import_csv, import_pdf, list_import_log};
use commands::sync_cmd::{sync_to_drive, restore_from_drive, disconnect_google_drive};
use commands::tag_cmd::{create_tag, list_tags, delete_tag, update_tag_priority, create_event_tag};
use commands::transaction_cmd::{get_transactions, tag_transactions, untag_transactions, get_transaction_detail};
use security::auth_cmd::{
    biometric_unlock, change_password, check_biometric_available, initialize_db,
    is_first_launch, lock_app, unlock,
};
use state::AppState;

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_opener::init())
        .plugin(tauri_plugin_dialog::init())
        .plugin(tauri_plugin_fs::init())
        .manage(AppState::new())
        .invoke_handler(tauri::generate_handler![
            // Auth commands
            initialize_db,
            unlock,
            biometric_unlock,
            check_biometric_available,
            is_first_launch,
            lock_app,
            change_password,
            // Import
            import_csv, import_pdf, check_import_recovery, list_import_log,
            // Analytics
            get_dashboard, get_category_breakdown_cmd, get_balance_trend_cmd,
            get_income_vs_expense_cmd, get_top_counterparties_cmd,
            get_recurring_payments, get_merchant_suggestions,
            confirm_merchant_mapping, get_forecast, run_post_import_analytics,
            // Tags
            create_tag, list_tags, delete_tag, update_tag_priority, create_event_tag,
            // Transactions
            get_transactions, tag_transactions, untag_transactions, get_transaction_detail,
            // Sync
            sync_to_drive, restore_from_drive, disconnect_google_drive,
        ])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
