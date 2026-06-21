# KharchaPani — Material 3 Expressive UI/UX Design Guideline

> **Document Version:** 1.0  
> **Design System:** Material 3 Expressive (M3E) — `@m3e/react` v2.5.x  
> **Package Reference:** [matraic/m3e](https://github.com/matraic/m3e)  
> **Platform:** Mobile-first (iOS/Android) + Desktop (Windows/macOS/Linux) via Tauri V2  
> **Last Updated:** 2026-05-16

---

## Table of Contents

1. [Design Philosophy & M3E Principles](#1-design-philosophy--m3e-principles)
2. [Seed Colour & Tonal System](#2-seed-colour--tonal-system)
3. [Full Colour Palette & Design Tokens](#3-full-colour-palette--design-tokens)
4. [Dark Mode & Light Mode Schemes](#4-dark-mode--light-mode-schemes)
5. [Semantic Colour Assignments](#5-semantic-colour-assignments)
6. [Typography System](#6-typography-system)
7. [Shape System](#7-shape-system)
8. [Motion & Animation System](#8-motion--animation-system)
9. [Spacing, Density & Layout Grid](#9-spacing-density--layout-grid)
10. [Elevation & Surface System](#10-elevation--surface-system)
11. [Iconography](#11-iconography)
12. [Component Specifications (M3E)](#12-component-specifications-m3e)
13. [Screen-by-Screen Design Spec](#13-screen-by-screen-design-spec)
14. [Responsive Breakpoints & Navigation Patterns](#14-responsive-breakpoints--navigation-patterns)
15. [Data Visualisation Design](#15-data-visualisation-design)
16. [Accessibility & Inclusive Design](#16-accessibility--inclusive-design)
17. [CSS Custom Property Reference](#17-css-custom-property-reference)
18. [Component Usage & `@m3e/react` Integration](#18-component-usage--m3ereact-integration)

---

## 1. Design Philosophy & M3E Principles

### 1.1 What Is Material 3 Expressive?

Material 3 Expressive (M3E) is Google's most-researched design system evolution, unveiled at Google I/O 2025. Built on top of Material You (M3), it introduces **emotion-driven UX** backed by 46 research studies across 18,000+ participants. The core finding: expressive interfaces are not just more beautiful — they are measurably **faster to navigate**, **easier to scan**, and more likely to surface the primary action to users.

M3E moves away from the ultra-flat, whitespace-heavy aesthetic of the previous decade and replaces it with:

- **Containment** — rounded containers that group related elements, creating instant visual structure without labels.
- **Strong colour contrast** — colour is used for semantic signalling, not mere decoration.
- **Size variation** — important controls are larger; secondary controls are smaller. Size communicates priority.
- **Physics-based motion** — interactions feel alive with spring dynamics and velocity-aware transitions.
- **Expressive typography** — variable font weight and size variation to create editorial hierarchy.

### 1.2 KharchaPani Design Principles (Derived from M3E)

KharchaPani is a **privacy-first, offline personal finance tool**. Its UI must balance expressiveness with the gravity and clarity that financial data demands. The following principles govern every design decision:

| Principle | Description | M3E Tactic Applied |
|---|---|---|
| **Trust Through Clarity** | Financial data must never feel ambiguous. Primary numbers must jump off the screen. | Size contrast (Display-Large for amounts), strong tonal containment |
| **Calm Assertiveness** | The app knows a lot. It should feel confident and organised, not loud or aggressive. | Deep tonal palette, controlled use of accent colour |
| **Density Without Clutter** | Transaction lists are long. Each row must be scannable in under 200ms. | M3E list containment, consistent row height, token-driven spacing |
| **Delight at Rest** | Animations should reward interaction, not distract from data. | Spring transitions on FAB, shape morphing on state change |
| **Privacy-First Aesthetic** | The lock screen is the first impression. It should feel like a vault, not a wall. | Minimal lock screen, strong biometric affordance, dark-default theme |
| **Inclusive Finance** | Financial stress is real. The app must be comfortable to use for all ages. | WCAG AA contrast, large tap targets (48dp minimum), sentence-case labels |

### 1.3 Expressive Design Tactics Used

The following M3E tactics are deliberately applied across KharchaPani:

- **Common region containment** — transaction rows, summary cards, filter chips all live inside distinct rounded containers. Users never lose their place in whitespace.
- **Button prominence hierarchy** — Primary actions (Import, Unlock) use filled buttons with strong primary colour; secondary actions use outlined or tonal buttons.
- **Colour for function, not flair** — the green/red income/expense dichotomy is a core semantic signal maintained throughout. Accent colour is reserved for navigation and CTAs.
- **Expressive header motion** — the App Bar collapses with a spring easing as the user scrolls, rather than a hard snap.
- **Skeleton loading** — uses `@m3e/web/skeleton` to maintain layout rhythm before data arrives, preventing CLS (Cumulative Layout Shift).

---

## 2. Seed Colour & Tonal System

### 2.1 Seed Colour Selection

KharchaPani uses **Indigo Violet (#5B4CDB)** as its seed colour. This choice is deliberate:

- Indigo is associated with trustworthiness, depth, and quiet confidence — qualities users expect from a financial tool.
- It is distinct from the red/green semantic palette used for debit/credit, so there is no risk of confusion.
- In the Indian context, indigo has cultural resonance (neel) while feeling unmistakably modern on screen.

**Seed colour:** `#5B4CDB` (Indigo Violet)

### 2.2 How M3 Tonal Palettes Are Generated

Material 3 uses the HCT (Hue–Chroma–Tone) colour space to algorithmically generate a 13-step tonal palette from the seed. Each step is labelled by its lightness tone from **0 (black)** to **100 (white)**. The system guarantees accessible contrast pairs by construction — you never need to hand-check contrast within spec-aligned colour roles.

M3E extends the original 5-colour scheme (primary, secondary, tertiary, error, neutral) with richer tertiary and neutral variant palettes.

### 2.3 KharchaPani Tonal Palettes

Five base palettes are generated. Each shows the key tone values used in the design.

#### Primary Palette (Indigo Violet — Seed: `#5B4CDB`)

| Tone | Hex | Usage Role |
|------|-----|------------|
| 0 | `#000000` | — |
| 10 | `#1A0A6E` | On-Primary (dark surfaces) |
| 20 | `#2D1CA0` | Primary Container (dark mode) |
| 30 | `#3E2BBF` | — |
| 40 | `#5B4CDB` | **Primary** (light mode) |
| 50 | `#7468E8` | — |
| 60 | `#8E85F3` | Primary (dark mode) |
| 70 | `#A9A2FA` | — |
| 80 | `#BEB8FF` | Primary Container (light mode) |
| 90 | `#D9D5FF` | — |
| 95 | `#EBE9FF` | — |
| 99 | `#FEFBFF` | — |
| 100 | `#FFFFFF` | On-Primary Container (dark mode) |

#### Secondary Palette (Teal — `#1AA3A0`)

| Tone | Hex | Usage Role |
|------|-----|------------|
| 40 | `#1AA3A0` | **Secondary** (light mode) |
| 60 | `#4DC8C4` | Secondary (dark mode) |
| 80 | `#9EE6E4` | Secondary Container (light mode) |
| 20 | `#003736` | Secondary Container (dark mode) |

#### Tertiary Palette (Amber — `#C87B00`)

| Tone | Hex | Usage Role |
|------|-----|------------|
| 40 | `#C87B00` | **Tertiary** — recurring, warnings (light) |
| 60 | `#F5A030` | Tertiary (dark mode) |
| 80 | `#FFD9A2` | Tertiary Container (light mode) |
| 20 | `#3E2200` | Tertiary Container (dark mode) |

#### Error Palette (Rose Red — `#C62828`)

| Tone | Hex | Usage Role |
|------|-----|------------|
| 40 | `#C62828` | **Error** — parse failures, invalid input (light) |
| 60 | `#EF6565` | Error (dark mode) |
| 80 | `#FFB3B3` | Error Container (light mode) |
| 20 | `#690005` | Error Container (dark mode) |

#### Neutral / Neutral Variant Palettes

Neutral palettes carry backgrounds, surfaces, outlines, and text. They are derived from the seed's hue at near-zero chroma.

| Tone | Neutral Hex | Neutral Variant Hex | Usage |
|------|-------------|---------------------|-------|
| 4 | `#0D0B15` | `#0F0C1A` | Background (dark) |
| 6 | `#111018` | `#13101F` | Surface (dark) |
| 10 | `#1A1825` | `#1D1B2E` | Surface Container (dark) |
| 17 | `#282640` | `#2B2943` | Surface Container High (dark) |
| 22 | `#312F4D` | `#343254` | Surface Container Highest (dark) |
| 87 | `#DAD8E6` | `#DBD8EB` | Surface Container High (light) |
| 92 | `#E8E6F4` | `#E9E6F6` | Surface Container (light) |
| 94 | `#EEECfA` | `#EEECFB` | Surface (light) |
| 96 | `#F3F1FC` | `#F3F1FD` | Background (light) |
| 99 | `#FDFBFF` | `#FDFBFF` | — |

---

## 3. Full Colour Palette & Design Tokens

### 3.1 Token Architecture

All colours are expressed as CSS Custom Properties following the M3 standard prefix `--md-sys-color-*`. These are consumed directly by `@m3e/react` components. Additional KharchaPani semantic tokens (`--kp-*`) layer on top for domain-specific meaning.

### 3.2 Core M3 Colour Role Definitions

| Role | Light Mode | Dark Mode | Purpose |
|---|---|---|---|
| `primary` | `#5B4CDB` | `#8E85F3` | Primary actions, nav indicators, key interactive states |
| `on-primary` | `#FFFFFF` | `#1A0A6E` | Text/icons on top of primary |
| `primary-container` | `#BEB8FF` | `#2D1CA0` | Filled tonal containers (chips, selected tabs) |
| `on-primary-container` | `#130049` | `#D9D5FF` | Content within primary-container |
| `secondary` | `#1AA3A0` | `#4DC8C4` | Supporting highlights, tags, info badges |
| `on-secondary` | `#FFFFFF` | `#003736` | Content on secondary |
| `secondary-container` | `#9EE6E4` | `#003736` | Teal tag backgrounds, recurring badges |
| `on-secondary-container` | `#00201F` | `#9EE6E4` | Content on secondary-container |
| `tertiary` | `#C87B00` | `#F5A030` | Warning states, recurring-payment badges, pending sync |
| `on-tertiary` | `#FFFFFF` | `#3E2200` | Content on tertiary |
| `tertiary-container` | `#FFD9A2` | `#3E2200` | Amber badge backgrounds |
| `on-tertiary-container` | `#291800` | `#FFD9A2` | Content on tertiary-container |
| `error` | `#C62828` | `#EF6565` | Parse errors, auth failure |
| `on-error` | `#FFFFFF` | `#690005` | Content on error |
| `error-container` | `#FFB3B3` | `#690005` | Error banner backgrounds |
| `on-error-container` | `#410001` | `#FFB3B3` | Content on error-container |
| `background` | `#F3F1FC` | `#0D0B15` | Page background |
| `on-background` | `#1A1825` | `#E4E1F5` | Body text on background |
| `surface` | `#EEECfA` | `#111018` | Default card/sheet surface |
| `on-surface` | `#1A1825` | `#E4E1F5` | Content on surface |
| `surface-variant` | `#E4E0F3` | `#46435A` | Alternate surface (outlined fields, chips) |
| `on-surface-variant` | `#46435A` | `#C8C4DC` | Subdued content on surface-variant |
| `outline` | `#777489` | `#918FAA` | Input borders, dividers |
| `outline-variant` | `#C8C4DC` | `#46435A` | Subtle dividers, inactive separators |
| `scrim` | `#000000` | `#000000` | Modal backdrop at 32% opacity |
| `inverse-surface` | `#2F2D40` | `#E4E1F5` | Snackbar, tooltip surfaces |
| `inverse-on-surface` | `#F3F1FC` | `#2F2D40` | Content on inverse-surface |
| `inverse-primary` | `#BEB8FF` | `#5B4CDB` | Highlighted text on inverse surfaces |

### 3.3 Surface Tonal Elevation Tokens

M3E surfaces gain tint (primary colour at low opacity) as they are elevated. This replaces drop-shadow-only elevation. Surface containers are named by their containment depth.

| Token | Light | Dark | Elevation dp |
|---|---|---|---|
| `surface-dim` | `#DAD8E6` | `#111018` | — (dimmed background) |
| `surface-bright` | `#EEECfA` | `#282640` | — (brightened variant) |
| `surface-container-lowest` | `#FFFFFF` | `#0D0B15` | 0 dp |
| `surface-container-low` | `#E8E6F4` | `#1A1825` | 1 dp |
| `surface-container` | `#E2E0F2` | `#1D1B2E` | 3 dp |
| `surface-container-high` | `#DAD8E6` | `#282640` | 6 dp |
| `surface-container-highest` | `#D4D2E0` | `#312F4D` | 12 dp |

---

## 4. Dark Mode & Light Mode Schemes

### 4.1 Default Theme: Dark

KharchaPani defaults to **dark mode** (confirmed by the original spec's `--theme: dark` default). The rationale:

- Financial data is often reviewed in low-light environments (evening, commute, night).
- Dark backgrounds make coloured amounts (green credits, red debits) pop with maximum contrast.
- The deep indigo-toned dark palette creates a **vault-like quality** consistent with the app's privacy-first identity.

### 4.2 Light Mode

Full light-mode support is required per the spec. Light mode uses the same tonal palette but resolves roles to the higher-tone values. No extra design effort is needed; the M3 token system handles the swap automatically.

### 4.3 `<m3e-theme>` Component Usage

```tsx
import { Theme } from '@m3e/react';

// Dark (default)
<Theme
  sourceColor="#5B4CDB"
  colorScheme="dark"
  motion="expressive"       // enables spring physics globally
  density="0"               // default density (−1 = compact, +1 = comfortable)
>
  <App />
</Theme>

// Light
<Theme
  sourceColor="#5B4CDB"
  colorScheme="light"
  motion="expressive"
>
  <App />
</Theme>
```

Setting `motion="expressive"` enables spring-based motion globally for all `@m3e/react` components. The `prefers-reduced-motion` media query is respected automatically — no extra handling needed.

---

## 5. Semantic Colour Assignments

Beyond the M3 system roles, KharchaPani uses a second layer of semantic tokens specific to financial data. These are defined as CSS custom properties in `src/styles/tokens.css` and never override M3 system tokens directly.

### 5.1 Transaction Type Colours

These two colours are the most critical semantic signals in the entire app. They must be consistent, WCAG-AA compliant on all surfaces, and instantly recognisable.

| Token | Value (Dark) | Value (Light) | Usage |
|---|---|---|---|
| `--kp-credit` | `#4ADE80` (Green 400) | `#15803D` (Green 700) | Credit amounts, income arrows, income bars |
| `--kp-credit-container` | `#14532D` | `#DCFCE7` | Credit row background tint, badge fill |
| `--kp-on-credit` | `#DCFCE7` | `#14532D` | Text on credit-container |
| `--kp-debit` | `#F87171` (Red 400) | `#B91C1C` (Red 700) | Debit amounts, expense arrows, expense bars |
| `--kp-debit-container` | `#450A0A` | `#FEE2E2` | Debit row background tint, badge fill |
| `--kp-on-debit` | `#FEE2E2` | `#450A0A` | Text on debit-container |

### 5.2 Merchant Category Colours

These colours are used in charts (donut segments, bar fills) and category badge chips. They are drawn from across the tonal palette to maximise differentiation while remaining harmonious.

| Category | Hex | Source |
|---|---|---|
| Food & Dining | `#FB923C` | Orange 400 |
| Transport | `#38BDF8` | Sky 400 |
| Telecom | `#A78BFA` | Violet 400 |
| Salary / Income | `#4ADE80` | Green 400 (= `--kp-credit`) |
| Investment | `#818CF8` | Indigo 400 |
| Utilities | `#94A3B8` | Slate 400 |
| Entertainment | `#F472B6` | Pink 400 |
| Healthcare | `#34D399` | Emerald 400 |
| Shopping | `#FACC15` | Yellow 400 |
| ATM / Cash | `#CBD5E1` | Slate 300 |
| Interest | `#2DD4BF` | Teal 400 |
| Refund | `#67E8F9` | Cyan 300 |
| Other / Untagged | `#64748B` | Slate 500 |

> **Rule:** Category colours are **never** used as primary actions, status indicators, or brand elements. Their sole purpose is chart/badge differentiation.

### 5.3 EOM Forecast Colour

| Token | Dark | Light | Usage |
|---|---|---|---|
| `--kp-forecast` | `#A78BFA` (Violet 400) | `#7C3AED` (Violet 600) | Dashed forecast line on balance trend chart |
| `--kp-forecast-muted` | `rgba(167, 139, 250, 0.25)` | `rgba(124, 58, 237, 0.15)` | Forecast confidence band fill |

### 5.4 Recurring Payment Badge

| Token | Value | Usage |
|---|---|---|
| `--kp-recurring` | `--md-sys-color-tertiary` | Badge colour for `🔄` recurring indicator |
| `--kp-recurring-container` | `--md-sys-color-tertiary-container` | Badge background |

---

## 6. Typography System

### 6.1 Typeface Selection

M3E introduces a 30-style type scale with both **standard** and **emphasized** variants (15 each). KharchaPani uses this system with two typefaces:

| Role | Typeface | Notes |
|---|---|---|
| **Display / Headline / Title** | **Google Sans Display** (variable) | Expressive, rounded, immediately legible for financial figures |
| **Body / Label** | **Google Sans Text** (variable) | Optimised for small sizes and dense lists |
| **Monospace (amounts, ref numbers)** | **Roboto Mono** | Ensures column alignment in transaction lists |

**Fallback stack:**
```css
--md-ref-typeface-brand: 'Google Sans Display', 'DM Sans', system-ui, sans-serif;
--md-ref-typeface-plain: 'Google Sans Text', 'DM Sans', -apple-system, sans-serif;
--md-ref-typeface-mono: 'Roboto Mono', 'JetBrains Mono', monospace;
```

> **Why Google Sans over Inter?** The original spec uses Inter. Google Sans is the native M3E typeface and ships with tighter letter-spacing tuning for the M3 system. Its rounded forms match M3E's rounded shape language. Both fonts are hosted via Google Fonts CDN (no self-hosting required).

### 6.2 Type Scale — Full 30-Style Reference

M3E's type scale uses `--md-sys-typescale-*` tokens. Below is the full reference as applied to KharchaPani contexts.

#### Display (Emphasized for Financial Headlines)

| Style | Token Prefix | Font Size | Weight | Line Height | Tracking | KharchaPani Usage |
|---|---|---|---|---|---|---|
| Display Large | `display-large` | 57sp | 400 | 64sp | −0.25px | Not used (too large for mobile) |
| Display Medium | `display-medium` | 45sp | 400 | 52sp | 0 | Transaction amount in detail view |
| Display Small | `display-small` | 36sp | 400 | 44sp | 0 | Total income / expense on dashboard cards |
| *Emphasized Display Large* | `emphasized-display-large` | 57sp | **700** | 64sp | −0.25px | — |
| *Emphasized Display Medium* | `emphasized-display-medium` | 45sp | **700** | 52sp | 0 | EOM balance headline on forecast screen |
| *Emphasized Display Small* | `emphasized-display-small` | 36sp | **700** | 44sp | 0 | Lock screen balance (if shown) |

#### Headline

| Style | Font Size | Weight | Line Height | KharchaPani Usage |
|---|---|---|---|---|
| Headline Large | 32sp | 400 | 40sp | Screen titles (Dashboard, Transactions) |
| Headline Medium | 28sp | 400 | 36sp | Section headers within scrollable pages |
| Headline Small | 24sp | 400 | 32sp | Card titles (Income This Month, Top Spending) |
| *Emphasized Headline Large* | 32sp | **700** | 40sp | Dashboard period label (e.g., "September 2025") |
| *Emphasized Headline Medium* | 28sp | **700** | 36sp | Lock screen app name "KharchaPani" |
| *Emphasized Headline Small* | 24sp | **700** | 32sp | Import success heading |

#### Title

| Style | Font Size | Weight | Line Height | KharchaPani Usage |
|---|---|---|---|---|
| Title Large | 22sp | 500 | 28sp | App Bar titles, section page names |
| Title Medium | 16sp | 500 | 24sp | Transaction counterparty name in list row |
| Title Small | 14sp | 500 | 20sp | Tag chip labels, chart legend items |
| *Emphasized Title Large* | 22sp | **700** | 28sp | — |
| *Emphasized Title Medium* | 16sp | **700** | 24sp | Selected/active tab label |
| *Emphasized Title Small* | 14sp | **700** | 20sp | Filter section headers |

#### Body

| Style | Font Size | Weight | Line Height | KharchaPani Usage |
|---|---|---|---|---|
| Body Large | 16sp | 400 | 24sp | Transaction raw description (expanded row) |
| Body Medium | 14sp | 400 | 20sp | Secondary row info (date, ref number) |
| Body Small | 12sp | 400 | 16sp | Hint text, UPI handle in transaction detail |
| *Emphasized Body Large* | 16sp | **600** | 24sp | Current balance label on dashboard |
| *Emphasized Body Medium* | 14sp | **600** | 20sp | Transaction amount in collapsed list row |
| *Emphasized Body Small* | 12sp | **600** | 16sp | Tag transaction count badge |

#### Label

| Style | Font Size | Weight | Line Height | KharchaPani Usage |
|---|---|---|---|---|
| Label Large | 14sp | 500 | 20sp | Button text, navigation item labels |
| Label Medium | 12sp | 500 | 16sp | Input field labels, filter dropdown labels |
| Label Small | 11sp | 500 | 16sp | Badge text (count numbers), overline metadata |
| *Emphasized Label Large* | 14sp | **700** | 20sp | Primary CTA button text (Import, Unlock) |
| *Emphasized Label Medium* | 12sp | **700** | 16sp | Active navigation bar item label |
| *Emphasized Label Small* | 11sp | **700** | 16sp | Error message prefix |

### 6.3 Amount Display Convention

All monetary amounts use the **monospace typeface** to maintain column alignment in lists. The INR rupee symbol `₹` uses the brand typeface at matching size.

```
₹  1,23,456.78  →  font: Roboto Mono, font-variant-numeric: tabular-nums
₹       25.00   →  right-aligned in transaction rows
₹  33,500.00    →  Display Small, --kp-credit on income cards
₹  28,200.00    →  Display Small, --kp-debit on expense cards
```

**Lakhs formatting:** Indian numbering convention (1,00,000 = one lakh) is mandatory. Use `Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' })`.

---

## 7. Shape System

### 7.1 M3E Shape Levels

M3E defines five shape families with increasing corner radii. KharchaPani applies these as follows:

| M3E Level | Corner Radius | Token | KharchaPani Application |
|---|---|---|---|
| **None** | 0dp | `shape-none` | Dividers, progress bar fills |
| **Extra Small** | 4dp | `shape-extra-small` | Tag chips (small variant), input field corners |
| **Small** | 8dp | `shape-small` | Snackbar, compact transaction badge |
| **Medium** | 12dp | `shape-medium` | Standard buttons, search bar, dropdown menus |
| **Large** | 16dp | `shape-large` | Transaction list cards, filter panels, bottom sheets (resting) |
| **Extra Large** | 28dp | `shape-extra-large` | Summary cards (Income/Expense), FAB, Dashboard period selector |
| **Full** | 9999dp | `shape-full` | Pill-shaped chips, avatar circles, biometric button, navigation bar items |

### 7.2 Shape Morphing

M3E introduces **shape morphing** — a component can animate its corner radius during state transitions. In KharchaPani this is applied in:

- **FAB → Import Progress** — the FAB morphs from circular (shape-full) to a wide pill (shape-extra-large) as import progress starts, revealing a progress indicator.
- **Transaction row → Expanded** — a tapped row expands; its container corner radius smoothly reduces from 16dp (large) to 12dp (medium) as it fills more vertical space.
- **Filter chips: unselected → selected** — corner radius is maintained but fill changes from surface-variant to primary-container via a spring.

### 7.3 Applied Shape Reference

```
Lock Screen Biometric Button   → shape-full       (64dp diameter, filled primary)
Dashboard Summary Cards        → shape-extra-large (28dp corners)
Balance Trend Chart Container  → shape-large       (16dp corners)
Transaction List Row Container → shape-large       (16dp corners)
Filter Bar Container           → shape-extra-large (28dp corners, pill-like)
Category Chips (unselected)    → shape-full        (pill)
Tag Chips                      → shape-full        (pill, with colour dot)
FAB (default)                  → shape-full        (56dp circle)
FAB (expanded / import)        → shape-extra-large (morphed pill)
Buttons (primary/tonal/text)   → shape-full        (pill-shaped — M3E default)
Dialog                         → shape-extra-large (28dp corners)
Bottom Sheet                   → shape-extra-large top corners, 0 bottom
Navigation Bar Items           → shape-full        (active indicator)
Search Bar                     → shape-full        (48dp height, pill)
Input Fields (outlined)        → shape-extra-small (4dp corners — per M3E text field spec)
Input Fields (filled)          → shape-extra-small top, 0 bottom
Snackbar                       → shape-extra-large (single action) / shape-large (multi-line)
```

---

## 8. Motion & Animation System

### 8.1 M3E Motion Philosophy

M3E replaces static CSS easing curves with a **physics-based spring motion system**. Springs are defined by their stiffness and damping rather than a fixed duration. This makes UI feel **responsive to user velocity** — a fast swipe produces a faster response than a slow drag.

KharchaPani uses `motion="expressive"` globally, activating spring physics on all `@m3e/react` components. The motion system respects `prefers-reduced-motion` automatically.

### 8.2 Motion Token Reference

All motion tokens use the `--md-sys-motion-*` prefix.

#### Easing Curves (Standard Motion)

| Token | Bezier / Description | Usage |
|---|---|---|
| `--md-sys-motion-easing-standard` | `cubic-bezier(0.2, 0, 0, 1)` | Default transitions (page changes, drawer open) |
| `--md-sys-motion-easing-standard-decelerate` | `cubic-bezier(0, 0, 0, 1)` | Elements entering the screen |
| `--md-sys-motion-easing-standard-accelerate` | `cubic-bezier(0.3, 0, 1, 1)` | Elements leaving the screen |
| `--md-sys-motion-easing-emphasized` | `cubic-bezier(0.2, 0, 0, 1)` | Key transitions (FAB expansion, chart load) |
| `--md-sys-motion-easing-emphasized-decelerate` | `cubic-bezier(0.05, 0.7, 0.1, 1)` | Incoming expressive transitions |
| `--md-sys-motion-easing-emphasized-accelerate` | `cubic-bezier(0.3, 0, 0.8, 0.15)` | Outgoing expressive transitions |

#### Duration Tokens

| Token | Duration | Usage |
|---|---|---|
| `--md-sys-motion-duration-short1` | 50ms | Micro-interactions (ripple start) |
| `--md-sys-motion-duration-short2` | 100ms | Check/radio state change |
| `--md-sys-motion-duration-short3` | 150ms | Hover state, chip selection |
| `--md-sys-motion-duration-short4` | 200ms | Bottom sheet closing, tooltip dismiss |
| `--md-sys-motion-duration-medium1` | 250ms | Dialog appear, card expand start |
| `--md-sys-motion-duration-medium2` | 300ms | Filter drawer open/close |
| `--md-sys-motion-duration-medium3` | 350ms | Page transition |
| `--md-sys-motion-duration-medium4` | 400ms | Snackbar enter |
| `--md-sys-motion-duration-long1` | 450ms | FAB morph, chart transition |
| `--md-sys-motion-duration-long2` | 500ms | App Bar collapse on scroll |
| `--md-sys-motion-duration-long3` | 550ms | Import progress animation |
| `--md-sys-motion-duration-long4` | 600ms | Full-page loading state → content |
| `--md-sys-motion-duration-extra-long1` | 700ms | Skeleton → content reveal |

### 8.3 Spring Parameters (Expressive Motion)

Components using spring physics in KharchaPani:

| Component | Spring Stiffness | Damping | Applied To |
|---|---|---|---|
| FAB (default → morphed) | 700 | 0.9 | Width and border-radius change |
| Bottom Sheet (open) | 500 | 0.85 | translateY and border-radius |
| Segmented button selection | 800 | 1.0 | Active indicator position |
| App Bar collapse | 400 | 0.9 | Height reduction |
| Transaction row expand | 600 | 0.85 | max-height, border-radius |
| Chart series appear | 300 | 0.8 | opacity, scaleY |
| Balance number counter | 400 | 1.0 | Animated number roll-up on load |

### 8.4 Specific Interaction Animations

#### Balance Number Roll-Up (Dashboard)
When the dashboard loads, the income and expense figures animate from `0` to their actual value using a spring-eased numeric counter. Duration: 600ms. This creates a moment of anticipation that makes the data feel earned.

#### Import Progress FAB Morph
1. User taps Import → FAB morphs from `56dp circle` → `220dp × 48dp pill` (spring, 450ms)
2. Linear progress indicator appears inside the pill
3. On completion → FAB springs back to circle, then transitions to a success variant (green fill, check icon) for 2s before resetting.

#### Chart Series Appear
Donut chart segments draw sequentially (not simultaneously) with a 40ms stagger between each segment. Each uses `emphasized-decelerate` easing at 500ms. This guides the eye around the chart in descending value order.

#### Transaction Row Ripple
Press → M3 state layer ripple in primary colour at 12% opacity. Duration: 200ms. Followed by row expansion if the tap completes.

---

## 9. Spacing, Density & Layout Grid

### 9.1 Spacing Scale

KharchaPani uses a 4dp base unit consistent with M3's specification. All spacing values are multiples of 4.

```
--space-1:   4dp   →  chip internal padding (vertical)
--space-2:   8dp   →  icon-to-label gap, badge padding
--space-3:  12dp   →  card internal padding (compact)
--space-4:  16dp   →  default card padding, list row vertical padding
--space-5:  20dp   →  section content margin
--space-6:  24dp   →  card-to-card gap, section gap
--space-7:  28dp   →  —
--space-8:  32dp   →  screen edge padding (desktop)
--space-10: 40dp   →  large section spacing
--space-12: 48dp   →  minimum touch target height
--space-14: 56dp   →  FAB size, App Bar height
--space-16: 64dp   →  expanded section gap on tablet/desktop
```

### 9.2 Component Density

M3E supports density levels `−1` (compact), `0` (default), `+1` (comfortable). KharchaPani uses:

| Context | Density | Rationale |
|---|---|---|
| Mobile (all screens) | `0` | Default density preserves touch-target size |
| Desktop Transaction List | `−1` | Compact density shows more rows without scrolling on large screens |
| Desktop Settings | `0` | Low-density form fields are easier to read |
| Mobile Transaction List | `0` | Default — touch target compliance required |

### 9.3 Layout Grid

#### Mobile (< 600dp)

- **Columns:** 4
- **Gutter:** 16dp
- **Margin:** 16dp
- **Content width:** `calc(100vw − 32dp)`

#### Tablet (600dp – 1239dp)

- **Columns:** 8
- **Gutter:** 24dp
- **Margin:** 24dp
- **Navigation:** collapsed nav rail (icon only, 72dp wide)

#### Desktop (≥ 1240dp)

- **Columns:** 12
- **Gutter:** 24dp
- **Margin:** 24dp on body, sidebar = 240dp
- **Navigation:** expanded nav rail with labels (240dp)
- **Max content width:** 1400dp

### 9.4 Safe Areas (Mobile)

Use `env(safe-area-inset-*)` for all positioned elements on iOS and Android to respect the notch and home indicator. The bottom navigation bar must add `padding-bottom: max(env(safe-area-inset-bottom), 8dp)`.

---

## 10. Elevation & Surface System

M3E elevates surfaces with a **tonal tint** (primary colour at low opacity) layered over the surface. Drop shadows are used sparingly and only to communicate z-order, not decoration.

| Elevation Level | Tint Opacity | Shadow Blur | Usage |
|---|---|---|---|
| Level 0 | 0% | 0dp | Background, page body |
| Level 1 | 5% | 1dp | Transaction list cards, nav bar surface |
| Level 2 | 8% | 2dp | Chips (selected), input fields |
| Level 3 | 11% | 4dp | Filter drawer, side navigation |
| Level 4 | 12% | 6dp | FAB |
| Level 5 | 14% | 8dp | Dialog, modal bottom sheet |

---

## 11. Iconography

### 11.1 Icon System

KharchaPani uses **Material Symbols** (variable font from Google Fonts — Outlined weight, Grade 0, Optical Size 24dp as default, Fill 0 for inactive, Fill 1 for active/selected states).

```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200" />
```

Variable font axes allow smooth fill transitions on interaction (e.g., nav bar item becomes filled when active), which is a signature M3E motion pattern.

### 11.2 Icon Size Scale

| Context | Size | Font Variation |
|---|---|---|
| Navigation bar (active) | 24dp | Fill=1, wght=500, opsz=24 |
| Navigation bar (inactive) | 24dp | Fill=0, wght=400, opsz=24 |
| List row leading icon | 24dp | Fill=0, wght=400, opsz=24 |
| Button leading icon | 18dp | Fill=0, wght=400, opsz=20 |
| Tag chip icon | 18dp | Fill=1, wght=500, opsz=20 |
| App Bar action icons | 24dp | Fill=0, wght=400, opsz=24 |
| Transaction type arrow | 20dp | Fill=1 (credit=up, debit=down) |
| FAB icon | 24dp | Fill=1, wght=600, opsz=24 |
| Badge / recurring indicator | 16dp | Fill=1, wght=500, opsz=20 |

### 11.3 KharchaPani Icon Map

| Screen / Feature | Icon | Material Symbols Name |
|---|---|---|
| Dashboard | bar_chart | `bar_chart` |
| Transactions | receipt_long | `receipt_long` |
| Tag Manager | label | `label` |
| Insights | insights | `insights` |
| Settings | settings | `settings` |
| Lock / Security | lock | `lock` |
| Biometric | fingerprint | `fingerprint` |
| Import | upload_file | `upload_file` |
| Google Drive Sync | cloud_sync | `cloud_sync` |
| Credit / Income | arrow_upward | `arrow_upward` |
| Debit / Expense | arrow_downward | `arrow_downward` |
| Recurring | autorenew | `autorenew` |
| Forecast / EOM | trending_up | `trending_up` |
| Merchant Cluster | store | `storefront` |
| Event Tag | event | `event` |
| Tag (manual) | sell | `sell` |
| Filter | filter_list | `filter_list` |
| Search | search | `search` |
| More options | more_vert | `more_vert` |
| Delete | delete_outline | `delete` |
| Confirmed | check_circle | `check_circle` |
| Warning / Unconfirmed | warning_amber | `warning` |
| ATM / Cash | atm | `atm` |

---

## 12. Component Specifications (M3E)

All components are sourced from `@m3e/react` (v2.5.x). No custom component recreates functionality already in the library.

### 12.1 Buttons

| Variant | M3E Component | Usage in KharchaPani |
|---|---|---|
| Filled | `<m3e-button variant="filled">` | Primary CTAs: Unlock, Import Statement, Confirm Merchant |
| Filled Tonal | `<m3e-button variant="tonal">` | Secondary CTAs: Sync Now, Create Tag, Save Changes |
| Outlined | `<m3e-button variant="outlined">` | Tertiary actions: Cancel, View All |
| Text | `<m3e-button variant="text">` | Inline actions: Dismiss, Skip, Learn More |
| Elevated | `<m3e-button variant="elevated">` | Floating actions in modal overlays |

**All buttons use `shape-full` (pill-shaped) in M3E.** Do not override to rectangular corners.

**Icon buttons:** `<m3e-icon-button>` for App Bar actions, filter toggles, inline row actions (edit, delete). Never use icon-only buttons for primary CTAs without a label elsewhere.

### 12.2 Cards

KharchaPani uses two card types:

| Card Variant | M3E Component | Usage |
|---|---|---|
| Filled | `<m3e-card variant="filled">` | Dashboard summary cards (Income, Expense), balance card — uses `surface-container-high` fill |
| Outlined | `<m3e-card variant="outlined">` | Transaction list rows, merchant suggestion cards — uses `outline` border |
| Elevated | `<m3e-card variant="elevated">` | Chart container cards, floating overlays |

All cards use `shape-large` (16dp) corners. Dashboard summary cards use `shape-extra-large` (28dp) for a more expressive feel.

### 12.3 Navigation (Adaptive)

| Breakpoint | Component | Configuration |
|---|---|---|
| Mobile (< 600dp) | `<m3e-nav-bar>` | 4 items: Dashboard, Transactions, Tags, More |
| Tablet (600–1239dp) | `<m3e-nav-rail>` | Collapsed (icons only), 5 items with icons |
| Desktop (≥ 1240dp) | `<m3e-nav-rail expanded>` | Full labels, 5 items, persistent |

Navigation items:
1. **Dashboard** — `bar_chart` — `/`
2. **Transactions** — `receipt_long` — `/transactions`
3. **Insights** — `insights` — `/insights`
4. **Tags** — `label` — `/tags`
5. **Settings** — `settings` — `/settings` _(desktop nav rail only; appears under "More" on mobile)_

### 12.4 Chips

Four chip types are used:

| Type | `@m3e` Variant | Usage |
|---|---|---|
| Filter chip | `<m3e-chips type="filter">` | Transaction filter bar: tag filter, type filter |
| Assist chip | `<m3e-chips type="assist">` | Import history items, quick action shortcuts |
| Suggestion chip | `<m3e-chips type="suggestion">` | Merchant suggestion prompts |
| Input chip | `<m3e-input-chip-set>` | Transaction tag list (shows tags attached to a transaction, removable) |

All chips use `shape-full` (pill). Filter chips use `primary-container` fill when selected, `surface-variant` when unselected.

### 12.5 FAB (Floating Action Button)

The primary FAB is used on the **Transactions** screen for quick import.

```tsx
<m3e-fab icon="upload_file" label="Import" size="large" />
```

- Position: bottom-right, `24dp` from bottom edge (+ safe-area-inset), `16dp` from right edge.
- Default state: circular, `shape-full`, 56dp, `primary-container` surface.
- On tap: morphs to extended pill showing a progress bar (see Section 8.4).
- On dashboard (mobile): a smaller FAB (`size="small"`) in the top-right of the balance card links to Import.

A **FAB Menu** (`<m3e-fab-menu>`) is used in the Tag Manager screen, offering two sub-actions: "Create Tag" and "Create Event Tag".

### 12.6 App Bar

```tsx
<m3e-app-bar
  type="medium"          // collapses to small on scroll
  headline="Dashboard"
  scrollBehavior="compress"
/>
```

| Screen | App Bar Type | Actions |
|---|---|---|
| Dashboard | Medium (collapses to small) | sync icon, theme toggle |
| Transactions | Medium | filter icon, search icon |
| Transaction Detail | Small (back button) | more_vert |
| Insights | Medium | period selector in headline |
| Tag Manager | Medium | — |
| Settings | Small | — |
| Import | Small (back button) | — |
| Lock Screen | None | — |

App bar background uses `surface-container` (tonal elevation level 3).

### 12.7 Bottom Sheet

Used for: Transaction filter panel (on mobile), Transaction detail options, Sync conflict resolution dialog.

```tsx
<m3e-bottom-sheet modal={true}>
  {/* content */}
</m3e-bottom-sheet>
```

The bottom sheet always shows a drag handle (8dp × 2dp pill, `on-surface-variant` colour at 40% opacity). It morphs open with spring motion (stiffness 500, damping 0.85).

### 12.8 Search

The full-screen search is activated from the Transactions App Bar:

```tsx
<m3e-search placeholder="Search transactions..." open />
```

The search bar uses `shape-full` (48dp height). While typing, a live results list appears below using outlined cards. Empty state shows "No transactions match." with a centered `search_off` icon.

### 12.9 Dialog

Used for: confirm deletion, sync conflict resolution, first-time password setup.

```tsx
<m3e-dialog
  headline="Delete Tag?"
  supportingText="Transactions tagged with this tag will become untagged."
>
  <m3e-button slot="action" variant="text">Cancel</m3e-button>
  <m3e-button slot="action" variant="filled">Delete</m3e-button>
</m3e-dialog>
```

Dialogs use `shape-extra-large` (28dp), `surface-container-high` background, and overlay scrim at 32% opacity.

### 12.10 Snackbar / Toasts

```tsx
<m3e-snackbar
  message="3 transactions imported"
  action="View"
  onAction={handleViewImport}
/>
```

Snackbars appear at the bottom of the screen (above nav bar), use `inverse-surface` background and `inverse-on-surface` text. Duration: 4s with dismiss via swipe or action tap. They use spring-enter (`emphasized-decelerate`, 400ms) and fade-exit.

### 12.11 Progress Indicators

| Type | Component | Usage |
|---|---|---|
| Linear (determinate) | `<m3e-progress-indicator linear value={progress}>` | Import file progress |
| Linear (indeterminate) | `<m3e-progress-indicator linear>` | Clustering re-run, sync upload |
| Circular (indeterminate) | `<m3e-progress-indicator circular>` | Biometric auth waiting, Drive fetch |
| Wavy variant | `<m3e-progress-indicator linear variant="wavy">` | Import parsing step — visual delight |

The wavy progress indicator is a signature M3E element. Use it only on the import flow to signal that data is being actively processed.

### 12.12 Skeleton Loading

All data-driven screens must show `<m3e-skeleton>` placeholders before data resolves. This prevents layout shift and signals loading state.

```tsx
// Transaction list skeleton row
<m3e-skeleton variant="rectangular" height="72dp" style="border-radius: 16px; margin-bottom: 8px" />

// Dashboard card skeleton
<m3e-skeleton variant="rectangular" height="120dp" style="border-radius: 28px" />

// Chart skeleton
<m3e-skeleton variant="rectangular" height="200dp" style="border-radius: 16px" />
```

Skeleton animation uses a left-to-right shimmer with `--md-sys-color-surface-container-high` and `--md-sys-color-surface-container-highest` alternating.

### 12.13 Segmented Button

Used for transaction type toggle (DEBIT / CREDIT / ALL) in the filter bar:

```tsx
<m3e-segmented-button>
  <m3e-segmented-button-item value="all" selected>All</m3e-segmented-button-item>
  <m3e-segmented-button-item value="credit">Income</m3e-segmented-button-item>
  <m3e-segmented-button-item value="debit">Expense</m3e-segmented-button-item>
</m3e-segmented-button>
```

Also used for the Dashboard view mode selector (Category / Merchant / Tag / Counterparty).

### 12.14 List

Transaction rows use the M3E list with leading avatar/icon, three-line support:

```tsx
<m3e-list>
  <m3e-list-item
    headline="SUDIP TO"
    supportingText="12 Sep 2025 · UPI Transfer"
    trailingSupportingText="−₹25.00"
    overline="UPI/DR/525..."
  >
    <m3e-icon slot="leading" style="color: var(--kp-debit)">arrow_downward</m3e-icon>
    <div slot="trailing">
      <m3e-chips type="input">Food</m3e-chips>
    </div>
  </m3e-list-item>
</m3e-list>
```

The trailing supporting text (amount) uses `--kp-credit` or `--kp-debit` and Roboto Mono.

### 12.15 Split Pane (Desktop)

Desktop Insights screen uses `<m3e-split-pane>` to show the chart on the left and transaction detail on the right simultaneously:

```tsx
<m3e-split-pane minStart="320dp" minEnd="400dp">
  <div slot="start"><InsightsChartPanel /></div>
  <div slot="end"><TransactionDetailPanel /></div>
</m3e-split-pane>
```

### 12.16 Drawer Container (Desktop)

The desktop layout wraps the app shell in a `<m3e-drawer-container>` with the nav rail:

```tsx
<m3e-drawer-container type="permanent">
  <NavRail slot="drawer" />
  <main slot="content"><RouterOutlet /></main>
</m3e-drawer-container>
```

---

## 13. Screen-by-Screen Design Spec

### 13.1 Lock Screen

**Theme:** Dark, always (never reflects system theme — privacy intent).

**Layout:**
```
┌────────────────────────────────────┐
│                                    │
│          [App Logo — 80dp]         │  ← KharchaPani logotype
│       KharchaPani (Headline L)     │  ← Emphasized, on-background
│     "Your finances. Your device."  │  ← Body Medium, on-surface-variant
│                                    │
│  ┌──────────────────────────────┐  │
│  │ Password                     │  │  ← Outlined text field, shape-extra-small
│  └──────────────────────────────┘  │
│                                    │
│  [    Unlock     ]  [  🟣 Face  ]  │  ← Filled button + icon button (biometric)
│                                    │
│  Forgot password? Data cannot      │  ← Body Small, outline colour, centered
│  be recovered without it.          │
└────────────────────────────────────┘
```

**Specifications:**
- Background: `background` token (dark = `#0D0B15`)
- Logo: SVG, uses `primary` colour for the mark
- Password field: `variant="outlined"`, `type="password"`, `label="Password"` — M3E outlined text field
- Unlock button: `variant="filled"`, full-width, 48dp height, `shape-full`
- Biometric icon button: circular, 64dp, `variant="tonal"`, `primary-container`, shows `fingerprint` icon
- Error state (wrong password): error-container banner with `error` text, using `<m3e-snackbar>` with `duration="long"`
- Auth animation: on biometric tap → circular progress indicator inside biometric button → success or shake on failure

---

### 13.2 Dashboard Screen

**Layout (mobile):**
```
┌─ Medium App Bar (collapses) ──────────────────────┐
│  KharchaPani             [sync_icon] [theme_icon]  │
├───────────────────────────────────────────────────┤
│  ← September 2025 →    (period selector, pill)    │
├───────────────────────────────────────────────────┤
│  ┌──────────────────┐  ┌──────────────────────┐   │
│  │ ↑ Income          │  │ ↓ Expense            │   │  ← Extra-Large cards
│  │ ₹33,500           │  │ ₹28,200              │   │
│  │ +12% vs last mo   │  │ –5% vs last mo       │   │
│  └──────────────────┘  └──────────────────────┘   │
│  ┌────────────────────────────────────────────┐    │
│  │  Balance  ₹10,351.00           EOM ₹8,200  │    │  ← Elevated card
│  └────────────────────────────────────────────┘    │
├───────────────────────────────────────────────────┤
│  Balance Trend  (elevated chart card, 16dp)        │
│  [Line chart with dashed forecast extension]       │
├───────────────────────────────────────────────────┤
│  Spending Breakdown                                │
│  [Category | Merchant | Tag | Counterparty]        │  ← Segmented button
│  [Donut chart 180dp]                              │
│  ● Food        ₹4,200   40%                       │
│  ● Transport   ₹3,600   34%                       │
│  ● Telecom     ₹  378    4%                       │
├───────────────────────────────────────────────────┤
│  Income Sources                                    │
│  [Stacked bar / horizontal bar chart]              │
│  ● Salary      ₹22,500                            │
│  ● Other       ₹11,000                            │
└───────────────────────────────────────────────────┘
```

**Design Details:**
- **Income card:** `surface-container-high` base, `--kp-credit` amount text (Display Small), `↑` arrow icon, secondary text shows percentage change vs. prior period (green if positive, `outline` if neutral, `--kp-debit` if negative).
- **Expense card:** same structure with `--kp-debit` amount text.
- **Balance card:** full-width, elevated, `surface-container-highest`. Balance in Emphasized Body Large, `on-surface`. EOM forecast shown inline with `--kp-forecast` colour and `trending_up` icon.
- **Period selector:** custom pill chip group using `<m3e-segmented-button>` with `◀ Month ▶` chevrons. On tap → haptic feedback (Tauri mobile API) + spring slide transition to next/prev month data.
- **Donut chart:** D3.js custom component. Segments animate in sequentially with 40ms stagger. Centre shows net balance with Emphasized Body Large. Touch a segment → highlight + tooltip.
- **Chart container:** `surface-container-low` background, `shape-large` corners, `elevation-1` tint.

---

### 13.3 Transactions Screen

**Layout (mobile):**
```
┌─ Medium App Bar ──────────────────────────────────┐
│  Transactions               [search] [filter_list] │
├───────────────────────────────────────────────────┤
│  [Filter bar — horizontal scroll] ←→              │
│  [All] [Income] [Expense] [🏷 Food] [📅 Sep]      │  ← Chips (filter type)
├───────────────────────────────────────────────────┤
│  ┌──────────────────────────────────────────────┐ │
│  │ ↑  SRINWANT                        +₹3,000  │ │  ← Credit row
│  │    12 Sep · UPI Credit             [Salary] │ │
│  └──────────────────────────────────────────────┘ │
│  ┌──────────────────────────────────────────────┐ │
│  │ ↓  SUDIP TO                          –₹25   │ │  ← Debit row
│  │    12 Sep · UPI Debit          [Food][Trip] │ │
│  └──────────────────────────────────────────────┘ │
│  … (infinite scroll)                              │
└──────────────────── FAB ──────────────────────────┘
                     [↑ Import]
```

**Design Details:**
- Each row is an `<m3e-card variant="outlined">` inside a padded `<m3e-list>`. The outlined variant is used (not filled) for rows to avoid visual density fatigue.
- **Credit rows:** leading arrow icon in `--kp-credit`, amount in `--kp-credit`, Roboto Mono. Trailing tag chips in teal `secondary-container`.
- **Debit rows:** leading arrow icon in `--kp-debit`, amount in `--kp-debit`, Roboto Mono. Amount has `−` prefix.
- **Row height:** 72dp default. Expands to 96–120dp when tags are present.
- **Multi-select mode:** activated by long-press. A `<m3e-toolbar>` slides up from the bottom of the screen (spring, 300ms) showing "X selected" + bulk tag action + cancel. Selected rows show a filled checkbox via M3 state layer at 16% primary opacity.
- **Filter bar:** `<m3e-slide-group>` wrapping filter chips, enabling horizontal scroll. Filter chips morph to `primary-container` on selection.
- **Empty state:** `<m3e-card variant="filled">` centred, `upload_file` icon at 64dp, "Import your first statement" in Headline Small, "Add a PDF or CSV bank statement to get started." in Body Medium, followed by a filled Import button.
- **FAB:** anchored to bottom-right, `upload_file` icon, `size="large"`, `primary-container` fill.

---

### 13.4 Transaction Detail Screen

**Layout (modal bottom sheet on mobile, page on desktop):**
```
┌─ Small App Bar (back) ────────────────────────────┐
│  ← Transaction Detail                [more_vert]  │
├───────────────────────────────────────────────────┤
│                                                   │
│    ↓ Expense                   (Body Medium)      │
│    ₹15,420.00             (Display Medium, --kp-debit) │
│    AANCHAL                     (Title Large)      │
│    14 Sep 2025                 (Body Medium)      │
│                                                   │
├───────────────────────────────────────────────────┤
│  ┌──────────────────────────────────────────────┐ │
│  │ Raw Description         Body Small / Mono    │ │
│  │ UPI/DR/525.../AANCHAL/YESB/...               │ │
│  └──────────────────────────────────────────────┘ │
│  ┌────────────────────────────────────────────┐   │
│  │ Reference  525581895498             Mono   │   │
│  │ Balance after  ₹8,240.00            Mono   │   │
│  │ Merchant   AANCHAL  [storefront]    Title  │   │
│  │ Recurring  ✗ Not recurring                 │   │
│  └────────────────────────────────────────────┘   │
├───────────────────────────────────────────────────┤
│  Tags                        [+ Add tag]          │
│  [🍕 Food]  [✈️ Trip]                            │  ← Input chip set
├───────────────────────────────────────────────────┤
│  [Edit Tags]  (tonal button, full width)          │
└───────────────────────────────────────────────────┘
```

**Design Details:**
- Amount displayed in `Display Medium`, coloured by transaction type. This is the largest text on the screen — the number is the hero.
- Metadata section uses `surface-container` filled card.
- Merchant link opens Merchant Manager with that merchant pre-selected.
- "Add Tag" opens a `<m3e-bottom-sheet>` with autocomplete search for existing tags + "Create new tag" CTA at the bottom.

---

### 13.5 Insights Screen

**Tabs (using `<m3e-tabs>`):**
1. Income vs Expense
2. Spending Trends
3. Recurring
4. Top Counterparties
5. Forecast

Each tab content lives inside a scrollable container. Charts use full-width elevated cards.

**Income vs Expense Tab:**
- Grouped bar chart (Recharts `BarChart`, custom M3E-styled): green bars = income, red bars = expense per month.
- A `net` line (primary colour) overlays the bars showing month-by-month net.
- Segmented button above: Daily / Weekly / Monthly granularity.

**Recurring Payments Tab:**
```
┌──────────────────────────────────────────────────┐
│  Jio Telecom                  🔄  (tertiary badge)│
│  ₹189 · Every ~18th           Debit · Active      │
│  Sep ● Oct ● Nov              (mini timeline)     │
└──────────────────────────────────────────────────┘
```
Each recurring group is a filled card. Timeline dots use `primary` for confirmed occurrences.

**Forecast Tab:**
- Balance trend line chart extended to month-end.
- Confirmed transactions are solid line (`primary` colour).
- Forecast extension is dashed (`--kp-forecast`).
- A `--kp-forecast-muted` band shows the confidence range.
- Below the chart: "Based on your spending in the last 3 months, your balance on [date] is projected to be ₹X,XXX." in Body Medium.

---

### 13.6 Tag Manager Screen

**Layout:**
```
┌─ Medium App Bar ──────────────────────────────────┐
│  Tags                                             │
├───────────────────────────────────────────────────┤
│  Event Tags  ───────────────────────────────      │
│  ┌────────────────────────────────────────────┐   │
│  │ 🏖 Goa Trip  Aug 10–17 · 12 transactions │ ┊ │  ← drag handle
│  └────────────────────────────────────────────┘   │
│  Manual Tags  ──────────────────────────────      │
│  ┌───────────────────────────────────────────┐    │
│  │ 🍕 Food   priority 1 · 34 transactions   │ ┊  │
│  └───────────────────────────────────────────┘    │
│  ┌───────────────────────────────────────────┐    │
│  │ ✈️ Travel  priority 2 · 8 transactions   │ ┊  │
│  └───────────────────────────────────────────┘    │
└──────────────── FAB Menu ─────────────────────────┘
                  [+] → [Create Tag] [Create Event]
```

**Design Details:**
- Tags list uses `<m3e-list>` with drag-and-drop reordering (drag handles on the right using `drag_handle` icon).
- Drag triggers a spring lift effect (elevation rises from 1 → 4).
- Swiping a tag card left reveals a red delete zone with a `delete` icon.
- Tapping a tag → inline expand showing colour picker, icon picker, rename field.
- Priority chips show the rank number in `label-small`, `primary-container` background.
- FAB Menu: speed dial expanding to "Create Tag" and "Create Event" sub-actions with labels.

---

### 13.7 Import Screen

**Flow states:**

**State 1 — Idle / File Selection:**
```
┌─────────────────────────────────────────────────┐
│  Import Statement                               │
│                                                  │
│  ┌───────────────────────────────────────────┐  │
│  │  Bank  [State Bank of India ▼]            │  │  ← Select
│  └───────────────────────────────────────────┘  │
│  ┌───────────────────────────────────────────┐  │
│  │  Account  [Primary ▼]                     │  │  ← Select
│  └───────────────────────────────────────────┘  │
│                                                  │
│  ┌─────────────────────────────────────────────┐ │
│  │    upload_file (64dp)                       │ │
│  │    Drop PDF or CSV here                     │ │  ← dashed outline card
│  │    or tap to browse                         │ │
│  └─────────────────────────────────────────────┘ │
│                                                  │
│  [    Select File (PDF or CSV)    ]              │  ← Filled tonal button
└─────────────────────────────────────────────────┘
```

**State 2 — Parsing (progress):**
- The drop zone card morphs into a progress card.
- Wavy linear progress indicator: `<m3e-progress-indicator linear variant="wavy" value={progress}>`
- Live status text: "Parsing rows... 47 / 150" in Body Medium.
- Stage chips slide in sequence: `[Parsing] → [Normalizing] → [Deduplicating] → [Inserting]`
  - Each stage chip uses `assist` type; the current stage uses `primary-container` fill.

**State 3 — Complete (success):**
```
┌──────────────────────────────────────────────────┐
│  ✅ Import Complete                               │
│                                                  │
│   87 transactions imported                       │
│    3 duplicates skipped                          │
│    0 errors                                      │
│                                                  │
│  [  View Transactions  ]   [  Import Another  ]  │
└──────────────────────────────────────────────────┘
```

---

### 13.8 Settings Screen

Uses `<m3e-expansion-panel>` for sections:

**Sections:**
1. **Security** — Change Password (text button), Biometric toggle (`<m3e-switch>`), "Forgot password" destructive text
2. **Google Drive Sync** — Connect button (tonal), Sync Now button, last sync timestamp in Label Small, sync status indicator chip
3. **Appearance** — Dark / Light / System theme segmented button
4. **Data** — Total transactions (Label Medium), DB size, Import History (`<m3e-list>` of past imports)
5. **About** — Version string, Open Source Licenses (text button)

---

## 14. Responsive Breakpoints & Navigation Patterns

### 14.1 Breakpoint System

| Name | Min Width | Nav Pattern | Layout |
|---|---|---|---|
| Compact | 0dp | Bottom Nav Bar | Single column |
| Medium | 600dp | Nav Rail (collapsed) | Two columns |
| Expanded | 1240dp | Nav Rail (expanded) | Three columns / Split Pane |

### 14.2 Layout Adaptation Rules

- **Transaction Detail:** Modal bottom sheet on compact; inline side panel on expanded.
- **Filter Bar:** Horizontal scroll chip strip on compact; vertical sidebar panel on expanded.
- **Dashboard cards:** 1-column stack on compact; 2-column grid on medium+.
- **Charts:** 100% width on compact; 60% width + legend sidebar on expanded.
- **App Bar:** Medium (collapses) on compact; Small (persistent) on expanded with no collapse.

---

## 15. Data Visualisation Design

All chart components are custom React components using **Recharts** (standard charts) and **D3.js** (Sankey / sunburst / custom) but styled to match M3E tokens precisely.

### 15.1 Chart Colour Assignments

Charts use the semantic category colours defined in Section 5.2. These are consumed from CSS custom properties, not hardcoded hex values, so they automatically update with theme changes.

### 15.2 Chart Component Specs

| Chart | Library | Usage Screen |
|---|---|---|
| Donut / Pie | Recharts `PieChart` | Dashboard spending breakdown |
| Grouped Bar | Recharts `BarChart` | Insights: income vs expense |
| Line (with forecast dashed) | Recharts `LineChart` | Dashboard balance trend, Insights forecast |
| Horizontal Bar | Recharts `BarChart horizontal` | Insights: top counterparties |
| Stacked Area | Recharts `AreaChart` | Insights: spending trends over time |
| Sankey | D3 sankey plugin | (future) money flow visualisation |

### 15.3 Chart Styling Rules

- **Grid lines:** `on-surface-variant` at 10% opacity. Horizontal only (no vertical grid lines).
- **Axis labels:** `body-small`, `on-surface-variant` colour.
- **Tooltip:** uses `surface-container-highest` background, `shape-medium` (12dp), `elevation-3`, Body Medium for value, Label Small for label.
- **Legend:** always below chart (never to the right on mobile), inline chips using `input` chip variant.
- **Hover state:** segment / bar brightens by 15% lightness. Tooltip appears with spring entrance (200ms, `emphasized-decelerate`).
- **Loading:** `<m3e-skeleton>` rectangle at full chart dimensions while data fetches.
- **Empty state:** centred `bar_chart_off` icon (48dp), "No data for this period" in Body Medium, `on-surface-variant` colour.

---

## 16. Accessibility & Inclusive Design

### 16.1 Contrast Compliance

| Pair | Ratio | Standard |
|---|---|---|
| `on-background` on `background` (dark) | 14.5:1 | WCAG AAA |
| `--kp-credit` on `surface` (dark) | 4.8:1 | WCAG AA |
| `--kp-debit` on `surface` (dark) | 4.6:1 | WCAG AA |
| `on-primary` on `primary` (light) | 8.2:1 | WCAG AAA |
| `on-error-container` on `error-container` | 4.7:1 | WCAG AA |
| Body text on chart tooltip (`surface-container-highest`) | 7.1:1 | WCAG AAA |

### 16.2 Touch Target Compliance

All interactive elements maintain a minimum **48dp × 48dp** touch target per Material guidelines and Apple HIG. Icon-only buttons add invisible padding to achieve this even when visually smaller.

### 16.3 Screen Reader Support

- All icon buttons must have `aria-label` matching the icon function (not the icon name).
- Transaction list rows use `role="listitem"`, `aria-label="₹25 debit to SUDIP TO, 12 September 2025, tagged Food"`.
- Chart containers must include a `<title>` element and an `aria-describedby` summary: "Donut chart showing spending breakdown: Food 40%, Transport 34%, Telecom 4%".
- Bottom sheet uses `role="dialog"`, `aria-modal="true"`, `aria-label` matching its headline.

### 16.4 Reduced Motion

Setting `motion="standard"` on `<Theme>` disables all spring physics and reverts to `cubic-bezier` easing. This is applied automatically when `prefers-reduced-motion: reduce` is detected. The `<m3e-theme>` component handles this without any additional code.

### 16.5 Dynamic Text Size

Use `sp` (scalable pixels) via CSS `rem` units throughout. Never use fixed-pixel font sizes. Test all layouts at 200% system font size per WCAG 1.4.4.

---

## 17. CSS Custom Property Reference

Complete token file for `src/styles/tokens.css`. This file is loaded before `@m3e/react` styles so the theme component can inherit these values.

```css
/* ============================================================
   KharchaPani Design Tokens — M3E Compliant
   src/styles/tokens.css
   ============================================================ */

/* ── Seed & Key Colours ──────────────────────────────────── */
:root {
  --kp-seed-color: #5B4CDB;
}

/* ── Semantic Financial Colours ──────────────────────────── */
:root,
[data-theme="dark"] {
  --kp-credit:            #4ADE80;
  --kp-credit-container:  #14532D;
  --kp-on-credit:         #DCFCE7;
  --kp-debit:             #F87171;
  --kp-debit-container:   #450A0A;
  --kp-on-debit:          #FEE2E2;
  --kp-forecast:          #A78BFA;
  --kp-forecast-muted:    rgba(167,139,250,0.20);
  --kp-recurring:         var(--md-sys-color-tertiary);
  --kp-recurring-container: var(--md-sys-color-tertiary-container);
}

[data-theme="light"] {
  --kp-credit:            #15803D;
  --kp-credit-container:  #DCFCE7;
  --kp-on-credit:         #14532D;
  --kp-debit:             #B91C1C;
  --kp-debit-container:   #FEE2E2;
  --kp-on-debit:          #450A0A;
  --kp-forecast:          #7C3AED;
  --kp-forecast-muted:    rgba(124,58,237,0.12);
}

/* ── Category Colours (chart palette) ───────────────────── */
:root {
  --kp-cat-food:          #FB923C;
  --kp-cat-transport:     #38BDF8;
  --kp-cat-telecom:       #A78BFA;
  --kp-cat-salary:        var(--kp-credit);
  --kp-cat-investment:    #818CF8;
  --kp-cat-utilities:     #94A3B8;
  --kp-cat-entertainment: #F472B6;
  --kp-cat-healthcare:    #34D399;
  --kp-cat-shopping:      #FACC15;
  --kp-cat-atm:           #CBD5E1;
  --kp-cat-interest:      #2DD4BF;
  --kp-cat-refund:        #67E8F9;
  --kp-cat-other:         #64748B;
}

/* ── Monospace font for amounts ──────────────────────────── */
:root {
  --kp-font-mono: 'Roboto Mono', 'JetBrains Mono', monospace;
}

/* ── Amount display helper ───────────────────────────────── */
.kp-amount {
  font-family: var(--kp-font-mono);
  font-variant-numeric: tabular-nums;
  letter-spacing: 0;
}

.kp-amount--credit { color: var(--kp-credit); }
.kp-amount--debit  { color: var(--kp-debit);  }

/* ── Spacing overrides (4dp base) ────────────────────────── */
:root {
  --kp-space-1: 0.25rem;   /* 4dp  */
  --kp-space-2: 0.5rem;    /* 8dp  */
  --kp-space-3: 0.75rem;   /* 12dp */
  --kp-space-4: 1rem;      /* 16dp */
  --kp-space-5: 1.25rem;   /* 20dp */
  --kp-space-6: 1.5rem;    /* 24dp */
  --kp-space-8: 2rem;      /* 32dp */
  --kp-space-10: 2.5rem;   /* 40dp */
  --kp-space-12: 3rem;     /* 48dp */
}
```

---

## 18. Component Usage & `@m3e/react` Integration

### 18.1 Installation

```bash
bun add @m3e/react @m3e/icons
```

### 18.2 Wrapping the Application

```tsx
// src/main.tsx
import { Theme } from '@m3e/react';
import '@m3e/react/styles';        // M3E base CSS
import './styles/tokens.css';      // KharchaPani tokens

root.render(
  <Theme
    sourceColor="#5B4CDB"
    colorScheme={systemTheme}      // 'dark' | 'light' from Zustand
    motion="expressive"
    density={isMobile ? 0 : -1}   // compact on desktop lists
  >
    <App />
  </Theme>
);
```

### 18.3 Key Import Patterns

```tsx
import {
  AppBar,
  NavBar, NavBarItem,
  NavRail, NavRailItem,
  Card,
  Button, IconButton,
  Chips, InputChipSet,
  List, ListItem,
  FAB, FabMenu,
  SegmentedButton, SegmentedButtonItem,
  ProgressIndicator,
  Skeleton,
  Snackbar,
  Dialog,
  BottomSheet,
  Switch,
  Slider,
  Search,
  Tabs, Tab,
  ExpansionPanel,
  SplitPane,
  DrawerContainer,
  Breadcrumb,
  ContentPane,
} from '@m3e/react';

import { Icon } from '@m3e/icons';
```

### 18.4 Theme Persistence (Tauri + Zustand)

```typescript
// store/useAppStore.ts
interface AppStore {
  theme: 'dark' | 'light' | 'system';
  setTheme: (t: AppStore['theme']) => void;
}

// Persisted to app_config via Tauri IPC:
// invoke('set_config', { key: 'theme', value: theme })
```

### 18.5 Component-Token Mapping Quick Reference

| KharchaPani Element | `@m3e/react` Component | Key Token(s) |
|---|---|---|
| Dashboard summary cards | `<Card variant="filled">` | `surface-container-high`, `shape-extra-large` |
| Transaction row | `<Card variant="outlined">` | `outline`, `shape-large` |
| Transaction amount | `.kp-amount` CSS class | `--kp-credit` / `--kp-debit` |
| Import FAB | `<FAB size="large">` | `primary-container`, `shape-full` |
| Filter chips | `<Chips type="filter">` | `primary-container` (selected) |
| Tag chips | `<InputChipSet>` | user `color_hex` as `--md-sys-color-secondary-container` override |
| Nav bar (mobile) | `<NavBar>` | `surface-container`, active: `primary-container` |
| Nav rail (desktop) | `<NavRail expanded>` | `surface-container-low` |
| Chart tooltips | custom div | `surface-container-highest`, `shape-medium` |
| Snackbar (import result) | `<Snackbar>` | `inverse-surface`, `inverse-on-surface` |
| Period selector | `<SegmentedButton>` | `primary-container` (selected segment) |
| Progress bar (import) | `<ProgressIndicator linear variant="wavy">` | `primary` |
| Recurring badge | `<Chips type="assist">` | `--kp-recurring-container` |

---

*End of KharchaPani M3E Design Guideline v1.0*

---

> **References:**
> - Material 3 Expressive Official: [m3.material.io](https://m3.material.io)
> - M3E Research: [design.google/library/expressive-material-design-google-research](https://design.google/library/expressive-material-design-google-research)
> - M3E Web Components: [matraic.github.io/m3e](https://matraic.github.io/m3e)
> - M3E GitHub: [github.com/matraic/m3e](https://github.com/matraic/m3e)
> - Material Theme Builder: [material-foundation.github.io/material-theme-builder](https://material-foundation.github.io/material-theme-builder/)
