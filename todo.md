#!/usr/bin/env python3
"""
KharchaPani PDF-to-CSV extractor.
Bundled as a Tauri sidecar resource.

Usage:
    python pdf_to_csv.py <input.pdf> <output.csv>

Extracts the transaction table from SBI bank statement PDFs using pdfplumber.
All multi-line cells are flattened to a single line. The output is a clean
7-column CSV: Txn Date, Value Date, Description, Ref No./Cheque No., Debit, Credit, Balance
"""

import sys
import csv
import re
import pdfplumber

EXPECTED_HEADERS = ["txn date", "value date", "description", "ref no", "debit", "credit", "balance"]


def is_header_row(row):
    """Detect the column header row."""
    if not row or not row[0]:
        return False
    first = (row[0] or "").lower().strip()
    return "txn" in first and "date" in first


def clean_cell(cell):
    """Flatten newlines and strip whitespace from a cell."""
    if cell is None:
        return ""
    return re.sub(r'\s+', ' ', cell.replace('\n', ' ')).strip()


def extract_transactions(pdf_path):
    """
    Extract all transaction rows from all pages of the PDF.
    Returns a list of 7-element lists:
      [txn_date, value_date, description, ref_no, debit, credit, balance]
    """
    rows = []
    with pdfplumber.open(pdf_path) as pdf:
        for page in pdf.pages:
            tables = page.extract_tables()
            for table in tables:
                for row in table:
                    # Skip header rows
                    if is_header_row(row):
                        continue
                    # Skip completely empty rows
                    if not row or not any(row):
                        continue
                    # Flatten all cells
                    clean_row = [clean_cell(c) for c in row]
                    # Pad to 7 columns if needed
                    while len(clean_row) < 7:
                        clean_row.append("")
                    # Only include rows that have a date-like value in col 0
                    # Date format: "D Mon YYYY" or "DD Mon YYYY"
                    if re.match(r'^\d{1,2}\s+[A-Za-z]{3}\s+\d{4}$', clean_row[0]):
                        rows.append(clean_row[:7])
    return rows


def main():
    if len(sys.argv) != 3:
        print(f"Usage: {sys.argv[0]} <input.pdf> <output.csv>", file=sys.stderr)
        sys.exit(1)

    pdf_path = sys.argv[1]
    csv_path = sys.argv[2]

    try:
        rows = extract_transactions(pdf_path)
    except Exception as e:
        print(f"ERROR: Failed to parse PDF: {e}", file=sys.stderr)
        sys.exit(2)

    if not rows:
        print("ERROR: No transaction rows found in PDF", file=sys.stderr)
        sys.exit(3)

    try:
        with open(csv_path, 'w', newline='', encoding='utf-8') as f:
            writer = csv.writer(f)
            writer.writerow(["Txn Date", "Value Date", "Description",
                             "Ref No./Cheque No.", "Debit", "Credit", "Balance"])
            writer.writerows(rows)
    except Exception as e:
        print(f"ERROR: Failed to write CSV: {e}", file=sys.stderr)
        sys.exit(4)

    print(f"OK: {len(rows)} transactions written to {csv_path}")
    sys.exit(0)


if __name__ == "__main__":
    main()
