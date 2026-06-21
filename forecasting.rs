use std::path::Path;
use std::process::Command;

use crate::error::AppError;

/// Convert a PDF bank statement to a temporary CSV file using the bundled
/// Python sidecar script (`pdf_to_csv.py`).
///
/// Returns the path to the generated CSV file.
/// The caller is responsible for deleting the CSV after ingestion.
pub fn parse_pdf_to_csv(
    pdf_path: &str,
    script_path: &Path,
) -> Result<String, AppError> {
    if !script_path.exists() {
        return Err(AppError::FileNotFound(format!(
            "pdf_to_csv.py not found at {:?}",
            script_path
        )));
    }

    // Output temp CSV next to the PDF with a unique name
    let csv_path = format!("{}.kp_import.csv", pdf_path);

    let output = Command::new("python3")
        .arg(script_path)
        .arg(pdf_path)
        .arg(&csv_path)
        .output()
        .map_err(|e| AppError::Internal(format!("Failed to launch python3: {}", e)))?;

    if !output.status.success() {
        let stderr = String::from_utf8_lossy(&output.stderr);
        return Err(AppError::ParseError(format!(
            "PDF extraction failed: {}",
            stderr.trim()
        )));
    }

    Ok(csv_path)
}

/// Delete a file, ignoring errors (used for cleanup of temp CSV files).
pub fn delete_file_silently(path: &str) {
    let _ = std::fs::remove_file(path);
}
