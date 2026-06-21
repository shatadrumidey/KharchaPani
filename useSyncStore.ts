# KharchaPani — Personal Expense Manager & Visualizer

## Design Document v1.0

> **Document Status:** Draft  
> **Last Updated:** 2026-02-10  
> **Platform:** Desktop (Windows, macOS, Linux) + Mobile (iOS, Android)  
> **Stack:** Tauri V2 (Rust Backend + TypeScript/React Frontend)

---

## Table of Contents

1. [Executive Summary](#1-executive-summary)
2. [Core Philosophy & Constraints](#2-core-philosophy--constraints)
3. [System Architecture](#3-system-architecture)
4. [Data Pipeline — PDF/CSV Ingestion](#4-data-pipeline--pdfcsv-ingestion)
5. [Database Schema](#5-database-schema)
6. [Backend Design (Rust)](#6-backend-design-rust)
7. [Frontend Design (TypeScript/React)](#7-frontend-design-typescriptreact)
8. [Feature Specifications](#8-feature-specifications)
9. [Screens & Navigation](#9-screens--navigation)
10. [Security Architecture](#10-security-architecture)
11. [Google Drive Sync](#11-google-drive-sync)
12. [Clustering & Intelligence Engine](#12-clustering--intelligence-engine)
13. [Tagging System — Hierarchical Precedence Model](#13-tagging-system--hierarchical-precedence-model)
14. [Data Visualization System](#14-data-visualization-system)
15. [Error Handling & Edge Cases](#15-error-handling--edge-cases)
16. [Crate & Dependency Map](#16-crate--dependency-map)
17. [Future Roadmap](#17-future-roadmap)

---

## 1. Executive Summary

**KharchaPani** is a privacy-first, offline personal expense manager and visualizer. Users import bank statements (PDF/CSV), and the app parses, encrypts, stores, clusters, and visualizes all transactions locally. The only cloud touchpoint is an optional Google Drive sync of the encrypted database file.

### Key Value Propositions

| Pillar | Description |
|---|---|
| **Privacy-First** | All data encrypted at rest (AES-256 via SQLCipher). PDF destroyed post-ingestion. Biometric/password lock. |
| **Intelligence** | DBSCAN clustering auto-identifies merchants, recurring payments, and income sources. |
| **Insight-Rich** | Interactive dashboards with income vs. expense breakdown, category drilldowns, and EOM balance forecasting. |
| **Cross-Platform** | Single codebase targets Desktop (Win/Mac/Linux) and Mobile (iOS/Android) via Tauri V2. |
| **Offline-Only** | Zero telemetry. Zero cloud dependency. Google Drive sync is opt-in and ships only the encrypted `.db` file. |

---

## 2. Core Philosophy & Constraints

### Hard Constraints (Non-Negotiable)

1. **No manual transaction entry** — data enters only via PDF or CSV import.
2. **No cloud processing** — all parsing, clustering, and analytics run locally.
3. **No double-counting** — a transaction's monetary value is counted exactly once in aggregate views, regardless of how many tags it has.
4. **No multi-currency** — single currency (INR) assumed.
5. **No NLP/AI** in v1 — clustering is purely algorithmic (DBSCAN). AI integration is deferred.
6. **No export/reporting** — the app is the report.
7. **No budget-setting** — app is analytical, not prescriptive.

### Design Principles

- **Mobile-first UI**, responsive desktop adaptation
- **One unified account view** — even if the user has multiple bank accounts, they are merged into a single timeline
- **Deterministic clustering** — same input always produces the same clusters
- **Minimal permissions** — app requests only filesystem and optional Google Drive access

---

## 3. System Architecture

### 3.1 High-Level Architecture

```
┌─────────────────────────────────────────────────────────┐
│                    TAURI V2 SHELL                        │
│  ┌────────────────────┐   ┌───────────────────────────┐ │
│  │   FRONTEND (WebView)│   │   RUST BACKEND (Core)     │ │
│  │                    │   │                           │ │
│  │  React + TypeScript│◄──►  Tauri Commands (IPC)     │ │
│  │  Zustand State     │   │                           │ │
│  │  Recharts/D3       │   │  ┌─────────────────────┐  │ │
│  │  React Router      │   │  │  Ingestion Engine   │  │ │
│  │                    │   │  │  (PDF→CSV→Records)  │  │ │
│  └────────────────────┘   │  └─────────────────────┘  │ │
│                           │  ┌─────────────────────┐  │ │
│                           │  │  Analytics Engine   │  │ │
│                           │  │  (Clustering, Agg,  │  │ │
│                           │  │   Forecasting)      │  │ │
│                           │  └─────────────────────┘  │ │
│                           │  ┌─────────────────────┐  │ │
│                           │  │  Storage Layer      │  │ │
│                           │  │  (SQLCipher + CRUD) │  │ │
│                           │  └─────────────────────┘  │ │
│                           │  ┌─────────────────────┐  │ │
│                           │  │  Sync Engine        │  │ │
│                           │  │  (Google Drive API) │  │ │
│                           │  └─────────────────────┘  │ │
│                           └───────────────────────────┘ │
└─────────────────────────────────────────────────────────┘
```

### 3.2 Tauri V2 IPC Architecture

Communication between the frontend (WebView) and Rust backend flows through **Tauri Commands** (JSON-RPC style). Every command is an `async` Rust function annotated with `#[tauri::command]`.

```
Frontend (invoke)  ──JSON──►  Rust Command Handler
                   ◄──JSON──  Result<T, AppError>
```

**Event System** is used for:
- Progress updates during PDF ingestion (streaming progress bar)
- Background sync status notifications
- Clustering completion events

### 3.3 Project Directory Structure

```
kharcha-pani/
├── src/                          # Frontend (React + TypeScript)
│   ├── assets/
│   ├── components/
│   │   ├── common/               # Buttons, Modals, Toggles, Cards
│   │   ├── charts/               # Chart components (pie, bar, line, sankey)
│   │   ├── transactions/         # Transaction list, filters, tag chips
│   │   └── layout/               # AppShell, BottomNav, Sidebar
│   ├── hooks/                    # Custom React hooks (useTransactions, useTags)
│   ├── pages/                    # Route-level page components
│   │   ├── DashboardPage.tsx
│   │   ├── TransactionsPage.tsx
│   │   ├── InsightsPage.tsx
│   │   ├── TagManagerPage.tsx
│   │   ├── ImportPage.tsx
│   │   ├── SettingsPage.tsx
│   │   └── LockScreen.tsx
│   ├── store/                    # Zustand state stores
│   ├── styles/                   # Global CSS + design tokens
│   ├── types/                    # TypeScript interfaces/types
│   ├── utils/                    # Frontend utilities
│   ├── App.tsx
│   └── main.tsx
├── src-tauri/                    # Rust Backend
│   ├── src/
│   │   ├── commands/             # Tauri command handlers
│   │   │   ├── import_cmd.rs
│   │   │   ├── transaction_cmd.rs
│   │   │   ├── tag_cmd.rs
│   │   │   ├── analytics_cmd.rs
│   │   │   ├── sync_cmd.rs
│   │   │   └── auth_cmd.rs
│   │   ├── db/                   # Database layer
│   │   │   ├── mod.rs
│   │   │   ├── schema.rs         # Table definitions & migrations
│   │   │   ├── queries.rs        # Prepared statements
│   │   │   └── connection.rs     # SQLCipher connection pool
│   │   ├── ingestion/            # PDF/CSV parsing
│   │   │   ├── mod.rs
│   │   │   ├── csv_parser.rs
│   │   │   ├── pdf_parser.rs     # Calls external pipeline
│   │   │   ├── normalizer.rs     # Field normalization
│   │   │   └── dedup.rs          # Duplicate detection
│   │   ├── analytics/            # Intelligence engine
│   │   │   ├── mod.rs
│   │   │   ├── clustering.rs     # DBSCAN implementation
│   │   │   ├── recurring.rs      # Recurring payment detection
│   │   │   ├── forecasting.rs    # EOM balance prediction
│   │   │   └── aggregation.rs    # Summary calculations
│   │   ├── sync/                 # Google Drive sync
│   │   │   ├── mod.rs
│   │   │   ├── drive_client.rs
│   │   │   └── conflict.rs
│   │   ├── security/             # Auth & encryption
│   │   │   ├── mod.rs
│   │   │   └── keychain.rs
│   │   ├── error.rs              # Unified error types
│   │   ├── state.rs              # App state (Mutex<Connection>)
│   │   └── lib.rs                # Entry point, command registration
│   ├── capabilities/             # Tauri permission files
│   ├── icons/
│   ├── Cargo.toml
│   └── tauri.conf.json
├── package.json
├── tsconfig.json
└── vite.config.ts
```

---

## 4. Data Pipeline — PDF/CSV Ingestion

### 4.1 Pipeline Flow

```mermaid
graph LR
    A[User uploads PDF] --> B[PDF Parser - external Python script]
    B --> C[Raw CSV output]
    C --> D[CSV Parser - Rust]
    A2[User uploads CSV] --> D
    D --> E[Field Normalizer]
    E --> F[Duplicate Detector]
    F --> G[SQLCipher INSERT]
    G --> H[Trigger Clustering re-run]
    H --> I[Delete source PDF]
```

### 4.2 Raw Data Structure (from CSV)

Based on the actual bank statement data analyzed, each transaction row contains:

| Field | Example | Notes |
|---|---|---|
| `Txn Date` | `12 Sep 2025` | May span multiple lines in raw PDF |
| `Value Date` | `12 Sep 2025` | Settlement date |
| `Description` | `UPI/DR/525581895498/SUDIP TO/YESB/q608146919/UPI-` | Multi-line, contains counterparty info |
| `Ref No./Cheque No.` | `TRANSFER TO 4897695162091` | Reference identifier |
| `Debit` | `25.00` | Empty if credit |
| `Credit` | *(empty)* | Empty if debit |
| `Balance` | `10,696.17` | Running balance after transaction |

### 4.3 Normalization Rules

The normalizer performs these transformations on each raw record:

1. **Date Parsing** — Handle `DD Mon YYYY` format across line breaks → `YYYY-MM-DD` (ISO 8601)
2. **Amount Cleaning** — Strip commas, parse to `f64`, store as integer cents (`i64`) to avoid floating-point errors
3. **Transaction Type** — Derive `DEBIT` or `CREDIT` from which column is populated
4. **Counterparty Extraction** — Parse the `Description` field:
   - UPI: extract name between `UPI/DR/` or `UPI/CR/` and the next `/`
   - NEFT: extract from `NEFT*...*name*`
   - IMPS: extract from `IMPS/.../name/`
   - ATM: flag as `ATM_WITHDRAWAL`
   - ACH/NACH: extract originator name
5. **UPI Handle Extraction** — Extract VPA (e.g., `srinwantid@punb`) from description
6. **Deduplication Hash** — Generate `SHA-256(date + amount + ref_no + description_first_50_chars)`

### 4.4 Duplicate Detection Strategy

A transaction is considered a duplicate if its **dedup hash** matches an existing record. During import:

1. Compute hash for each incoming record
2. Query existing hashes in batch (`SELECT hash FROM transactions WHERE hash IN (...)`)
3. Skip records whose hash already exists
4. Report: `{imported: N, skipped_duplicates: M, errors: K}`

---

## 5. Database Schema

### 5.1 Encryption Layer

- **Engine:** SQLCipher 4.x (AES-256-CBC, PBKDF2-SHA512 key derivation)
- **Rust crate:** `rusqlite` with `bundled-sqlcipher` feature
- **Key source:** User's password, derived via PBKDF2 with 256,000 iterations
- **On first launch:** User sets a master password → key derived → empty encrypted DB created
- **On subsequent launches:** User enters password (or biometric) → key derived → DB opened

### 5.2 Entity Relationship Diagram

```mermaid
erDiagram
    ACCOUNTS ||--o{ TRANSACTIONS : contains
    TRANSACTIONS ||--o{ TRANSACTION_TAGS : has
    TAGS ||--o{ TRANSACTION_TAGS : applied_to
    TRANSACTIONS ||--o{ MERCHANT_MAPPINGS : identified_as
    MERCHANTS ||--o{ MERCHANT_MAPPINGS : maps_to
    TAGS ||--o{ EVENT_RANGES : defines
    TRANSACTIONS }o--o| RECURRING_GROUPS : belongs_to

    ACCOUNTS {
        INTEGER id PK
        TEXT bank_name
        TEXT account_number_masked
        TEXT account_alias
        INTEGER created_at
        INTEGER updated_at
    }

    TRANSACTIONS {
        INTEGER id PK
        INTEGER account_id FK
        TEXT txn_date
        TEXT value_date
        TEXT raw_description
        TEXT normalized_counterparty
        TEXT upi_handle
        TEXT ref_no
        INTEGER amount_paise
        TEXT txn_type
        INTEGER balance_paise
        TEXT dedup_hash
        INTEGER recurring_group_id FK
        INTEGER merchant_id FK
        INTEGER created_at
    }

    TAGS {
        INTEGER id PK
        TEXT name
        TEXT color_hex
        TEXT icon
        INTEGER priority
        INTEGER created_at
    }

    TRANSACTION_TAGS {
        INTEGER id PK
        INTEGER transaction_id FK
        INTEGER tag_id FK
        INTEGER created_at
    }

    EVENT_RANGES {
        INTEGER id PK
        INTEGER tag_id FK
        TEXT start_date
        TEXT end_date
    }

    MERCHANTS {
        INTEGER id PK
        TEXT display_name
        TEXT category
        INTEGER created_at
        INTEGER updated_at
    }

    MERCHANT_MAPPINGS {
        INTEGER id PK
        INTEGER merchant_id FK
        TEXT raw_pattern
        TEXT upi_handle
        INTEGER confirmed_by_user
    }

    RECURRING_GROUPS {
        INTEGER id PK
        TEXT label
        INTEGER amount_paise
        INTEGER day_of_month
        TEXT txn_type
        INTEGER merchant_id FK
        INTEGER is_active
    }

    IMPORT_LOG {
        INTEGER id PK
        INTEGER account_id FK
        TEXT source_filename
        TEXT source_type
        TEXT date_range_start
        TEXT date_range_end
        INTEGER records_imported
        INTEGER duplicates_skipped
        INTEGER errors
        INTEGER imported_at
    }

    APP_CONFIG {
        TEXT key PK
        TEXT value
    }
```

### 5.3 Table Definitions (SQL)

```sql
-- All monetary values stored as INTEGER in paise (1/100 of INR)
-- All dates stored as TEXT in ISO 8601 format (YYYY-MM-DD)
-- All timestamps stored as INTEGER (Unix epoch seconds)

CREATE TABLE IF NOT EXISTS accounts (
    id              INTEGER PRIMARY KEY AUTOINCREMENT,
    bank_name       TEXT NOT NULL,
    account_number_masked TEXT,          -- e.g., "XXXX1234"
    account_alias   TEXT DEFAULT 'Primary',
    created_at      INTEGER NOT NULL,
    updated_at      INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS transactions (
    id                    INTEGER PRIMARY KEY AUTOINCREMENT,
    account_id            INTEGER NOT NULL REFERENCES accounts(id),
    txn_date              TEXT NOT NULL,       -- YYYY-MM-DD
    value_date            TEXT,                -- YYYY-MM-DD
    raw_description       TEXT NOT NULL,
    normalized_counterparty TEXT,              -- Cleaned name
    upi_handle            TEXT,                -- e.g., srinwantid@punb
    ref_no                TEXT,
    amount_paise          INTEGER NOT NULL,    -- Always positive
    txn_type              TEXT NOT NULL CHECK(txn_type IN ('DEBIT','CREDIT')),
    balance_paise         INTEGER,
    dedup_hash            TEXT NOT NULL UNIQUE,
    recurring_group_id    INTEGER REFERENCES recurring_groups(id),
    merchant_id           INTEGER REFERENCES merchants(id),
    created_at            INTEGER NOT NULL
);

CREATE INDEX idx_txn_date ON transactions(txn_date);
CREATE INDEX idx_txn_type ON transactions(txn_type);
CREATE INDEX idx_txn_merchant ON transactions(merchant_id);
CREATE INDEX idx_txn_counterparty ON transactions(normalized_counterparty);
CREATE INDEX idx_txn_dedup ON transactions(dedup_hash);

CREATE TABLE IF NOT EXISTS tags (
    id          INTEGER PRIMARY KEY AUTOINCREMENT,
    name        TEXT NOT NULL UNIQUE,
    color_hex   TEXT NOT NULL DEFAULT '#6366f1',
    icon        TEXT,                             -- emoji or icon name
    priority    INTEGER NOT NULL DEFAULT 0,       -- higher = takes precedence in aggregates
    created_at  INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS transaction_tags (
    id              INTEGER PRIMARY KEY AUTOINCREMENT,
    transaction_id  INTEGER NOT NULL REFERENCES transactions(id) ON DELETE CASCADE,
    tag_id          INTEGER NOT NULL REFERENCES tags(id) ON DELETE CASCADE,
    created_at      INTEGER NOT NULL,
    UNIQUE(transaction_id, tag_id)
);

CREATE INDEX idx_tt_txn ON transaction_tags(transaction_id);
CREATE INDEX idx_tt_tag ON transaction_tags(tag_id);

CREATE TABLE IF NOT EXISTS event_ranges (
    id          INTEGER PRIMARY KEY AUTOINCREMENT,
    tag_id      INTEGER NOT NULL REFERENCES tags(id) ON DELETE CASCADE,
    start_date  TEXT NOT NULL,
    end_date    TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS merchants (
    id            INTEGER PRIMARY KEY AUTOINCREMENT,
    display_name  TEXT NOT NULL,
    category      TEXT,                  -- e.g., 'Food', 'Transport', 'Telecom'
    created_at    INTEGER NOT NULL,
    updated_at    INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS merchant_mappings (
    id                INTEGER PRIMARY KEY AUTOINCREMENT,
    merchant_id       INTEGER NOT NULL REFERENCES merchants(id) ON DELETE CASCADE,
    raw_pattern       TEXT,              -- substring match from description
    upi_handle        TEXT,              -- exact VPA match
    confirmed_by_user INTEGER DEFAULT 0  -- 0=auto-detected, 1=user-confirmed
);

CREATE TABLE IF NOT EXISTS recurring_groups (
    id            INTEGER PRIMARY KEY AUTOINCREMENT,
    label         TEXT,
    amount_paise  INTEGER NOT NULL,
    day_of_month  INTEGER NOT NULL,       -- 1-31
    txn_type      TEXT NOT NULL CHECK(txn_type IN ('DEBIT','CREDIT')),
    merchant_id   INTEGER REFERENCES merchants(id),
    is_active     INTEGER DEFAULT 1
);

CREATE TABLE IF NOT EXISTS import_log (
    id                  INTEGER PRIMARY KEY AUTOINCREMENT,
    account_id          INTEGER NOT NULL REFERENCES accounts(id),
    source_filename     TEXT NOT NULL,
    source_type         TEXT NOT NULL CHECK(source_type IN ('PDF','CSV')),
    date_range_start    TEXT,
    date_range_end      TEXT,
    records_imported    INTEGER DEFAULT 0,
    duplicates_skipped  INTEGER DEFAULT 0,
    errors              INTEGER DEFAULT 0,
    imported_at         INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS app_config (
    key   TEXT PRIMARY KEY,
    value TEXT NOT NULL
);
-- Default config entries:
-- ('last_sync_timestamp', '0')
-- ('gdrive_enabled', 'false')
-- ('theme', 'dark')
-- ('biometric_enabled', 'false')
-- ('clustering_version', '0')
```

---

## 6. Backend Design (Rust)

### 6.1 Core Modules & Responsibilities

| Module | Crate/File | Responsibility |
|---|---|---|
| `db::connection` | `rusqlite` + `bundled-sqlcipher` | Encrypted DB connection pool, migrations |
| `db::queries` | — | All prepared SQL statements as constants |
| `ingestion::csv_parser` | `csv` | Parse normalized CSV into `RawTransaction` structs |
| `ingestion::pdf_parser` | `std::process::Command` | Shell out to user's existing Python PDF→CSV pipeline |
| `ingestion::normalizer` | `chrono`, `regex` | Date parsing, amount cleaning, counterparty extraction |
| `ingestion::dedup` | `sha2` | Generate and check dedup hashes |
| `analytics::clustering` | Custom DBSCAN impl | Cluster transactions by counterparty/UPI handle |
| `analytics::recurring` | — | Detect recurring payments (same amount + same date) |
| `analytics::forecasting` | — | Weighted moving average for EOM balance prediction |
| `analytics::aggregation` | — | Sum/group-by queries for dashboard charts |
| `sync::drive_client` | `google-drive3`, `yup-oauth2` | OAuth2, upload/download encrypted `.db` |
| `security::keychain` | `keyring` | OS keychain integration for storing derived key |
| `commands::*` | `tauri::command` | IPC bridge — one file per feature domain |

### 6.2 Key Rust Data Structures

```rust
#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct Transaction {
    pub id: i64,
    pub account_id: i64,
    pub txn_date: String,           // YYYY-MM-DD
    pub value_date: Option<String>,
    pub raw_description: String,
    pub normalized_counterparty: Option<String>,
    pub upi_handle: Option<String>,
    pub ref_no: Option<String>,
    pub amount_paise: i64,
    pub txn_type: TxnType,          // DEBIT | CREDIT
    pub balance_paise: Option<i64>,
    pub tags: Vec<Tag>,
    pub merchant: Option<Merchant>,
    pub recurring_group_id: Option<i64>,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub enum TxnType { DEBIT, CREDIT }

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct Tag {
    pub id: i64,
    pub name: String,
    pub color_hex: String,
    pub icon: Option<String>,
    pub priority: i32,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct Merchant {
    pub id: i64,
    pub display_name: String,
    pub category: Option<String>,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct DashboardSummary {
    pub period: String,
    pub total_income_paise: i64,
    pub total_expense_paise: i64,
    pub net_paise: i64,
    pub opening_balance_paise: i64,
    pub closing_balance_paise: i64,
    pub forecasted_eom_balance_paise: Option<i64>,
    pub top_expense_categories: Vec<CategoryBreakdown>,
    pub top_income_sources: Vec<CategoryBreakdown>,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct CategoryBreakdown {
    pub label: String,
    pub amount_paise: i64,
    pub percentage: f64,
    pub color: String,
}
```

### 6.3 Tauri Command Interface

```rust
// === Import Commands ===
#[tauri::command]
async fn import_csv(path: String, account_id: i64, state: State<'_, AppState>)
    -> Result<ImportResult, AppError>;

#[tauri::command]
async fn import_pdf(path: String, account_id: i64, state: State<'_, AppState>)
    -> Result<ImportResult, AppError>;

// === Transaction Commands ===
#[tauri::command]
async fn get_transactions(filters: TransactionFilters, state: State<'_, AppState>)
    -> Result<PaginatedResult<Transaction>, AppError>;

#[tauri::command]
async fn tag_transactions(txn_ids: Vec<i64>, tag_id: i64, state: State<'_, AppState>)
    -> Result<(), AppError>;

#[tauri::command]
async fn untag_transactions(txn_ids: Vec<i64>, tag_id: i64, state: State<'_, AppState>)
    -> Result<(), AppError>;

#[tauri::command]
async fn create_event_tag(name: String, start: String, end: String, color: String)
    -> Result<Tag, AppError>;

// === Analytics Commands ===
#[tauri::command]
async fn get_dashboard(period: String, state: State<'_, AppState>)
    -> Result<DashboardSummary, AppError>;

#[tauri::command]
async fn get_category_breakdown(period: String, view_mode: ViewMode, state: State<'_, AppState>)
    -> Result<Vec<CategoryBreakdown>, AppError>;

#[tauri::command]
async fn get_balance_trend(start: String, end: String, state: State<'_, AppState>)
    -> Result<Vec<BalancePoint>, AppError>;

#[tauri::command]
async fn get_income_vs_expense(granularity: Granularity, state: State<'_, AppState>)
    -> Result<Vec<IncomeExpensePoint>, AppError>;

#[tauri::command]
async fn get_recurring_payments(state: State<'_, AppState>)
    -> Result<Vec<RecurringGroup>, AppError>;

// === Merchant Commands ===
#[tauri::command]
async fn get_merchant_suggestions(state: State<'_, AppState>)
    -> Result<Vec<MerchantCluster>, AppError>;

#[tauri::command]
async fn confirm_merchant_mapping(cluster_id: i64, display_name: String, category: String)
    -> Result<Merchant, AppError>;

// === Sync Commands ===
#[tauri::command]
async fn sync_to_drive(state: State<'_, AppState>) -> Result<SyncResult, AppError>;

#[tauri::command]
async fn sync_from_drive(state: State<'_, AppState>) -> Result<SyncResult, AppError>;

// === Auth Commands ===
#[tauri::command]
async fn unlock(password: String, state: State<'_, AppState>) -> Result<bool, AppError>;

#[tauri::command]
async fn check_biometric_available() -> Result<bool, AppError>;

#[tauri::command]
async fn biometric_unlock(state: State<'_, AppState>) -> Result<bool, AppError>;
```

---

## 7. Frontend Design (TypeScript/React)

### 7.1 Technology Choices

| Layer | Technology | Rationale |
|---|---|---|
| **Framework** | React 18+ | Component model, huge ecosystem, Tauri template support |
| **Language** | TypeScript (strict) | Type safety across IPC boundary |
| **State** | Zustand | Lightweight, no boilerplate, works well outside React tree |
| **Routing** | React Router v6 | Standard SPA routing with nested layouts |
| **Charts** | Recharts + D3.js | Recharts for standard charts, D3 for custom Sankey/sunburst |
| **Styling** | Vanilla CSS + CSS Modules | Full control, no framework overhead, design-token driven |
| **IPC** | `@tauri-apps/api` | Type-safe `invoke()` calls to Rust backend |
| **Icons** | Lucide React | Clean, consistent icon set |
| **Date handling** | date-fns | Tree-shakeable, immutable date utilities |

### 7.2 Design System — Tokens

```css
:root {
  /* Color Palette — Dark Mode (Default) */
  --bg-primary: #0a0a0f;
  --bg-secondary: #12121a;
  --bg-card: #1a1a2e;
  --bg-elevated: #222236;
  --text-primary: #eaeaf0;
  --text-secondary: #8888a0;
  --text-muted: #555570;
  --accent-primary: #6366f1;     /* Indigo */
  --accent-success: #22c55e;     /* Green — income */
  --accent-danger: #ef4444;      /* Red — expense */
  --accent-warning: #f59e0b;     /* Amber */
  --accent-info: #3b82f6;        /* Blue */
  --border: #2a2a40;
  --shadow: rgba(0,0,0,0.4);

  /* Typography */
  --font-sans: 'Inter', -apple-system, sans-serif;
  --font-mono: 'JetBrains Mono', monospace;
  --text-xs: 0.75rem;
  --text-sm: 0.875rem;
  --text-base: 1rem;
  --text-lg: 1.125rem;
  --text-xl: 1.25rem;
  --text-2xl: 1.5rem;
  --text-3xl: 2rem;

  /* Spacing */
  --space-1: 0.25rem;
  --space-2: 0.5rem;
  --space-3: 0.75rem;
  --space-4: 1rem;
  --space-6: 1.5rem;
  --space-8: 2rem;

  /* Radius */
  --radius-sm: 6px;
  --radius-md: 10px;
  --radius-lg: 16px;
  --radius-full: 9999px;

  /* Transitions */
  --transition-fast: 150ms ease;
  --transition-normal: 250ms ease;
}
```

### 7.3 Zustand Store Architecture

```typescript
// store/useTransactionStore.ts
interface TransactionStore {
  transactions: Transaction[];
  filters: TransactionFilters;
  isLoading: boolean;
  totalCount: number;
  page: number;
  setFilters: (f: Partial<TransactionFilters>) => void;
  fetchTransactions: () => Promise<void>;
  tagSelected: (tagId: number) => Promise<void>;
}

// store/useDashboardStore.ts
interface DashboardStore {
  summary: DashboardSummary | null;
  period: string;                    // "2025-09" or "2025-Q3" or "2025"
  viewMode: 'category' | 'merchant' | 'tag' | 'counterparty';
  granularity: 'daily' | 'weekly' | 'monthly';
  setPeriod: (p: string) => void;
  setViewMode: (v: ViewMode) => void;
  fetchDashboard: () => Promise<void>;
}

// store/useTagStore.ts
interface TagStore {
  tags: Tag[];
  fetchTags: () => Promise<void>;
  createTag: (name: string, color: string) => Promise<Tag>;
  createEventTag: (name: string, start: string, end: string) => Promise<Tag>;
  deleteTag: (id: number) => Promise<void>;
}

// store/useAppStore.ts
interface AppStore {
  isUnlocked: boolean;
  theme: 'dark' | 'light';
  syncStatus: 'idle' | 'syncing' | 'error' | 'success';
  setUnlocked: (v: boolean) => void;
  toggleTheme: () => void;
}
```

### 7.4 Responsive Layout Strategy

```
┌─ MOBILE (< 768px) ──────────────┐    ┌─ DESKTOP (≥ 1024px) ─────────────────────┐
│  ┌────────────────────────────┐  │    │  ┌──────┐  ┌──────────────────────────┐  │
│  │  Top App Bar (title+menu)  │  │    │  │      │  │                          │  │
│  ├────────────────────────────┤  │    │  │ Side │  │     Main Content Area    │  │
│  │                            │  │    │  │ bar  │  │                          │  │
│  │      Main Content Area     │  │    │  │      │  │                          │  │
│  │      (scrollable)          │  │    │  │ Nav  │  │                          │  │
│  │                            │  │    │  │      │  │                          │  │
│  ├────────────────────────────┤  │    │  │      │  │                          │  │
│  │  Bottom Navigation Bar     │  │    │  └──────┘  └──────────────────────────┘  │
│  │  [Dashboard|Txns|Tags|More]│  │    └──────────────────────────────────────────┘
│  └────────────────────────────┘  │
└──────────────────────────────────┘
```

- **Mobile:** Bottom tab navigation (4 tabs: Dashboard, Transactions, Tags, More)
- **Tablet (768–1023px):** Collapsed sidebar with icons only + main content
- **Desktop (≥1024px):** Expanded sidebar with labels + main content

---

## 8. Feature Specifications

### 8.1 F1 — PDF/CSV Import

| Aspect | Detail |
|---|---|
| **Trigger** | User taps "Import" → file picker (PDF or CSV) |
| **PDF Flow** | Rust shells out to bundled Python script → produces temp CSV → CSV parser ingests → temp files deleted |
| **CSV Flow** | Rust CSV parser directly ingests |
| **Progress** | Tauri event stream → frontend progress bar with live counter |
| **Post-import** | Summary modal: `{imported, duplicates_skipped, errors}` |
| **Source deletion** | PDF source file is **deleted** after successful import. CSV is kept (user's choice). |
| **Account handling** | User selects which account to import into (or creates new) |
| **Bank selection** | v1: single bank format. Bank format selector UI for future expansion |

**State Machine:**
```
IDLE → SELECTING_FILE → PARSING → NORMALIZING → DEDUPLICATING → INSERTING → CLUSTERING → COMPLETE
                                                                                    ↓
                                                                                  ERROR
```

### 8.2 F2 — Transaction Browsing & Filtering

**Filters available:**

| Filter | Type | UI Control |
|---|---|---|
| Date range | `start_date..end_date` | Date range picker |
| Transaction type | `DEBIT` / `CREDIT` / `ALL` | Segmented control |
| Amount range | `min..max` | Dual slider |
| Tag | multi-select | Chip selector |
| Merchant | single-select | Dropdown with search |
| Counterparty | free text | Autocomplete input |
| Recurring only | boolean | Toggle switch |

**Transaction List Item (Mobile):**
```
┌──────────────────────────────────────┐
│  ↑ SUDIP TO                    ₹25 ↓│
│  12 Sep 2025     UPI Transfer        │
│  [🍕 Food] [✈️ Trip]                │
└──────────────────────────────────────┘
```
- Red text + down arrow for debit, green text + up arrow for credit
- Tap to expand → shows raw description, ref no, balance, all tags, edit tags button

### 8.3 F3 — Merchant Mapping (Auto-Clustering + Manual)

**Auto-detection flow:**
1. After import, clustering engine groups transactions by `normalized_counterparty` or `upi_handle`
2. Each cluster becomes a "Suggested Merchant" shown in the Merchant Manager screen
3. User reviews: confirms name, assigns category (Food, Transport, Telecom, etc.)
4. Once confirmed, all future transactions matching the pattern auto-map to that merchant

**Data model interaction:**
- Cluster creates entries in `merchant_mappings` with `confirmed_by_user = 0`
- User confirmation sets `confirmed_by_user = 1` and creates/updates `merchants` row
- On next import, normalizer checks `merchant_mappings` to auto-assign `merchant_id`

### 8.4 F4 — Tagging System

See [Section 13](#13-tagging-system--hierarchical-precedence-model) for the full precedence model.

**Tag Types:**

| Type | Description | Creation Method |
|---|---|---|
| **Manual Tag** | User selects transactions → assigns tag | Transaction detail or bulk selection |
| **Event Tag** | Date-range tag — all transactions in range auto-tagged | Tag Manager → "Create Event" |
| **Merchant-Category Tag** | Auto-derived from merchant's category | Automatic when merchant confirmed |

**Multi-tag rule:** A transaction can have unlimited tags, but its monetary value is counted under the **highest-priority tag** in aggregate views.

### 8.5 F5 — Recurring Payment Detection

**Algorithm:**
```
FOR each unique (normalized_counterparty OR upi_handle, amount_paise, txn_type):
    group = all transactions matching this key
    dates = extract day_of_month from each txn_date
    IF all dates are the same day AND count(group) >= 3:
        mark as recurring
        create RecurringGroup entry
```

**Strict rule:** Same exact amount + same exact date of month. No tolerance for amount variation.

**UI Display:** Recurring payments page shows:
- List of detected recurring groups
- Each shows: merchant/counterparty name, amount, day of month, type (income/expense), active/inactive toggle
- Timeline showing when each recurrence happened

### 8.6 F6 — Income vs. Expense Analysis

Aggregation query groups transactions by `txn_type` and time period:

```sql
SELECT
    strftime('%Y-%m', txn_date) as period,
    txn_type,
    SUM(amount_paise) as total
FROM transactions
WHERE txn_date BETWEEN ? AND ?
GROUP BY period, txn_type
ORDER BY period;
```

**Visualization:** Grouped bar chart (green=income, red=expense) with net line overlay.

### 8.7 F7 — EOM Balance Forecasting

**Algorithm:** Exponential Weighted Moving Average (EWMA)

```
forecast_spending(month M) =
    α × actual_spending(M-1) +
    α(1-α) × actual_spending(M-2) +
    α(1-α)² × actual_spending(M-3) + ...

where α = 0.4 (smoothing factor, configurable)

forecast_income(month M) = same formula applied to income

forecasted_eom_balance = current_balance - forecast_spending + forecast_income
    + sum(known recurring debits remaining this month)
    + sum(known recurring credits remaining this month)
```

**Display:** Dashed line extending from current date to month end on the balance trend chart.

### 8.8 F8 — Duplicate Transaction Detection

Handled entirely during import (see Section 4.4). Post-import, no manual dedup tool is needed — the hash-based system is deterministic.

---

## 9. Screens & Navigation

### 9.1 Screen Map

```mermaid
graph TD
    LOCK[🔒 Lock Screen] --> DASH[📊 Dashboard]
    DASH --> TXN[📋 Transactions]
    DASH --> INSIGHTS[📈 Insights]
    DASH --> TAGS[🏷️ Tag Manager]
    DASH --> SETTINGS[⚙️ Settings]
    TXN --> TXN_DETAIL[Transaction Detail]
    TXN_DETAIL --> TAG_ASSIGN[Assign Tags]
    TAGS --> EVENT_CREATE[Create Event Tag]
    TAGS --> MERCHANT_MGR[Merchant Manager]
    SETTINGS --> IMPORT[📥 Import]
    SETTINGS --> SYNC[☁️ Google Drive Sync]
    SETTINGS --> SECURITY[🔐 Security]
    INSIGHTS --> RECURRING[🔄 Recurring Payments]
    INSIGHTS --> FORECAST[📉 Forecast]
```

### 9.2 Screen Specifications

#### Screen 1: Lock Screen
- **Purpose:** Authentication gate
- **Elements:**
  - App logo + name
  - Password input field
  - Biometric button (if available) — fingerprint/face icon
  - "Forgot password" info text (warns data is unrecoverable)
- **State transitions:** `LOCKED → AUTHENTICATING → UNLOCKED` or `LOCKED → AUTH_FAILED`

#### Screen 2: Dashboard
- **Purpose:** At-a-glance financial health overview
- **Layout (mobile):**
  ```
  ┌─────────────────────────────┐
  │  September 2025        ◄ ► │  ← Period selector
  ├─────────────────────────────┤
  │  ┌─────────┐ ┌───────────┐ │
  │  │ Income  │ │  Expense  │ │  ← Summary cards
  │  │ ₹33,500 │ │  ₹28,200  │ │
  │  │   ↑12%  │ │    ↓5%    │ │
  │  └─────────┘ └───────────┘ │
  │  ┌─────────────────────────┐│
  │  │ Balance: ₹10,351       ││  ← Current balance
  │  │ Forecast EOm: ₹8,200   ││  ← Predicted
  │  └─────────────────────────┘│
  ├─────────────────────────────┤
  │  [Balance Trend Line Chart] │  ← With forecast dashed line
  ├─────────────────────────────┤
  │  Spending Breakdown         │
  │  [Toggle: Category|Merchant]│  ← View mode selector
  │  [Donut/Pie Chart]          │
  │  ┌──────────────────────┐   │
  │  │ 🍕 Food      ₹4,200 │   │  ← Category list
  │  │ 🚂 Transport ₹3,600 │   │
  │  │ 📱 Telecom   ₹  378 │   │
  │  └──────────────────────┘   │
  ├─────────────────────────────┤
  │  Income Sources             │
  │  [Bar Chart]                │
  │  ┌──────────────────────┐   │
  │  │ 💰 Salary    ₹22,500│   │
  │  │ 🏦 Interest  ₹  128 │   │
  │  └──────────────────────┘   │
  └─────────────────────────────┘
  ```
- **Toggle Options:** The spending breakdown can switch between:
  - **By Category** — grouped by merchant category
  - **By Merchant** — individual merchants
  - **By Tag** — user-defined tags (respects priority for counting)
  - **By Counterparty** — raw normalized counterparty names

#### Screen 3: Transactions
- **Purpose:** Browse, search, filter, and tag transactions
- **Elements:**
  - Filter bar (collapsible) with all filter types from F2
  - Infinite-scroll transaction list
  - Multi-select mode (long-press to enter) for bulk tagging
  - FAB (Floating Action Button) → "Import" shortcut
- **Empty state:** Illustration + "Import your first statement" CTA

#### Screen 4: Transaction Detail
- **Purpose:** Full detail view of a single transaction
- **Elements:**
  - Amount (large, colored by type)
  - Date, counterparty, raw description
  - Merchant badge (if mapped)
  - Recurring indicator badge
  - Tag chips (with + button to add more)
  - Balance after transaction
  - Reference number

#### Screen 5: Insights
- **Purpose:** Deep analytical views
- **Sub-sections (tabs within page):**
  - **Income vs Expense** — grouped bar chart, configurable granularity (daily/weekly/monthly)
  - **Spending Trends** — line chart showing category-wise spending over time
  - **Recurring Payments** — list of detected recurring debits/credits
  - **Top Counterparties** — ranked list by total amount
  - **Forecast** — balance projection to end of current month

#### Screen 6: Tag Manager
- **Purpose:** Create, edit, delete tags and event ranges
- **Elements:**
  - List of all tags with color, icon, transaction count
  - "Create Tag" button → name, color picker, icon picker
  - "Create Event" button → name, date range picker, color
  - Swipe to delete (with confirmation)
  - Tag priority reordering (drag handles)

#### Screen 7: Merchant Manager (sub-screen of Tags)
- **Purpose:** Review auto-detected clusters, confirm merchants
- **Elements:**
  - "Suggestions" section — unconfirmed clusters with sample transactions
  - "Confirmed Merchants" section — named and categorized merchants
  - Each suggestion shows: pattern, sample transactions, suggested name
  - User can: confirm (name + category), merge two clusters, dismiss

#### Screen 8: Import
- **Purpose:** Import PDF or CSV bank statements
- **Elements:**
  - Bank selector (v1: single bank, greyed out others with "coming soon")
  - Account selector (or create new)
  - File picker button (PDF or CSV)
  - Progress bar during import
  - Result summary after completion

#### Screen 9: Settings
- **Purpose:** App configuration
- **Sections:**
  - **Security:** Change password, enable/disable biometric
  - **Google Drive Sync:** Connect, sync now, last sync time
  - **Appearance:** Theme toggle (dark/light)
  - **Data:** Import history log, total transaction count, DB size
  - **About:** Version, licenses

---

## 10. Security Architecture

### 10.1 Threat Model

| Threat | Mitigation |
|---|---|
| Device stolen, DB file accessed | SQLCipher AES-256 encryption; useless without passphrase |
| Password brute-force | PBKDF2 with 256K iterations makes each attempt ~0.5s |
| Memory dumping | SQLCipher's `sqlcipher_memset` sanitizes freed memory |
| PDF lingering on disk | Source PDF deleted immediately after successful ingestion |
| Man-in-the-middle on sync | Google Drive API uses TLS; DB file is encrypted anyway |
| Frontend XSS | Tauri's CSP (Content Security Policy) restricts scripts; no `eval()` |

### 10.2 Authentication Flow

```mermaid
sequenceDiagram
    participant U as User
    participant FE as Frontend
    participant BE as Rust Backend
    participant OS as OS Keychain
    participant DB as SQLCipher DB

    U->>FE: Launch app
    FE->>BE: check_biometric_available()
    BE->>OS: Query biometric hardware
    OS-->>BE: available: true/false
    BE-->>FE: BiometricStatus

    alt Biometric enabled
        U->>FE: Tap biometric button
        FE->>BE: biometric_unlock()
        BE->>OS: Authenticate + retrieve stored key
        OS-->>BE: encryption_key
        BE->>DB: PRAGMA key = '<key>'
        DB-->>BE: OK / Error
        BE-->>FE: success: true
    else Password
        U->>FE: Enter password
        FE->>BE: unlock(password)
        BE->>BE: PBKDF2(password, salt) → key
        BE->>DB: PRAGMA key = '<key>'
        DB-->>BE: OK / Error
        BE-->>FE: success: true/false
    end
```

### 10.3 Key Storage Strategy

- **First setup:** User creates password → Rust derives key via PBKDF2 → DB created with key → salt stored in `app_config`
- **Biometric enabled:** Derived key is stored in OS keychain (`keyring` crate) protected by biometric
  - macOS: Keychain with Touch ID access control
  - iOS: Secure Enclave via `@tauri-apps/plugin-biometric`
  - Android: Android Keystore with biometric binding
  - Windows: Windows Hello / DPAPI
  - Linux: GNOME Keyring / KWallet

---

## 11. Google Drive Sync

### 11.1 Sync Architecture

**What syncs:** The entire encrypted `.db` file (single file sync, not record-level).

**Why file-level sync:** Since the DB is encrypted, record-level merge is impossible without decrypting on a server. File-level sync keeps everything local and simple.

### 11.2 Sync Flow

```mermaid
sequenceDiagram
    participant U as User
    participant App as KharchaPani
    participant GD as Google Drive API

    U->>App: Tap "Sync Now"
    App->>App: Close DB connection (flush WAL)
    App->>App: Compute SHA-256 of local .db file

    App->>GD: List files(name='kharcha-pani.db')
    GD-->>App: Remote file metadata (if exists)

    alt No remote file
        App->>GD: Upload local .db
        GD-->>App: Upload complete
    else Remote exists
        App->>GD: Download remote .db → temp
        App->>App: Compare SHA-256 hashes

        alt Hashes match
            App-->>U: "Already in sync"
        else Local is newer (based on app_config.last_sync_timestamp)
            App->>GD: Upload local .db (overwrite)
            GD-->>App: Upload complete
        else Remote is newer
            App->>App: Replace local .db with remote
            App->>App: Re-derive key, reopen DB
        else Both changed (conflict)
            App-->>U: Prompt: "Keep Local" or "Keep Remote"
            U->>App: User chooses
            App->>App: Apply choice
        end
    end

    App->>App: Update app_config.last_sync_timestamp
    App-->>U: "Sync complete"
```

### 11.3 OAuth2 Setup

- **Crate:** `google-drive3` + `yup-oauth2`
- **Flow:** Installed application OAuth2 flow
  - Desktop: Launches browser → localhost redirect → captures auth code
  - Mobile: Uses `tauri-plugin-google-auth` with PKCE
- **Scopes:** `drive.file` only (access only files created by the app)
- **Token storage:** Refresh token stored in OS keychain (encrypted)

---

## 12. Clustering & Intelligence Engine

### 12.1 DBSCAN for Merchant Identification

**Goal:** Group transactions that go to the same merchant/person, even if the raw description strings vary slightly.

**Feature Vector per Transaction:**
```
features = [
    normalized_counterparty (string → one-hot or hash),
    upi_handle (string → exact match grouping),
    amount_paise (numeric),
]
```

**Practical approach (simplified for v1):**

Rather than a full high-dimensional DBSCAN, the v1 clustering is a **two-pass grouping**:

**Pass 1 — Exact UPI Handle Grouping:**
```
FOR each unique upi_handle:
    group = all transactions with this UPI handle
    IF count(group) >= 2:
        create MerchantCluster(pattern=upi_handle, type='upi')
```

**Pass 2 — Fuzzy Counterparty Grouping (DBSCAN on string similarity):**
```
remaining = transactions without UPI handle or unmatched
distance(a, b) = 1 - jaro_winkler_similarity(a.normalized_counterparty, b.normalized_counterparty)

DBSCAN(
    data = remaining,
    eps = 0.15,           // 85% similarity threshold
    min_points = 2
)

FOR each cluster:
    representative_name = most frequent counterparty in cluster
    create MerchantCluster(pattern=representative_name, type='name')
```

**Rust Implementation:** Custom DBSCAN with `strsim` crate for Jaro-Winkler distance. No external ML framework needed.

### 12.2 Recurring Payment Detection

Runs after clustering. For each merchant cluster:
```
FOR each unique (merchant_cluster_id, amount_paise, txn_type):
    txns = matching transactions, sorted by date
    days = [day_of_month(t.txn_date) for t in txns]
    IF all(days == days[0]) AND len(txns) >= 3:
        create RecurringGroup(
            amount = amount_paise,
            day = days[0],
            type = txn_type,
            merchant = merchant_cluster_id
        )
```

### 12.3 When Clustering Runs

- **After every import** — full re-clustering of all transactions
- **Incremental in future** — only re-cluster new + modified records (v2 optimization)
- **Runs async** — emits progress events to frontend
- **Result stored** — `clustering_version` in `app_config` incremented each run

---

## 13. Tagging System — Hierarchical Precedence Model

### 13.1 The Double-Counting Problem

A single transaction can carry multiple tags (e.g., "Summer Trip" + "Food"). In aggregate views like the dashboard pie chart, we must count the transaction's amount **exactly once**. The precedence model solves this.

### 13.2 Tag Priority

Each tag has an integer `priority` field (higher = takes precedence). When computing aggregates:

```
FOR each transaction T:
    tags = T.tags sorted by priority DESC
    primary_tag = tags[0]           // highest priority
    T.aggregate_category = primary_tag
```

**Example:**
| Tag | Priority |
|---|---|
| Summer Trip | 100 |
| Food | 50 |
| Transport | 50 |
| Telecom | 30 |

Transaction `₹200 at restaurant on trip` has tags: `[Summer Trip, Food]`
- **Main dashboard:** counted under "Summer Trip" (priority 100)
- **Trip drilldown:** when user views "Summer Trip" tag detail, the same transaction appears as "Food" (its second-highest tag)

### 13.3 Aggregation Query Logic

```sql
-- Main dashboard: get primary tag per transaction
WITH ranked_tags AS (
    SELECT
        tt.transaction_id,
        t.name as tag_name,
        t.color_hex,
        t.priority,
        ROW_NUMBER() OVER (
            PARTITION BY tt.transaction_id
            ORDER BY t.priority DESC, t.id ASC
        ) as rank
    FROM transaction_tags tt
    JOIN tags t ON t.id = tt.tag_id
)
SELECT
    rt.tag_name,
    rt.color_hex,
    SUM(txn.amount_paise) as total_paise,
    COUNT(*) as txn_count
FROM ranked_tags rt
JOIN transactions txn ON txn.id = rt.transaction_id
WHERE rt.rank = 1
  AND txn.txn_type = 'DEBIT'
  AND txn.txn_date BETWEEN ? AND ?
GROUP BY rt.tag_name, rt.color_hex
ORDER BY total_paise DESC;
```

```sql
-- Tag drilldown: when viewing a specific tag, show sub-tags
-- Example: viewing "Summer Trip" — show breakdown by other tags
WITH trip_transactions AS (
    SELECT transaction_id
    FROM transaction_tags
    WHERE tag_id = ?  -- Summer Trip tag ID
)
SELECT
    t.name as sub_tag_name,
    t.color_hex,
    SUM(txn.amount_paise) as total_paise,
    COUNT(*) as txn_count
FROM trip_transactions tt
JOIN transaction_tags tt2 ON tt2.transaction_id = tt.transaction_id
    AND tt2.tag_id != ?  -- Exclude the parent tag itself
JOIN tags t ON t.id = tt2.tag_id
JOIN transactions txn ON txn.id = tt.transaction_id
GROUP BY t.name, t.color_hex
ORDER BY total_paise DESC;
```

### 13.4 Event Tags — Auto-Tagging by Date Range

When user creates an event tag (e.g., "Summer Trip" from Aug 1–15):

1. Create `tags` row with name, color, priority
2. Create `event_ranges` row with `start_date`, `end_date`
3. Run query: find all transactions in date range
4. Insert `transaction_tags` rows for each

```sql
INSERT INTO transaction_tags (transaction_id, tag_id, created_at)
SELECT t.id, ?, strftime('%s', 'now')
FROM transactions t
WHERE t.txn_date BETWEEN ? AND ?
  AND NOT EXISTS (
    SELECT 1 FROM transaction_tags tt
    WHERE tt.transaction_id = t.id AND tt.tag_id = ?
  );
```

When new transactions are imported that fall within an existing event range, they are auto-tagged during the import pipeline.

---

## 14. Data Visualization System

### 14.1 Chart Types & Usage

| Chart Type | Library | Used In | Data Source |
|---|---|---|---|
| **Donut/Pie** | Recharts | Dashboard spending breakdown | `get_category_breakdown()` |
| **Grouped Bar** | Recharts | Income vs Expense (monthly) | `get_income_vs_expense()` |
| **Line (solid + dashed)** | Recharts | Balance trend + forecast | `get_balance_trend()` |
| **Horizontal Bar** | Recharts | Top counterparties / merchants | `get_category_breakdown()` |
| **Stacked Area** | Recharts | Spending trends by category over time | Custom aggregation |
| **Sankey** | D3.js | Money flow: Income sources → Categories | Custom aggregation |

### 14.2 Dashboard Toggle System

The spending breakdown section has a **segmented control** that switches between views:

```typescript
type ViewMode = 'category' | 'merchant' | 'tag' | 'counterparty';

// Each view mode queries different data:
// 'category'     → GROUP BY merchants.category
// 'merchant'     → GROUP BY merchants.display_name
// 'tag'          → GROUP BY tags.name (using priority precedence)
// 'counterparty' → GROUP BY transactions.normalized_counterparty
```

**UI behavior:**
- Toggle is a horizontal pill selector
- Switching view mode triggers a smooth chart transition animation
- Chart type remains the same (donut), only data changes
- Below the chart, a ranked list shows the breakdown items

### 14.3 Interactive Chart Features

- **Tap/click** on a donut segment → navigates to filtered transaction list for that category
- **Hover** (desktop) → tooltip with amount, percentage, transaction count
- **Period navigation** → left/right arrows or swipe to change month/quarter/year
- **Pinch to zoom** (mobile line charts) → zoom into date ranges
- **Long-press** a data point → shows exact value

### 14.4 Color Palette for Charts

Categories get consistent colors across all charts:

```typescript
const CHART_COLORS = {
  Food:        '#ef4444',  // Red
  Transport:   '#f59e0b',  // Amber
  Telecom:     '#3b82f6',  // Blue
  Shopping:    '#8b5cf6',  // Purple
  Transfer:    '#6366f1',  // Indigo
  ATM:         '#64748b',  // Slate
  Salary:      '#22c55e',  // Green
  Interest:    '#14b8a6',  // Teal
  Refund:      '#06b6d4',  // Cyan
  Other:       '#78716c',  // Stone
};

// Tags use their user-defined color_hex
// Untagged transactions use '--text-muted' color
```

---

## 15. Error Handling & Edge Cases

### 15.1 Error Type Hierarchy (Rust)

```rust
#[derive(Debug, thiserror::Error)]
pub enum AppError {
    #[error("Database error: {0}")]
    Database(#[from] rusqlite::Error),

    #[error("Authentication failed")]
    AuthFailed,

    #[error("Invalid password")]
    InvalidPassword,

    #[error("File not found: {0}")]
    FileNotFound(String),

    #[error("Parse error: {0}")]
    ParseError(String),

    #[error("CSV format error at row {row}: {message}")]
    CsvError { row: usize, message: String },

    #[error("Duplicate import: all {count} records already exist")]
    AllDuplicates { count: usize },

    #[error("Google Drive error: {0}")]
    SyncError(String),

    #[error("Biometric not available")]
    BiometricUnavailable,

    #[error("Internal error: {0}")]
    Internal(String),
}

// Serialize for frontend consumption
impl Serialize for AppError {
    fn serialize<S>(&self, serializer: S) -> Result<S::Ok, S::Error> {
        serializer.serialize_str(&self.to_string())
    }
}
```

### 15.2 Edge Cases & Handling

| Scenario | Handling |
|---|---|
| PDF parsing produces zero valid rows | Return `ParseError` with details; show user-friendly message |
| All imported records are duplicates | Return `AllDuplicates`; toast "No new transactions found" |
| CSV has mixed date formats | Normalizer tries multiple format patterns; flags unparseable rows |
| Amount is zero | Store normally; flag in UI as "₹0 transaction" |
| Balance column is missing/empty | Store as `NULL`; balance trend chart skips these points |
| User deletes all tags from a transaction | Transaction falls back to merchant category or "Uncategorized" |
| Recurring detection finds only 2 occurrences | Does not qualify (minimum 3 required); tracked but not shown |
| Google Drive sync mid-import | Sync button disabled during import; queued for after |
| DB file corruption | On failed `PRAGMA key`, show "Database may be corrupted" with option to re-import from Drive backup |
| App killed during import | On next launch, check `import_log` for incomplete entries; offer retry |
| Very large statement (5000+ transactions) | Import runs in batches of 500; progress bar streams events |
| Multi-line CSV fields (as in sample data) | CSV parser handles quoted multi-line fields natively |

---

## 16. Crate & Dependency Map

### 16.1 Rust Backend (Cargo.toml)

| Crate | Version | Purpose |
|---|---|---|
| `tauri` | 2.x | Application framework |
| `tauri-plugin-biometric` | 2.x | Biometric authentication (iOS/Android/macOS) |
| `tauri-plugin-dialog` | 2.x | File picker dialogs |
| `tauri-plugin-fs` | 2.x | Filesystem access |
| `rusqlite` | 0.31+ | SQLite interface (with `bundled-sqlcipher` feature) |
| `serde` + `serde_json` | 1.x | Serialization/deserialization |
| `chrono` | 0.4 | Date/time parsing and manipulation |
| `csv` | 1.3 | CSV file parsing |
| `regex` | 1.x | Counterparty name extraction patterns |
| `sha2` | 0.10 | SHA-256 hashing for dedup |
| `strsim` | 0.11 | String similarity (Jaro-Winkler) for clustering |
| `google-drive3` | 5.x | Google Drive API client |
| `yup-oauth2` | 8.x | OAuth2 authentication |
| `keyring` | 2.x | OS keychain integration |
| `thiserror` | 1.x | Error type derivation |
| `tokio` | 1.x | Async runtime |
| `tracing` | 0.1 | Structured logging |

### 16.2 Frontend (package.json)

| Package | Purpose |
|---|---|
| `react` + `react-dom` | UI framework |
| `typescript` | Type safety |
| `@tauri-apps/api` | IPC bridge to Rust |
| `@tauri-apps/plugin-biometric` | Biometric JS bindings |
| `@tauri-apps/plugin-dialog` | File picker JS bindings |
| `zustand` | State management |
| `react-router-dom` | Client-side routing |
| `recharts` | Chart components |
| `d3` + `@types/d3` | Advanced visualizations (Sankey) |
| `date-fns` | Date formatting and arithmetic |
| `lucide-react` | Icon library |
| `vite` | Build tool |

---

## 17. Future Roadmap

### Phase 1 — MVP (Current Scope)
- [x] Single bank PDF/CSV import
- [x] SQLCipher encrypted storage
- [x] Transaction browsing with filters
- [x] Manual tagging + event tags
- [x] DBSCAN merchant clustering
- [x] Recurring payment detection
- [x] Dashboard with spending/income breakdown
- [x] Balance trend chart
- [x] EOM balance forecasting
- [x] Biometric authentication
- [x] Dark/light theme

### Phase 2 — Enhanced Analytics
- [ ] Multi-bank support (pluggable parsers per bank format)
- [ ] NLP-based auto-categorization (local LLM, e.g., ONNX runtime)
- [ ] Spending anomaly detection (unusual amounts flagged)
- [ ] Year-over-year comparison charts
- [ ] Tax-related transaction flagging
- [ ] Custom report generation (PDF export)

### Phase 3 — Ecosystem
- [ ] Google Drive auto-sync (scheduled background sync)
- [ ] Widget support (iOS/Android home screen widgets showing balance)
- [ ] CSV export of filtered views
- [ ] Multi-currency support with exchange rate lookup
- [ ] Shared household accounts (family expense tracking)

### Phase 4 — Intelligence
- [ ] On-device LLM for natural language queries ("How much did I spend on food last quarter?")
- [ ] Predictive spending alerts ("You're on track to overspend this month")
- [ ] Smart receipt scanning (camera → OCR → transaction matching)
- [ ] Investment tracking integration (mutual funds, stocks)

---

## Appendix A — Sample Data Analysis

Based on the analyzed `latest_combined_tables.csv` (Sep–Nov 2025), here are patterns observed:

| Metric | Value |
|---|---|
| **Total transactions** | ~105 |
| **Date range** | 12 Sep 2025 – 18 Nov 2025 |
| **Transaction types** | UPI (90%+), ATM, NEFT, IMPS, ACH/NACH |
| **Recurring candidates** | Jio Telecom (₹189, ~18th of month), ACHDr Indian Clearing (₹2000, ~1st/21st) |
| **Top counterparties** | SRINWANT (credits), SINGH A S, KATHI JU, MITA BIS |
| **Largest single debit** | ₹15,420 (AANCHAL) |
| **Largest single credit** | ₹63,720 (NEFT from VIT) |
| **Description formats** | `UPI/DR/{ref}/{name}/{bank}/{handle}/` and `UPI/CR/...` patterns |
| **UPI handles seen** | `srinwantid@punb`, `jio@citiba`, `gpay-11250@utib`, etc. |

This validates the normalizer patterns described in Section 4.3.

---

## Appendix B — Glossary

| Term | Definition |
|---|---|
| **Paise** | Smallest currency unit (1 INR = 100 paise). All amounts stored as integers in paise. |
| **Dedup Hash** | SHA-256 fingerprint of a transaction used to prevent duplicate imports. |
| **Merchant Cluster** | A group of transactions identified by DBSCAN as belonging to the same merchant/person. |
| **Event Tag** | A tag with an associated date range that auto-captures all transactions in that period. |
| **Primary Tag** | The highest-priority tag on a transaction, used for aggregate calculations. |
| **EOM Forecast** | End-of-Month balance prediction using EWMA on historical spending/income data. |
| **ViewMode** | The breakdown dimension for dashboard charts (category/merchant/tag/counterparty). |
| **IPC** | Inter-Process Communication — the JSON-RPC bridge between frontend and Rust backend. |
| **SQLCipher** | Open-source SQLite extension providing AES-256 full-database encryption. |
| **DBSCAN** | Density-Based Spatial Clustering of Applications with Noise — unsupervised clustering algorithm. |
| **VPA** | Virtual Payment Address — UPI identifier (e.g., `user@bank`). |

---

*End of Design Document*
