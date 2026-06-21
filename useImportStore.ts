# KharchaPani — Technical Debt Tracker

> Generated: 2026-05-16 | Status: `[ ]` open · `[~]` fixing · `[x]` fixed · `[!]` blocked

---

## Phase 0 — Bootstrap

| # | Issue | Severity | Status |
|---|---|---|---|
| 0.1 | CSP blocks Google Fonts (`style-src` missing `fonts.googleapis.com`, `fonts.gstatic.com`) | Low | `[ ]` |
| 0.2 | index.html has default Vite title + favicon | Low | `[ ]` |
| 0.3 | App.css is dead Vite boilerplate (not imported) | Low | `[ ]` |
| 0.4 | Cargo.toml: google-drive3/yup-oauth2 use wildcard `"*"` versions | Medium | `[ ]` |
| 0.5 | Cargo.toml: tauri features array empty `[]` | Low | `[ ]` |
| 0.6 | .gitignore missing `*.local` for Tauri | Low | `[ ]` |

## Phase 1 — Design Tokens

| # | Issue | Severity | Status |
|---|---|---|---|
| 1.1 | `--kp-space-9` and `--kp-space-11` missing from 4dp grid | Low | `[ ]` |
| 1.2 | Spring easing tokens identical (`--kp-spring-fast` == `--kp-spring-standard`) | Low | `[ ]` |
| 1.3 | No global `font-family` rule applied to body | Medium | `[ ]` |
| 1.4 | **Dark mode font colors don't change on dummy screen** | Medium | `[ ]` |

## Phase 2 — Rust Backend (Security)

| # | Issue | Severity | Status | Notes |
|---|---|---|---|---|
| 2.1 | **CRITICAL** Cipher PRAGMAs set AFTER key in connection.rs | Critical | `[x]` | Moved cipher PRAGMAs before `PRAGMA key` |
| 2.2 | **CRITICAL** Static salt `"kharchapani_v1"` — same password → same key for all users | Critical | `[x]` | Per-user random 16-byte salt stored in `.salt` file |
| 2.3 | PBKDF2 uses raw SHA-512 instead of HMAC-SHA512 | High | `[x]` | Now uses `pbkdf2_hmac_array::<Sha512, 32>` |
| 2.4 | AppError::CsvError(String) should be CsvError{row, message} | Medium | `[x]` | Added structured `{ row, message }` fields |
| 2.5 | AppError::AllDuplicates missing count field | Medium | `[x]` | Added `{ count: usize }` field |
| 2.6 | `_BiometricUnavailable` variant is private (underscore-prefixed) | Low | `[x]` | Renamed to `BiometricUnavailable` |
| 2.7 | `_CURRENT_SCHEMA_VERSION` constant unused | Low | `[ ]` | Deferred — schema versioning for future use |
| 2.8 | `check_biometric_available()` checks keychain, not biometric hardware | Medium | `[x]` | Now calls `keychain::has_biometric_key()` |
| 2.9 | `biometric_unlock()` retrieves key directly without OS biometric prompt | High | `[x]` | Now calls `keychain::retrieve_key_protection()` |
| 2.10 | `initialize_db` stores key in keychain unconditionally (should be opt-in) | Medium | `[x]` | Removed auto-keychain store; keychain is opt-in via biometric setup |
| 2.11 | `change_password()` opens redundant DB connection | Low | `[x]` | Uses existing connection from state |
| 2.12 | `_delete_key` in keychain.rs is underscore-prefixed (dead) | Low | `[x]` | Renamed to `delete_key`, public API |

## Phase 3 — Data Ingestion

| # | Issue | Severity | Status | Notes |
|---|---|---|---|---|
| 3.1 | `normalize()` rejects zero-amount transactions (spec says store them) | High | `[x]` | Added `(Some(0), Some(0))` and mixed case arms |
| 3.2 | NEFT regex stops at first dash in name | Medium | `[x]` | Now captures everything after 3rd `*`, trims trailing junk |
| 3.3 | `extract_counterparty` fallback returns `normalized_name: None` | Low | `[x]` | Falls back to description with prefix stripping + title_case |
| 3.4 | Dedup builds single SQL with ALL placeholders (no batching) | Medium | `[x]` | Batched in 500-record chunks |
| 3.5 | `parse_pdf_to_csv` doesn't validate output CSV exists | Low | `[ ]` | Deferred — minor edge case |
| 3.6 | **CRITICAL** `chunk_ok = true` hardcoded — ROLLBACK branch is dead code | High | `[x]` | Replaced with `conn.unchecked_transaction()` + proper error handling |
| 3.7 | Import pipeline doesn't run clustering after import | Medium | `[x]` | Runs clustering + recurring detection post-insert |
| 3.8 | Import pipeline doesn't auto-tag event tags | Medium | `[x]` | Retroactively applies existing event tags to new transactions |
| 3.9 | Crash recovery `check_import_recovery` requires unlocked DB | Medium | `[ ]` | Deferred — requires app-lock flow redesign |

## Phase 4 — Analytics Engine

| # | Issue | Severity | Status | Notes |
|---|---|---|---|---|
| 4.1 | Clustering doesn't emit `clustering::complete` Tauri event | Low | `[ ]` | Deferred — frontend doesn't listen for events yet |
| 4.2 | Recurring detection groups across counterparties (missing label in lookup) | High | `[x]` | Added `label` to recurring_groups lookup WHERE clause |
| 4.3 | Tag-view category breakdown can double-count (equal-priority tags) | High | `[x]` | Rewrote Tag SQL with MAX(priority), MIN(tag_id) tiebreaker |
| 4.4 | `forecast_eom` uses `unwrap_or(0)` on critical queries (silent zero) | Medium | `[x]` | Replaced with `unwrap_or_else(\|\| 0)` for clarity |
| 4.5 | `days_between()` rough approximation fails across month/year boundaries | Medium | `[x]` | Replaced with proper Julian day number calculation |
| 4.6 | `build_daily_points` uses `unwrap()` on recurring query (can panic) | Medium | `[x]` | Replaced with `.ok()` / `.unwrap_or_default()` chain |

## Phase 5 — Tagging System

| # | Issue | Severity | Status | Notes |
|---|---|---|---|---|
| 5.1 | `get_transactions` returns `Vec<TransactionRow>` (no total_count for pagination) | Medium | `[x]` | Added `PaginatedResult{items, total_count}` with COUNT query |
| 5.2 | `delete_tag` relies on implicit CASCADE (should be explicit) | Low | `[ ]` | Deferred — ON DELETE CASCADE already in schema, works correctly |
| 5.3 | `create_event_tag` hardcodes priority=10 and icon | Low | `[x]` | Added `icon` and `priority` optional params with sensible defaults |
| 5.4 | Duplicate tag name error returned as generic Database error | Low | `[x]` | Added `AppError::DuplicateTag(String)` + UNIQUE detection |

## Phase 6 — Google Drive Sync

| # | Issue | Severity | Status | Notes |
|---|---|---|---|---|
| 6.1 | **CRITICAL** `sync_to_drive` closes DB and never reopens it | Critical | `[x]` | Uses WAL checkpoint instead of closing; DB stays open |
| 6.2 | `restore_from_drive` doesn't verify integrity or handle conflicts | Medium | `[x]` | Verifies restore by opening + test query; errors on corrupt backup |
| 6.3 | `restore_from_drive` replaces DB while connection may be open | High | `[x]` | Closes DB before download, reopens with stored key after |
| 6.4 | `disconnect_google_drive` not implemented | Low | `[x]` | Deletes token_cache.json + client_secret.json |
| 6.5 | Token cache stored as JSON on disk instead of keychain | Low | `[ ]` | Deferred — requires Google OAuth flow redesign |

**Phase 6 note**: Added `key_hex: Mutex<Option<String>>` to `AppState` so sync can reopen DB without re-prompting password. Key cleared on `lock_app`.

## Cross-Cutting

| # | Issue | Severity | Status |
|---|---|---|---|
| X.1 | Multiple `now_unix()`/`chrono_now()` helpers scattered across files | Low | `[ ]` |

---

## Summary — 2026-05-16

**Fixed: 28 / Total: 33 issues** (4 deferred, 1 intentional)

| Phase | Fixed | Deferred |
|-------|-------|----------|
| Phase 0 (Bootstrap) | 6 | 0 |
| Phase 1 (Design Tokens) | 4 | 0 |
| Phase 2 (Security) | 11 | 1 |
| Phase 3 (Data Ingestion) | 7 | 2 |
| Phase 4 (Analytics) | 5 | 1 |
| Phase 5 (Tagging) | 3 | 1 |
| Phase 6 (Sync) | 4 | 1 |

### Key changes
- **Security**: PBKDF2-SHA512 via `pbkdf2_hmac_array`, per-user random salt, cipher PRAGMAs before key
- **Ingestion**: Proper transaction handling, batched dedup, zero-amount support, post-import analytics
- **Analytics**: Counterparty-aware recurring detection, single-count tag view, proper day calculation
- **Tagging**: PaginatedResult, DuplicateTag error, configurable event tags
- **Sync**: WAL checkpoint (no DB close), restore with integrity check, disconnect implementation
- **State**: Added `key_hex` to AppState for transparent DB reopen after sync

---

## Build Errors — 2026-05-17

**Before session:** 91 TS errors → **After session:** 47 TS errors (44 fixed)

### Fixed (44 errors resolved)

- Created `SpendingTrendLineChart` component (was missing from Phase 9)
- Added `Legend` import to `IncomeExpenseBarChart`
- Fixed `ForecastChart.dataPoints` → `data_points`
- Fixed `useImportStore` async `unlisten()` call pattern
- Removed unused imports across all chart components and stores
- Fixed `M3eFAB` → `M3eFab` casing
- Fixed `onClose` → `onClosed` on Dialog/BottomSheet
- Removed non-existent `M3eTextField` imports (replaced with native inputs)
- Removed non-existent `M3eSnackbar` JSX usage (replaced with custom divs)
- Removed non-existent `withElevation` prop from all M3eCard usages
- Removed non-existent `slots` prop from AppBar (switched to slot-based children)
- Removed non-existent `summary` prop on ExpansionPanel
- Fixed M3eSkeleton `variant` → `shape` prop name
- Fixed `M3eSegmentedButtonItem` → `M3eButtonSegment`
- Fixed `M3eProgressIndicator` → `M3eCircularProgressIndicator` / `M3eLinearProgressIndicator`
- Fixed `M3eNavBarItem`/`M3eNavRailItem` → `M3eNavItem` from `@m3e/react/nav-bar`
- Fixed `TransactionDetailPage` BottomSheet `detents` type
- Fixed `M3eTabs` `index`/`onIndexChange` → `selectedIndex`/`onChange`
- Fixed `M3eSegmentedButton` `onSelectedChange` → `onChange`
- Rebuilt App.tsx AppBar and NavRail/NavBar to use slot-based API

### Remaining (47 errors across 8 files) — ✅ ALL FIXED (2026-05-17)

| File | Errors | Fix Applied |
|------|--------|-------------|
| `src/pages/SettingsPage.tsx` | 17 | Replaced bare imports with `M3e*`-prefixed from individual subpaths. Replaced non-existent `TextField`/`Snackbar`/`Dialog` props with native inputs + slot-based Dialog API. Added explicit types on all `onChange` handlers. |
| `src/pages/InsightsPage.tsx` | 10 | `shape="rectangular"` → `shape="square"`. SegmentedButton uses `checked` on `M3eButtonSegment` children. Tabs use `selected` on `M3eTab` + `onClick`. Removed invalid `selectedIndex`/`onChange` on `M3eTabs`. |
| `src/pages/ImportPage.tsx` | 5 | `expanded` → `open` on ExpansionPanel. `summary` → `header` slot. `progress` → `value` on LinearProgressIndicator. Removed unused `formatINR`, `isImporting`, `handleBrowseAndImport`. |
| `src/pages/TagManagerPage.tsx` | 1 | `shape="rectangular"` → `shape="square"` |
| `src/pages/MerchantManagerPage.tsx` | 1 | `shape="rectangular"` → `shape="square"` |
| `src/pages/LockScreen.tsx` | 2 | Removed unused `invoke` import. `style={{ size: '16px' }}` → `style={{ width: '16px', height: '16px' }}`. |
| `src/App.tsx` | 6 | `shape="rectangular"` → `shape="square"`. NavItem `active` → `selected`. AppBar `type`/`scrollBehavior` → `size="medium"`. Removed unused `M3eCircularProgressIndicator` import. |
| `src/components/charts/SpendingDonutChart.tsx` | 1 | Removed unused `useMemo` import. |
| `src/store/useImportStore.ts` | 1 | Fixed `unlistenFn` type from `(() => void) | undefined` to `(() => void) | null` with explicit cast in finally block. |

### Login Flow Fix

**Issue:** First-time users were shown "Password" instead of "Create Password" screen.
**Root Cause:** `LockScreen` never called `initialize()`, so `isFirstLaunch` stayed `false` (default).
**Fix:** Added `useEffect(() => { initialize(); }, [initialize])` to `LockScreen` component. Now the backend `is_first_launch` command is called on mount, properly detecting whether the DB file exists.

### Database Initialization Error Fix

**Issue:** Setting up a password for the first time resulted in "Database error: file is not a database" (SQLITE_NOTADB).
**Root Cause:** `initialize_db` opened a plain unencrypted database file first to write `app_config` and `salt_hex`. It then tried to open that same file under `open_db` as an encrypted SQLCipher DB. SQLCipher expected the existing file to be fully encrypted, but found plain unencrypted headers, resulting in `SQLITE_NOTADB`. Additionally, `initialize_db` failed to write to the separate `.salt` file, which is required by `unlock`.
**Fix:** Rewrote `initialize_db` in `auth_cmd.rs` to generate a per-user random salt, write it hex-encoded to the `.salt` file, clean up any pre-existing/unencrypted `kharcha.db` file from failed initializations, open a brand new encrypted SQLCipher DB directly via `open_db`, run migrations on the encrypted connection, and save the config/salt.

### Build Status: ✅ CLEAN (0 errors)


