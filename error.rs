use chrono::NaiveDate;
use regex::Regex;
use std::sync::OnceLock;

use crate::error::AppError;
use crate::ingestion::csv_parser::RawRecord;

/// A fully normalised transaction record, ready for dedup and DB insertion.
#[derive(Debug, Clone)]
pub struct NormalizedRecord {
    pub txn_date: String,               // YYYY-MM-DD
    pub value_date: Option<String>,     // YYYY-MM-DD
    pub raw_description: String,
    pub normalized_counterparty: Option<String>,
    pub upi_handle: Option<String>,
    pub ref_no: Option<String>,
    pub amount_paise: i64,              // always positive
    pub txn_type: String,               // "DEBIT" | "CREDIT"
    pub balance_paise: Option<i64>,
    pub dedup_hash: String,
}

// ─── Compiled regexes (compiled once at startup) ─────────────────────────────

fn re_upi_dr() -> &'static Regex {
    static R: OnceLock<Regex> = OnceLock::new();
    // UPI/DR/TXNID/NAME_PART/BANK/VPA/...
    // e.g. "UPI/DR/309531655579/EURON ETG/ICIC/euronetgpa/UPI-"
    R.get_or_init(|| Regex::new(r"UPI/DR/(\d+)/([^/]+)/[^/]+/([^/]+)/").unwrap())
}

fn re_upi_cr() -> &'static Regex {
    static R: OnceLock<Regex> = OnceLock::new();
    R.get_or_init(|| Regex::new(r"UPI/CR/(\d+)/([^/]+)/[^/]+/([^/]+)/").unwrap())
}

fn re_neft() -> &'static Regex {
    static R: OnceLock<Regex> = OnceLock::new();
    // e.g. "NEFT*PUNB0387200*PUNBH23257534721*DAV MODEL SCHOOL-"
    // Capture everything after the third asterisk, then trim trailing junk
    R.get_or_init(|| Regex::new(r"NEFT\*[^*]+\*[^*]+\*(.+)").unwrap())
}

fn re_imps() -> &'static Regex {
    static R: OnceLock<Regex> = OnceLock::new();
    R.get_or_init(|| Regex::new(r"IMPS/\d+/([^/]+)/").unwrap())
}

fn re_ach() -> &'static Regex {
    static R: OnceLock<Regex> = OnceLock::new();
    // e.g. "DEBIT-ACHDr YESB00709000028661 Indian Clearin-"
    R.get_or_init(|| Regex::new(r"(?:DEBIT|CREDIT)-ACH(?:Dr|Cr)?\s+\S+\s+(.+?)(?:-\s*$|$)").unwrap())
}


// ─── Date parsing ────────────────────────────────────────────────────────────

/// Parse "D Mon YYYY" or "DD Mon YYYY" → "YYYY-MM-DD".
/// Handles the flattened multi-line form "5 Apr 2023" that pdfplumber produces.
pub fn parse_date(raw: &str) -> Option<String> {
    let s = raw.split_whitespace().collect::<Vec<_>>().join(" ");
    // Try multiple formats
    let formats = ["%d %b %Y", "%d %B %Y"];
    for fmt in &formats {
        if let Ok(d) = NaiveDate::parse_from_str(&s, fmt) {
            return Some(d.format("%Y-%m-%d").to_string());
        }
    }
    None
}

// ─── Amount parsing ──────────────────────────────────────────────────────────

/// Strip commas, parse to f64, convert to paise (×100), round to i64.
/// Returns None for empty or non-numeric strings.
pub fn parse_amount_paise(raw: &str) -> Option<i64> {
    let clean = raw.trim().replace(',', "");
    if clean.is_empty() {
        return None;
    }
    clean.parse::<f64>().ok().map(|v| (v * 100.0).round() as i64)
}

// ─── Counterparty extraction ─────────────────────────────────────────────────

#[derive(Debug, Clone)]
pub struct CounterpartyInfo {
    pub normalized_name: Option<String>,
    pub upi_handle: Option<String>,
    pub _txn_kind: TxnKind,
}

#[derive(Debug, Clone, PartialEq)]
pub enum TxnKind {
    UpiDebit,
    UpiCredit,
    Neft,
    Imps,
    AchDebit,
    _AchCredit,
    Interest,
    AtmWithdrawal,
    Other,
}

/// Extract counterparty name and UPI handle from the raw description.
/// Handles all transaction types observed in the real SBI statement.
pub fn extract_counterparty(description: &str) -> CounterpartyInfo {
    let desc = description.trim();

    // UPI Debit: "TO TRANSFER- UPI/DR/.../NAME PART/BANK/vpa@handle/..."
    if let Some(caps) = re_upi_dr().captures(desc) {
        let name_raw = caps.get(2).map(|m| m.as_str()).unwrap_or("").trim();
        let vpa = caps.get(3).map(|m| m.as_str()).unwrap_or("").trim();
        return CounterpartyInfo {
            normalized_name: Some(title_case(name_raw)),
            upi_handle: if vpa.is_empty() { None } else { Some(vpa.to_string()) },
            _txn_kind: TxnKind::UpiDebit,
        };
    }

    // UPI Credit: "BY TRANSFER- UPI/CR/.../NAME PART/BANK/vpa@handle/..."
    if let Some(caps) = re_upi_cr().captures(desc) {
        let name_raw = caps.get(2).map(|m| m.as_str()).unwrap_or("").trim();
        let vpa = caps.get(3).map(|m| m.as_str()).unwrap_or("").trim();
        return CounterpartyInfo {
            normalized_name: Some(title_case(name_raw)),
            upi_handle: if vpa.is_empty() { None } else { Some(vpa.to_string()) },
            _txn_kind: TxnKind::UpiCredit,
        };
    }

    // NEFT: "NEFT*BANKCODE*TXNID*NAME-"
    if let Some(caps) = re_neft().captures(desc) {
        let name = caps.get(1)
            .map(|m| m.as_str().trim().trim_end_matches(|c: char| c == '-' || c == '*' || c.is_whitespace()))
            .unwrap_or("");
        return CounterpartyInfo {
            normalized_name: if name.is_empty() { None } else { Some(title_case(name)) },
            upi_handle: None,
            _txn_kind: TxnKind::Neft,
        };
    }

    // IMPS: "IMPS/TXNID/NAME/..."
    if let Some(caps) = re_imps().captures(desc) {
        let name = caps.get(1).map(|m| m.as_str().trim()).unwrap_or("");
        return CounterpartyInfo {
            normalized_name: Some(title_case(name)),
            upi_handle: None,
            _txn_kind: TxnKind::Imps,
        };
    }

    // ATM withdrawal
    if desc.to_uppercase().contains("ATM") {
        return CounterpartyInfo {
            normalized_name: Some("ATM Withdrawal".to_string()),
            upi_handle: None,
            _txn_kind: TxnKind::AtmWithdrawal,
        };
    }

    // ACH/NACH debit (e.g. insurance, SIP)
    if desc.to_uppercase().contains("ACHDR") || desc.to_uppercase().contains("ACH") {
        let name = re_ach()
            .captures(desc)
            .and_then(|c| c.get(1))
            .map(|m| m.as_str().trim().to_string());
        return CounterpartyInfo {
            normalized_name: name.or_else(|| Some("ACH Debit".to_string())),
            upi_handle: None,
            _txn_kind: TxnKind::AchDebit,
        };
    }

    // Interest credit
    if desc.to_uppercase().contains("INTEREST") {
        return CounterpartyInfo {
            normalized_name: Some("Bank Interest".to_string()),
            upi_handle: None,
            _txn_kind: TxnKind::Interest,
        };
    }

    // Fallback: strip common prefixes and use the description itself
    let cleaned = desc
        .strip_prefix("TO TRANSFER- ")
        .or_else(|| desc.strip_prefix("BY TRANSFER- "))
        .unwrap_or(desc)
        .trim()
        .trim_end_matches(|c: char| c == '-' || c.is_whitespace());
    CounterpartyInfo {
        normalized_name: if cleaned.is_empty() { None } else { Some(title_case(cleaned)) },
        upi_handle: None,
        _txn_kind: TxnKind::Other,
    }
}

/// Convert an all-caps or truncated UPI name to approximate title case.
fn title_case(s: &str) -> String {
    s.split_whitespace()
        .map(|word| {
            let mut chars = word.chars();
            match chars.next() {
                None => String::new(),
                Some(first) => {
                    first.to_uppercase().collect::<String>() + &chars.as_str().to_lowercase()
                }
            }
        })
        .collect::<Vec<_>>()
        .join(" ")
}

// ─── Dedup hash ──────────────────────────────────────────────────────────────

use sha2::{Digest, Sha256};

/// Generate a deterministic dedup hash for a record.
/// Hash input: date + amount_paise + ref_no + first 50 chars of description.
pub fn compute_dedup_hash(
    txn_date: &str,
    amount_paise: i64,
    ref_no: &str,
    description: &str,
) -> String {
    let desc_prefix: String = description.chars().take(50).collect();
    let input = format!("{}|{}|{}|{}", txn_date, amount_paise, ref_no, desc_prefix);
    let hash = Sha256::digest(input.as_bytes());
    hex::encode(hash)
}

// ─── Main normalizer ─────────────────────────────────────────────────────────

/// Normalize a single RawRecord into a NormalizedRecord.
/// Returns Err only on fatal parse failures (bad date, no amount).
pub fn normalize(raw: &RawRecord) -> Result<NormalizedRecord, AppError> {
    // Parse dates
    let txn_date = parse_date(&raw.txn_date_raw).ok_or_else(|| {
        AppError::ParseError(format!(
            "Row {}: cannot parse txn date '{}'",
            raw.row_index, raw.txn_date_raw
        ))
    })?;

    let value_date = parse_date(&raw.value_date_raw);

    // Parse amounts — derive type from which column is populated
    let debit_paise = parse_amount_paise(&raw.debit_raw);
    let credit_paise = parse_amount_paise(&raw.credit_raw);
    let balance_paise = parse_amount_paise(&raw.balance_raw);

    let (amount_paise, txn_type) = match (debit_paise, credit_paise) {
        (Some(d), _) if d > 0 => (d, "DEBIT".to_string()),
        (_, Some(c)) if c > 0 => (c, "CREDIT".to_string()),
        (Some(0), Some(0)) => (0, "DEBIT".to_string()),
        (Some(d), Some(c)) => (d.max(c), if d >= c { "DEBIT" } else { "CREDIT" }.to_string()),
        _ => {
            return Err(AppError::ParseError(format!(
                "Row {}: no valid debit or credit amount (debit='{}', credit='{}')",
                raw.row_index, raw.debit_raw, raw.credit_raw
            )));
        }
    };

    // Extract counterparty info
    let cp = extract_counterparty(&raw.description);

    // Ref no: strip "TRANSFER TO/FROM " prefix to get just the numeric ref
    let ref_no = if raw.ref_no.is_empty() {
        None
    } else {
        Some(
            raw.ref_no
                .replace("TRANSFER TO ", "")
                .replace("TRANSFER FROM ", "")
                .trim()
                .to_string(),
        )
    };

    // Generate dedup hash
    let dedup_hash = compute_dedup_hash(
        &txn_date,
        amount_paise,
        ref_no.as_deref().unwrap_or(""),
        &raw.description,
    );

    Ok(NormalizedRecord {
        txn_date,
        value_date,
        raw_description: raw.description.clone(),
        normalized_counterparty: cp.normalized_name,
        upi_handle: cp.upi_handle,
        ref_no,
        amount_paise,
        txn_type,
        balance_paise,
        dedup_hash,
    })
}

/// Normalize a batch of RawRecords. Returns (ok_records, errors).
pub fn normalize_batch(raw_records: &[RawRecord]) -> (Vec<NormalizedRecord>, Vec<AppError>) {
    let mut ok = Vec::new();
    let mut errs = Vec::new();
    for raw in raw_records {
        match normalize(raw) {
            Ok(n) => ok.push(n),
            Err(e) => errs.push(e),
        }
    }
    (ok, errs)
}
