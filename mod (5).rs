use crate::error::AppError;

/// A raw, unprocessed row as read directly from the CSV.
/// Field values are strings exactly as they appear in the bank statement.
#[derive(Debug, Clone)]
pub struct RawRecord {
    pub row_index: usize,
    pub txn_date_raw: String,
    pub value_date_raw: String,
    pub description: String,
    pub ref_no: String,
    pub debit_raw: String,
    pub credit_raw: String,
    pub balance_raw: String,
}

/// Parse a CSV file (produced by either a direct export or the PDF sidecar)
/// and return a Vec of raw records. Propagates parse errors with row context.
///
/// Expected column order (from real SBI statement):
///   Txn Date | Value Date | Description | Ref No./Cheque No. | Debit | Credit | Balance
pub fn parse_csv(path: &str) -> Result<Vec<RawRecord>, AppError> {
    let mut rdr = csv::ReaderBuilder::new()
        .flexible(true)        // allow rows with varying column counts
        .trim(csv::Trim::All)
        .from_path(path)
        .map_err(|e| AppError::CsvError { row: 0, message: format!("Cannot open CSV: {}", e) })?;

    let mut records = Vec::new();

    for (row_index, result) in rdr.records().enumerate() {
        let record = result.map_err(|e| {
            AppError::CsvError { row: row_index + 2, message: format!("Parse error: {}", e) }
        })?;

        // Need at least 5 columns (date, value_date, description, ref, debit/credit)
        if record.len() < 5 {
            continue;
        }

        let txn_date_raw  = record.get(0).unwrap_or("").trim().to_string();
        let value_date_raw = record.get(1).unwrap_or("").trim().to_string();
        let description    = record.get(2).unwrap_or("").trim().to_string();
        let ref_no         = record.get(3).unwrap_or("").trim().to_string();
        let debit_raw      = record.get(4).unwrap_or("").trim().to_string();
        let credit_raw     = record.get(5).unwrap_or("").trim().to_string();
        let balance_raw    = record.get(6).unwrap_or("").trim().to_string();

        // Skip rows without a valid-looking date
        if txn_date_raw.is_empty() || !looks_like_date(&txn_date_raw) {
            continue;
        }

        records.push(RawRecord {
            row_index: row_index + 2, // 1-indexed, skipping header
            txn_date_raw,
            value_date_raw,
            description,
            ref_no,
            debit_raw,
            credit_raw,
            balance_raw,
        });
    }

    if records.is_empty() {
        return Err(AppError::CsvError { row: 0, message: "No valid transaction rows found in CSV".into() });
    }

    Ok(records)
}

/// Quick heuristic: does this string look like "D Mon YYYY" or "DD Mon YYYY"?
fn looks_like_date(s: &str) -> bool {
    // Matches: "5 Apr 2023", "12 Apr 2023", "1 Jan 2024"
    let parts: Vec<&str> = s.split_whitespace().collect();
    if parts.len() != 3 {
        return false;
    }
    let months = [
        "jan","feb","mar","apr","may","jun",
        "jul","aug","sep","oct","nov","dec",
    ];
    parts[0].parse::<u32>().map(|d| d >= 1 && d <= 31).unwrap_or(false)
        && months.contains(&parts[1].to_lowercase().as_str())
        && parts[2].parse::<u32>().map(|y| y >= 2000 && y <= 2100).unwrap_or(false)
}
