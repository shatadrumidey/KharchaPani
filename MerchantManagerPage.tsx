@import url('https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500;9..40,600;9..40,700&family=Roboto+Mono:wght@400;500&display=swap');
@import url('https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200');

/* ── KharchaPani Design Tokens ── */

:root,
[data-theme="dark"] {
  --bg-0: #0D0B15;
  --bg-1: #111018;
  --bg-2: #1D1B2E;
  --bg-3: #282640;
  --bg-4: #312F4D;

  --primary: #8E85F3;
  --primary-dim: #5B4CDB;
  --primary-c: #2D1CA0;

  --secondary: #4DC8C4;
  --tertiary: #F5A030;

  --t1: #E4E1F5;
  --t2: #C8C4DC;
  --t3: #918FAA;

  --credit: #4ADE80;
  --credit-bg: rgba(74, 222, 128, 0.1);

  --debit: #F87171;
  --debit-bg: rgba(248, 113, 113, 0.1);

  --forecast: #A78BFA;

  --border: rgba(145, 143, 170, 0.15);
  --border2: rgba(145, 143, 170, 0.28);

  /* M3E override - map our tokens to M3E variables */
  --md-sys-color-background: var(--bg-0);
  --md-sys-color-on-background: var(--t1);
  --md-sys-color-surface: var(--bg-1);
  --md-sys-color-on-surface: var(--t1);
  --md-sys-color-surface-container: var(--bg-2);
  --md-sys-color-surface-container-high: var(--bg-3);
  --md-sys-color-surface-container-highest: var(--bg-4);
  --md-sys-color-surface-variant: var(--bg-3);
  --md-sys-color-on-surface-variant: var(--t3);
  --md-sys-color-primary: var(--primary);
  --md-sys-color-on-primary: #fff;
  --md-sys-color-primary-container: var(--primary-c);
  --md-sys-color-on-primary-container: var(--primary);
  --md-sys-color-secondary-container: var(--bg-3);
  --md-sys-color-on-secondary-container: var(--t2);
  --md-sys-color-tertiary-container: var(--bg-3);
  --md-sys-color-on-tertiary-container: var(--tertiary);
  --md-sys-color-outline: var(--border2);
  --md-sys-color-outline-variant: var(--border);
  --md-sys-color-error: var(--debit);
  --md-sys-color-error-container: var(--debit-bg);
  --md-sys-color-on-error-container: var(--debit);
  --md-sys-color-inverse-surface: var(--bg-3);
  --md-sys-color-inverse-on-surface: var(--t1);
}

/* ── Light Mode ── */
[data-theme="light"] {
  --bg-0: #F5F3F8;
  --bg-1: #FFFFFF;
  --bg-2: #F0EEF6;
  --bg-3: #E4E1EC;
  --bg-4: #D5D1E0;

  --primary: #5B4CDB;
  --primary-dim: #4A3CC0;
  --primary-c: #E8E6F9;

  --secondary: #3AAFA9;
  --tertiary: #E08A10;

  --t1: #1E1B33;
  --t2: #4A4662;
  --t3: #787490;

  --credit: #15803D;
  --credit-bg: rgba(21, 128, 61, 0.1);

  --debit: #B91C1C;
  --debit-bg: rgba(185, 28, 28, 0.1);

  --forecast: #7C3AED;

  --border: rgba(120, 116, 144, 0.2);
  --border2: rgba(120, 116, 144, 0.35);
}

/* ── Shared tokens ── */
:root {
  --kp-font-sans: 'DM Sans', -apple-system, system-ui, sans-serif;
  --kp-font-mono: 'Roboto Mono', 'SF Mono', monospace;

  /* M3E Typography Override */
  --md-ref-typeface-brand: var(--kp-font-sans);
  --md-ref-typeface-plain: var(--kp-font-sans);
  --md-ref-typeface-mono: var(--kp-font-mono);

  --r-sm: 8px;
  --r-md: 12px;
  --r-lg: 16px;
  --r-xl: 24px;
  --r-2xl: 28px;
  --r-full: 9999px;

  --nav-h: 72px;
  --sidebar-w: 240px;

  --kp-space-1: 4px;
  --kp-space-2: 8px;
  --kp-space-3: 12px;
  --kp-space-4: 16px;
  --kp-space-5: 20px;
  --kp-space-6: 24px;
  --kp-space-8: 32px;
  --kp-space-12: 48px;

  /* Category Colors */
  --kp-cat-food: #FB923C;
  --kp-cat-transport: #38BDF8;
  --kp-cat-telecom: #A78BFA;
  --kp-cat-income: #4ADE80;
  --kp-cat-investment: #818CF8;
  --kp-cat-utilities: #94A3B8;
  --kp-cat-entertainment: #F472B6;
  --kp-cat-healthcare: #34D399;
  --kp-cat-shopping: #FACC15;
  --kp-cat-atm: #CBD5E1;
  --kp-cat-other: #64748B;

  --kp-recurring: var(--tertiary);
  --kp-recurring-container: rgba(245, 160, 48, 0.12);

  /* Chart color aliases (for recharts compatibility) */
  --kp-credit: var(--credit);
  --kp-debit: var(--debit);
  --kp-forecast: var(--forecast);
}

/* Utilities */
.kp-amount {
  font-family: var(--kp-font-mono);
  font-variant-numeric: tabular-nums;
  letter-spacing: -0.01em;
}

.kp-amount--credit {
  color: var(--credit);
}

.kp-amount--debit {
  color: var(--debit);
}
