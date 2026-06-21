# KharchaPani

An elegant, privacy-first, local-encrypted personal finance and expense tracker built with Tauri, React, and Rust. 

KharchaPani enables you to gain complete control over your finances by securely ingesting, categorizing, and analyzing bank statements offline, without sharing your sensitive financial details with any third-party servers.

---

## Key Features

- **Zero-Trust Encryption**: Everything is stored locally in an SQLite database encrypted via SQLCipher 4.x. Key derivation is powered by hardened PBKDF2-SHA512 based on your master password.
- **Biometric Authentication**: Seamlessly unlock your vault using your operating system's native biometric authenticator (via system keyring integration).
-  **Bank Statement Ingestion**: Seamlessly ingest PDF and CSV statements (such as SBI bank statements) with automatic normalization of transaction descriptions.
-  **Smart Deduplication**: Automatic deduplication of transactions using cryptographic hash verification (`dedup_hash`) to avoid duplicate imports.
-  **Categorization & Auto-Tagging**: Assign tags with custom colors and priority, define event-specific transaction ranges, and auto-map transactions to merchant profiles.
-  **Analytics & Insights**: Visualize cash flows via Sankey diagrams, monthly trend lines, categorization breakdowns, and recurring transaction grouping.
-  **Private Cloud Sync**: Keep your devices in sync using encrypted backups uploaded directly to the private App Data folder of your personal Google Drive account.

---

## Technology Stack

| Layer | Technology | Purpose |
| :--- | :--- | :--- |
| **Frontend** | React (v19) & TypeScript | User Interface & interactive state management |
| **Styling** | Vanilla CSS (M3E system) | Modern, responsive, and cohesive design tokens |
| **Routing** | React Router (v7) | App routing and lock-screen guard |
| **State** | Zustand | Lightweight global client state |
| **Charts** | Recharts & D3-Sankey | Dynamic financial flow and categorical visualizations |
| **App Core** | Tauri (v2) | Cross-platform desktop application framework |
| **Backend** | Rust | Core system commands, filesystem storage, and cryptographic operations |
| **Database** | SQLCipher (`rusqlite`) | Hardened, local-first encrypted SQLite database |
| **Security** | OS Keyring & Biometrics | Biometric unlocking and safe credential persistence |
| **Sync** | Google Drive API (`yup-oauth2`) | Secure, user-owned remote backups |
| **Ingestion** | Python (`pdfplumber`) | Bundled sidecar script for parsing bank statement tables from PDFs |

---

##  Basic Architecture

KharchaPani operates as a local-first application with a secure bridge between the web-based frontend and native Rust system services:

### 1. Security & Encryption Flow
- **Master Password**: When initializing the database, a unique 128-bit salt is generated, and a 256-bit encryption key is derived using PBKDF2-SHA512.
- **SQLCipher 4.x**: The derived key is applied directly to SQLCipher (using SHA512 HMAC and PBKDF2 parameters) to unlock or create the SQLite file (`kharcha.db`).
- **OS Keychain integration**: Optional biometric protection securely saves the hex-encoded key using the OS credential store (Keychain on macOS, Secret Service/keyring on Linux).

### 2. Frontend-Backend Communication
- **Tauri IPC Bridge**: The React frontend triggers async rust functions (using `invoke("command_name")`) to perform database queries, import files, and sync backups.
- **Application State**: Rust maintains the open database connection pool in a thread-safe mutex state (`AppState`), ensuring that closing or locking the app cleans connection buffers from memory.

### 3. Ingestion & Normalization
- **Python Sidecar**: Statement files (e.g. SBI PDFs) are parsed by a bundled python script using `pdfplumber` to flatten cells into a normalized 7-column CSV table.
- **Normalizer**: The Rust ingestion pipeline takes the CSV rows, cleans merchant descriptors, derives unique dedup hashes from transaction parameters (date, description, ref number, amount), and updates the tables inside the database.

### 4. Cloud Sync
- **Google Drive Auth**: OAuth 2.0 flow securely stores token secrets locally.
- **Zero-Knowledge Backup**: Database backups are transferred over HTTPS directly to the user's private Google Drive application folder, ensuring no metadata or database contents are visible to any intermediate server.

---

##  Screenshots

*Keep track of your financial health with modern, responsive interfaces.*

| Dashboard | Cash Flow (Sankey) |
| :---: | :---: |
| <!-- Placeholder for Dashboard Screenshot --> <div style="background: #1e1e2e; width: 350px; height: 220px; border-radius: 12px; display: flex; align-items: center; justify-content: center; color: #a6adc8; border: 1px dashed #45475a;">[ Dashboard Overview Screenshot ]</div> | <!-- Placeholder for Sankey Flow Screenshot --> <div style="background: #1e1e2e; width: 350px; height: 220px; border-radius: 12px; display: flex; align-items: center; justify-content: center; color: #a6adc8; border: 1px dashed #45475a;">[ Sankey Flow Visualisation ]</div> |

| Ingestion & Import | Settings & Biometrics |
| :---: | :---: |
| <!-- Placeholder for Ingestion Screenshot --> <div style="background: #1e1e2e; width: 350px; height: 220px; border-radius: 12px; display: flex; align-items: center; justify-content: center; color: #a6adc8; border: 1px dashed #45475a;">[ Bank Statement Ingestion ]</div> | <!-- Placeholder for Settings Screenshot --> <div style="background: #1e1e2e; width: 350px; height: 220px; border-radius: 12px; display: flex; align-items: center; justify-content: center; color: #a6adc8; border: 1px dashed #45475a;">[ Security & Backup Settings ]</div> |

---

##  Getting Started

### Prerequisites
- [Rust & Cargo](https://www.rust-lang.org/tools/install)
- [Node.js / Bun](https://nodejs.org/)
- [Python 3](https://www.python.org/) (for PDF statement extraction)

### Development
1. Install frontend dependencies:
   ```bash
   bun install
   ```
2. Run the application in development mode:
   ```bash
   bun tauri dev
   ```
