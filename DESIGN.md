# DESIGN.md — Editorial Graphite & Paper Design System & Contracts

## 1. Visual Direction & Character
- **Product:** Personal engineering dossier of Abaid Ullah Bhatti (UET Lahore CS '27; Quaid Ventures / Tracking intern) showcasing double-entry financial ledgers, a Markdown-to-LaTeX compiler, and multi-tenant APIs.
- **Character:** `editorial, exact, unhurried`.
- **Reference World:** Typesetting proof sheets, accounting khata ledgers, and compiler build logs — neutral graphite dark and crisp paper light separated by quiet `8%` hairlines.
- **Signature Moments:**
  1. Hero **Interactive Product Proof Workbench** (`PaySplit` live integer journal, `Litho` split Markdown → tactile white LaTeX proof paper, `Humify` `AsyncLocalStorage` RBAC trace).
  2. Real scanned credentials framed flat without glowing borders, paired with quiet `⌘` `K` keycaps and muted tabular indices (`01`–`04`).

---

## 2. OKLCH 2-Tier Color Tokens & 10 Quietened Themes
Built from 4 perceptually uniform, sRGB gamut-safe OKLCH primitive ramps in `:root` (never consumed directly by component selectors; zero raw hex literals in component CSS):
- **Warm Mineral Stone** (`H=55°`, subtle chroma `0.003–0.006`): `--stone-50` `#FCFAF8` → `--stone-950` `#0E0C0B`
- **Architectural Copper** (`H=44°`, `34°` from Brass, `24°` from Crimson): `--copper-50` `#FFF2ED` → `--copper-950` `#27140C`
- **Burnished Brass** (`H=78°`, zero green proof tokens): `--brass-50` `#FDF4E7` → `--brass-950` `#21180A`
- **Garnet Danger** (`H=20°`, `24°` from Copper): `--crimson-50` `#FFF1F0` → `--crimson-950` `#270F0F`

Measured semantic mappings (verified against actual rendered containers with both **WCAG 2.1** and **APCA 0.0.98G-4g**):
- **Dark (`[data-theme="dark"]`):**
  - Surfaces: `--bg-deep` `#0E0C0B`, `--bg` `#141211`, `--surface` `#1B1917`, `--surface-elevated` `#252221`
  - Text: `--text` `#F0EDEB` (`16.03:1` / `Lc -95.8` on `--bg`), `--muted` `#C2BEBC` (`10.13:1` / `Lc -67.3`), `--faint` `#9D9A98` (`6.68:1` / `Lc -47.4`)
  - Primary CTA: `#F0EDEB` fill with `#0E0C0B` ink (`16.74:1` / `Lc 95.3`)
  - Accent: `--copper-300` `#EFA788` (`9.39:1` / `Lc -63.4`) · Proof: `--brass-300` `#E2BE87` (`10.63:1` / `Lc -70.0`) · Danger: `--crimson-300` `#EE9292` (`8.15:1` / `Lc -56.5`)
- **Light (`[data-theme="light"]`):**
  - Surfaces: `--bg-deep` `#F0EDEB`, `--bg` `#FCFAF8`, `--surface` `#FFFFFF`, `--surface-elevated` `#F0EDEB`
  - Text: `--text` `#141211` (`18.68:1` / `Lc 105.2` on `--surface`), `--muted` / `--faint` `#676461` (`5.88:1` / `Lc 79.4`)
  - Primary CTA: `#141211` fill with `#FFFFFF` ink (`18.68:1` / `Lc -107.3`)
  - Accent: `--copper-700` `#883E1A` (`7.63:1` / `Lc 86.0`) · Proof: `--brass-700` `#745213` (`7.10:1` / `Lc 84.4`) · Danger: `--crimson-700` `#8A232D` (`8.90:1` / `Lc 89.3`)
- **Increased Contrast (`@media (prefers-contrast: more)`):** Separate dark and light overrides widening contrast cleanly (dark text `18.74:1` / `Lc -104.5`, light text `19.52:1` / `Lc 105.7`).
- **10 Synced Theme IDs** (zero glows/gradients/neon borders/green proof tokens across all palettes):
  `dark`, `light`, `tokyo-night`, `catppuccin`, `nord`, `everforest`, `retro-82`, `rose-pine`, `hackerman`, `gruvbox`.
- **Banned Patterns:** `#38BDF8`, `#08090D`, `#000000`, green proof tokens (`#4CC38A`, `#15803D`), raw hex literals in components, `vh` units (use `dvh`), `radial-gradient`, hue `linear-gradient`, gradient text, colored glows/shadows, `#hero-ray-canvas`, `backdrop-filter` neon glass, pulsing dot animations, `transition: all`, `hover:scale`, emojis.

---

## 3. Typography
- **Families:** `Geist` (`400;500;600`) for UI/display and `Geist Mono` (`400;500`) for tabular figures, code, indices, and keycaps. Loaded via Google Fonts preconnect + `display=swap`.
- **Weights:** Strictly `400` and `500` (`600` max for rare emphasis). Zero `700`/`800`/`900` headings.
- **Case & Punctuation:** Sentence case everywhere; zero `text-transform: uppercase` wide-tracked labels; no trailing periods on headlines, subheads, labels, buttons, or captions (multi-sentence prose paragraphs only).
- **Numerals:** `font-variant-numeric: tabular-nums` on proof metrics, journal `DR`/`CR` values, dates, and `01`–`04` indices. Tracking `-0.02em` to `-0.03em` on display `>= 32px` only.

---

## 4. Spacing, Radius & Motion
- **Spacing Scale:** Strict `4px` base (`4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96`).
- **Nested Radius Math:** Panels `16px` · cards `12px` · buttons/inputs `8px` · tags/keycaps `4px–6px`. Zero gratuitous `999px` full pills.
- **Icons:** Uniform `16px` stroke `1.5` monochrome inline SVGs taking text-role color (`20px` flat brand glyph in header).
- **Motion:** Single curve `cubic-bezier(0.22, 1, 0.36, 1)` at `140ms` / `200ms` / `360ms`, animating only `color`, `background-color`, `border-color`, `opacity`, and `transform`; subtle `:active scale(0.98)`; full `@media (prefers-reduced-motion: reduce)`.
- **Responsive Floor (`320px`–`1920px+`):** Header collapses cleanly at `<= 920px` with a `44×44` `#mobile-cmdk-open-btn` search trigger; `100%` `dvh` sizing (zero `vh`); `env(safe-area-inset-*)` and `overscroll-behavior: contain` on drawers/modals/scroll panes; `touch-action: manipulation` and `>= 44px` touch targets on `<= 768px` and `@media (pointer: coarse)`; `text-wrap: balance/pretty`; wrapped Role Lens / Category / Resume tab rows (`<= 768px`); PaySplit ledger compacts cleanly to 3 columns (`Account | DR | CR`) on `<= 480px`; education/timeline headers stack cleanly on `<= 640px`; zero horizontal overflow down to `320px`.

---

## 5. Interactive Workbench & Page Architecture ([`index.html`](index.html))
1. **FOUC-Prevention Script:** Synchronous `<script>` in `<head>` reads `localStorage["litho-theme"]` (validated `/^[a-z0-9-]{1,32}$/`, default `"dark"`) and sets `html[data-theme]` before paint.
2. **Quiet `60px` Header (`#site-header`):** Flat monochrome glyph + `Abaid Ullah`, 5 nav links (`Work`, `Registry`, `Experience`, `Resumes`, `Contact`), `Search` trigger with `⌘` `K` keycaps, quiet theme trigger, plus mobile theme + hamburger drawer (`#mobile-nav-drawer` `< 860px`).
3. **Asymmetric Hero (`#hero`, `0.90fr / 1.10fr`):**
   - Left: `32px` circular `/profile.png` + plain muted identity line, `<h1>Ledgers, compilers, and production APIs</h1>`, concise 2-line subhead, **exactly 2 CTAs** (`View selected work`, `Inspect resumes`), hairline divider, and unboxed 4-column `#hero-metrics-strip`.
   - Right: `#blueprint-card.workbench-card` (`16px` radius) switching between `01 PaySplit`, `02 Litho`, and `03 Humify` (`role="tab"`, Arrow/Home/End):
     - **PaySplit:** `#TX-R1` double-entry integer ledger table (`480000` minor units, `Equal` / `Shares` / `Exact` modes recalculating `DR`/`CR` strictly to `0.00`), invariant + illustrative fixture note separated onto distinct lines, full-width top hairline on `#blueprint-actions`.
     - **Litho:** split Markdown + YAML source pane beside a tactile white **`.litho-paper-sheet`** (`#FAFAFA` / `#FFFFFF` paper, `#171717` ink even in dark mode) switching `UET thesis` / `IEEE paper`.
     - **Humify:** full-width single-column `AsyncLocalStorage` `tenant-01` RBAC trace (`payroll:signoff`, `leave:approve`, `audit:export` with `200 Allowed` / muted red `403 Denied`) + illustrative Tax Year 2027 rows.
4. **Role Lens & Editorial Sections:**
   - `#role-lens-bar` (5 roles syncing `#catalog`, `.is-role-match`, and `#role-lens-resume-cta`).
   - `#flagship-grid`: 4 border-top hairline rows (`01`–`04` tabular index, left title/subtitle/status/stack/actions, right Problem/Architecture/Verified impact table; all 5 Litho buttons on one row at `1440px`).
   - `#fyp`: Litho capstone ownership (`F4`/`F5`/`F6`/`F22`), team roster, live links (`lithomd.tech`, `lithomd.tech/marketplace`).
   - `#catalog`: 16-project searchable/sortable registry with category pills (`all`, `fullstack`, `backend`, `systems`, `ai`, `mobile` + virtual `ai-systems`), Cards Grid, and desktop Split View (`ArrowUp`/`ArrowDown`/`Enter`).
   - `#experience`: vertical timeline (`work` + `leadership`), flat scanned credential thumbnails (opening Lightbox modal), and UET Lahore education block.
   - `#resume`: 3-row structured horizontal list (`Full-stack & backend`, `AI & systems`, `Flutter & mobile`) — no boxed card wall.
   - `#skills`: 2-column typographic definition rows (`8` groups) — comma/dot-separated text, no pill wall.
   - `#terminal` (`guest@portfolio:~$`, `#0F0F10` surface, quick chips, zero glows), `#contact` (copyable contact info + `mailto:` form), footer, and 5 accessible modals (`hidden` + `.open`).

---

## 6. Data Schemas ([`src/scripts/data/projects.js`](src/scripts/data/projects.js))
10 exports:
- `PROFILE_INFO`, `PROOF_METRICS` (4), `ROLE_TRACKS` (5), `RESUMES_DATA` (3), `FYP_DATA`, `INTERNSHIPS_DATA` (5: 3 `work` + 2 `leadership`), `CERTIFICATIONS_DATA` (6: 3 image-backed + 3 specializations), `PROJECTS_DATA` (16: 4 featured flagships + 12 catalog; `repoPrivate: true` on `paysplit-ledger`, `homeledger-mobile`, `bitenow-flutter`).
- **`WORKBENCH_DATA`:** `{ paysplit: { journalId, currency, totalMinor, modes[{ id, label, rule, allocations[], entries[{ account, memo, drMinor, crMinor }] }], invariant, fixtureNote, repoPrivate, ... }, litho: { templates[{ id, label, filename, markdown, paper }], marketplaceUrl, ... }, humify: { tenantId, scopeMechanism, actions[{ id, label, method, route, callerRole, requiredRole, httpStatus, outcome, summary, trace[], lines[] }], ... } }`.
- `ARCHITECTURE_BLUEPRINTS` retained as secondary structured export.

---

## 7. State Management & Module Contracts
| State | Owner | Persistence |
| :--- | :--- | :--- |
| Active theme | `theme.js` / `terminal.js` | `localStorage["litho-theme"]` + `html[data-theme]` + `<meta name="theme-color">` + `themechange` |
| Active workbench tab & mode/template/action | `blueprint.js` | In-memory |
| Role lens | `sections.js` | In-memory (syncs `catalog.js` & `#role-lens-resume-cta`) |
| Catalog filters/sort/view/split index | `catalog.js` | In-memory |
| Command palette query & selection | `command-palette.js` | In-memory |
| Terminal command history | `terminal.js` | In-memory |
| Modal / drawer open state + scroll lock | `modal.js`, `theme.js`, `command-palette.js`, `mobile-nav.js` | `hidden` + `.open` + ref-counted body lock |

- **Global `window` hooks:** `openProjectModal`, `closeProjectModal`, `openResumeModal`, `closeResumeModal`, `openCredentialModal`, `closeCredentialModal`, `openCommandPalette`, `closeCommandPalette`, `openThemePicker`, `closeThemePicker`, `openMobileNav`, `closeMobileNav`.
- **Toast policy (ADR-004):** `toast.js` exports `showToast()` as a strict no-op; copy actions use inline `Copied` state.
- **Security hygiene:** `escapeHtml()` on interpolated strings and `safeUrl()` allowing only `https://`, `http://`, `/`, or `#`.
