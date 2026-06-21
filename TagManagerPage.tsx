/* Global base styles */
*, *::before, *::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

html, body, #root {
  margin: 0;
  padding: 0;
  min-height: 100vh;
  width: 100%;
  overflow-x: hidden;
}

body {
  font-family: var(--kp-font-sans);
  background-color: var(--bg-0);
  color: var(--t1);
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

/* ── Material Symbols ── */
.material-symbols-outlined {
  font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24;
  font-size: 24px;
  user-select: none;
}

.material-symbols-outlined--filled {
  font-variation-settings: 'FILL' 1, 'wght' 500, 'GRAD' 0, 'opsz' 24;
}

.material-symbols-outlined--sm {
  font-size: 18px;
}

.material-symbols-outlined--xs {
  font-size: 16px;
}

/* ── Scrollbar ── */
::-webkit-scrollbar {
  width: 5px;
  height: 5px;
}

::-webkit-scrollbar-track {
  background: transparent;
}

::-webkit-scrollbar-thumb {
  background: var(--bg-3);
  border-radius: 3px;
}

/* ── Layout ── */
.kp-root {
  display: flex;
  height: 100vh;
  width: 100%;
  overflow: hidden;
  background: var(--bg-0);
}

.kp-sidebar {
  width: var(--sidebar-w);
  flex-shrink: 0;
  background: var(--bg-1);
  border-right: 1px solid var(--border);
  display: flex;
  flex-direction: column;
  padding: 20px 10px;
  overflow-y: auto;
  z-index: 10;
}

.kp-main {
  flex: 1;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.kp-content {
  flex: 1;
}

.kp-bottom-nav {
  display: none;
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  height: var(--nav-h);
  background: var(--bg-1);
  border-top: 1px solid var(--border);
  flex-direction: row;
  align-items: center;
  justify-content: space-around;
  padding: 0 4px;
  z-index: 100;
}

@media (max-width: 768px) {
  .kp-sidebar {
    display: none !important;
  }
  .kp-bottom-nav {
    display: flex !important;
  }
}

/* ── Nav Items ── */
.nav-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 14px;
  border-radius: var(--r-full);
  cursor: pointer;
  transition: all 150ms;
  color: var(--t2);
  font-size: 13px;
  font-weight: 500;
  border: none;
  background: none;
  width: 100%;
  margin: 2px 0;
  font-family: var(--kp-font-sans);
}

.nav-item:hover {
  background: var(--bg-2);
  color: var(--t1);
}

.nav-item.active {
  background: var(--primary-c);
  color: var(--primary);
}

.bn-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 3px;
  flex: 1;
  padding: 6px 0;
  border: none;
  background: none;
  cursor: pointer;
  color: var(--t3);
  font-size: 10px;
  font-weight: 500;
  transition: color 150ms;
  font-family: var(--kp-font-sans);
}

.bn-item.active {
  color: var(--primary);
}

.bn-pill {
  width: 56px;
  height: 28px;
  border-radius: var(--r-full);
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background 150ms;
}

.bn-item.active .bn-pill {
  background: var(--primary-c);
}

/* ── Cards ── */
.kp-card {
  background: var(--bg-2);
  border-radius: var(--r-lg);
  border: 1px solid var(--border);
  padding: 18px;
}

.kp-card--xl {
  border-radius: var(--r-2xl);
}

.kp-card--elev {
  background: var(--bg-3);
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.35);
}

/* ── Buttons ── */
.kp-btn {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 11px 22px;
  border-radius: var(--r-full);
  font-family: var(--kp-font-sans);
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  border: none;
  transition: all 150ms;
  white-space: nowrap;
  letter-spacing: 0.01em;
}

.kp-btn--primary {
  background: var(--primary);
  color: #fff;
}

.kp-btn--primary:hover {
  filter: brightness(1.1);
}

.kp-btn--tonal {
  background: var(--primary-c);
  color: var(--primary);
}

.kp-btn--tonal:hover {
  filter: brightness(1.15);
}

.kp-btn--outline {
  background: transparent;
  color: var(--t1);
  border: 1px solid var(--border2);
}

.kp-btn--outline:hover {
  background: var(--bg-2);
}

.kp-btn--text {
  background: transparent;
  color: var(--primary);
  padding: 8px 12px;
}

.kp-btn--text:hover {
  background: rgba(142, 133, 243, 0.12);
}

.kp-btn--full {
  width: 100%;
  justify-content: center;
}

.kp-btn--lg {
  padding: 14px 24px;
  font-size: 15px;
}

.kp-btn--sm {
  padding: 7px 14px;
  font-size: 12px;
}

/* ── Chips ── */
.kp-chip {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 6px 14px;
  border-radius: var(--r-full);
  font-size: 12px;
  font-weight: 500;
  background: var(--bg-3);
  color: var(--t2);
  border: 1px solid var(--border);
  cursor: pointer;
  transition: all 150ms;
  white-space: nowrap;
  font-family: var(--kp-font-sans);
}

.kp-chip--active {
  background: var(--primary-c);
  color: var(--primary);
  border-color: transparent;
}

.kp-chip:hover:not(.kp-chip--active) {
  background: var(--bg-4);
}

/* ── Transaction Rows ── */
.txn-row {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 13px 18px;
  background: var(--bg-2);
  border-radius: var(--r-lg);
  border: 1px solid var(--border);
  cursor: pointer;
  transition: background 150ms;
  margin-bottom: 7px;
  position: relative;
  overflow: hidden;
}

.txn-row::before {
  content: '';
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;
  width: 3px;
}

.txn-row--cr::before {
  background: var(--credit);
}

.txn-row--dr::before {
  background: var(--debit);
}

.txn-row:hover {
  background: var(--bg-3);
}

.txn-ico {
  width: 38px;
  height: 38px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.txn-ico--cr {
  background: var(--credit-bg);
  color: var(--credit);
}

.txn-ico--dr {
  background: var(--debit-bg);
  color: var(--debit);
}

/* ── Inputs ── */
.kp-input {
  background: var(--bg-2);
  border: 1px solid var(--border2);
  border-radius: var(--r-md);
  padding: 12px 16px;
  font-family: var(--kp-font-sans);
  font-size: 15px;
  color: var(--t1);
  outline: none;
  width: 100%;
  transition: border-color 150ms;
  box-sizing: border-box;
}

.kp-input:focus {
  border-color: var(--primary);
}

.kp-input::placeholder {
  color: var(--t3);
}

.kp-input--lg {
  padding: 15px 18px;
  font-size: 17px;
  border-radius: var(--r-lg);
}

/* ── Progress Bar ── */
.kp-prog {
  width: 100%;
  height: 4px;
  background: var(--bg-3);
  border-radius: var(--r-full);
  overflow: hidden;
}

.kp-prog-fill {
  height: 100%;
  background: var(--primary);
  transition: width 400ms ease;
  border-radius: var(--r-full);
}

/* ── Segmented Group ── */
.kp-seg {
  display: flex;
  background: var(--bg-2);
  border-radius: var(--r-full);
  padding: 3px;
  gap: 2px;
  border: 1px solid var(--border);
}

.kp-seg-item {
  padding: 7px 15px;
  border-radius: var(--r-full);
  font-size: 12px;
  font-weight: 500;
  cursor: pointer;
  transition: all 150ms;
  color: var(--t2);
  border: none;
  background: none;
  white-space: nowrap;
  font-family: var(--kp-font-sans);
}

.kp-seg--on {
  background: var(--bg-4);
  color: var(--t1);
}

/* ── Page Layout ── */
.kp-page {
  padding: 0 24px 24px;
}

@media (max-width: 768px) {
  .kp-page {
    padding: 0 14px 20px;
  }
}

.kp-page-header {
  padding: 16px 24px 8px;
  display: flex;
  align-items: center;
  gap: 12px;
  position: sticky;
  top: 0;
  background: var(--bg-0);
  z-index: 20;
  border-bottom: 1px solid var(--border);
}

@media (max-width: 768px) {
  .kp-page-header {
    padding: 12px 14px 8px;
  }
}

/* ── Grids ── */
.kp-g2 {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}

.kp-g3 {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;
}

@media (max-width: 640px) {
  .kp-g2 {
    grid-template-columns: 1fr;
  }
  .kp-g3 {
    grid-template-columns: 1fr;
  }
}

/* ── Responsive chart containers ── */
.kp-chart-container {
  width: 100%;
  overflow: hidden;
}

/* ── Responsive text utilities ── */
@media (max-width: 768px) {
  .kp-page-header > [style*="font-size: 22px"] {
    font-size: 18px !important;
  }
}

/* ── Responsive card padding ── */
@media (max-width: 640px) {
  .kp-card,
  .kp-card--xl {
    padding: 14px !important;
  }
}

/* ── Hide elements on mobile/desktop ── */
@media (max-width: 768px) {
  .kp-hide-on-mobile {
    display: none !important;
  }
}

@media (min-width: 769px) {
  .kp-hide-on-desktop {
    display: none !important;
  }
}

/* ── Responsive bottom-safe padding for mobile ── */
@media (max-width: 768px) {
  .kp-content > .kp-page {
    padding-bottom: 100px;
  }
}

/* ── Drop Zone ── */
.kp-drop-zone {
  border: 2px dashed var(--border2);
  border-radius: var(--r-2xl);
  padding: 48px 24px;
  text-align: center;
  cursor: pointer;
  transition: all 200ms;
}

.kp-drop-zone:hover,
.kp-drop-zone--drag {
  border-color: var(--primary);
  background: rgba(142, 133, 243, 0.06);
}

/* ── Tag System ── */
.tag-dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  display: inline-block;
  flex-shrink: 0;
}

.tag-chip {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 3px 10px;
  border-radius: var(--r-full);
  font-size: 11px;
  font-weight: 500;
}

/* ── Switch ── */
.kp-switch {
  width: 44px;
  height: 26px;
  border-radius: 13px;
  background: var(--bg-3);
  position: relative;
  cursor: pointer;
  transition: background 200ms;
  border: 1px solid var(--border2);
}

.kp-switch--on {
  background: var(--primary);
  border-color: var(--primary);
}

.sw-thumb {
  position: absolute;
  top: 3px;
  left: 3px;
  width: 18px;
  height: 18px;
  background: var(--t3);
  border-radius: 50%;
  transition: all 200ms;
}

.kp-switch--on .sw-thumb {
  left: 23px;
  background: #fff;
}

/* ── Dividers ── */
.kp-divider {
  height: 1px;
  background: var(--border);
  margin: 16px 0;
}

/* ── Stats ── */
.kp-stat-num {
  font-size: 26px;
  font-weight: 600;
  font-family: var(--kp-font-mono);
  letter-spacing: -0.02em;
}

.kp-stat-label {
  font-size: 12px;
  color: var(--t3);
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

/* ── Recurring Badge ── */
.recurring-badge {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 3px 9px;
  border-radius: var(--r-full);
  font-size: 11px;
  background: var(--kp-recurring-container);
  color: var(--kp-recurring);
  font-weight: 500;
}

/* ── Scroll helpers ── */
.scroll-x {
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
  scrollbar-width: none;
}

.scroll-x::-webkit-scrollbar {
  display: none;
}

/* ── Focus visible ── */
:focus-visible {
  outline: 2px solid var(--primary);
  outline-offset: 2px;
  border-radius: var(--kp-shape-sm, 8px);
}

/* ── Animations ── */
@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

@keyframes kp-fade-in {
  from {
    opacity: 0;
    transform: translateY(8px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes kp-scale-in {
  from {
    opacity: 0;
    transform: scale(0.9);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}

.kp-animate-in {
  animation: kp-fade-in 0.3s ease both;
}

.kp-animate-in--d1 { animation-delay: 0.05s; }
.kp-animate-in--d2 { animation-delay: 0.1s; }
.kp-animate-in--d3 { animation-delay: 0.15s; }
.kp-animate-in--d4 { animation-delay: 0.2s; }
.kp-animate-in--d5 { animation-delay: 0.25s; }

.kp-animate-scale-in {
  animation: kp-scale-in 0.3s ease both;
}

.kp-animate-slide-up {
  animation: kp-fade-in 0.25s ease both;
}

.kp-animate-success {
  animation: kp-scale-in 0.5s cubic-bezier(0.18, 0.89, 0.32, 1.28) both;
}
