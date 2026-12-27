# DESIGN.md — Editorial Graphite & Paper Design System & Contracts

## 1. Visual Direction & Character
- **Product:** Personal engineering dossier of Abaid Ullah Bhatti (UET Lahore CS '27; Quaid Ventures / Tracking intern) showcasing double-entry financial ledgers, a Markdown-to-LaTeX compiler, and multi-tenant APIs.
- **Character:** `editorial, exact, unhurried`.
- **Reference World:** Typesetting proof sheets, accounting khata ledgers, and compiler build logs — neutral graphite dark and crisp paper light separated by quiet `8%` hairlines.
- **Signature Moments:**
  1. Hero **Interactive Product Proof Workbench** (`PaySplit` live integer journal, `Litho` split Markdown → tactile white LaTeX proof paper, `Humify` `AsyncLocalStorage` RBAC trace).
  2. Real scanned credentials framed flat without glowing borders, paired with quiet `⌘` `K` keycaps and muted tabular indices (`01`–`04`).

---

## 2. Color Tokens & 10 Quietened Themes
- **Graphite Dark (default `[data-theme="dark"]`):**
  - Surfaces: `#0F0F10` (recessed/terminal), `#141415` (`--bg`), `#19191B` (panel), `#232325` (elevated)
  - Hairlines: `rgba(237, 237, 237, 0.08)` (`--border`)
  - Text: `#EDEDED` (primary), `#A1A1A6` (secondary), `#85858B` (muted)
  - Primary CTA: `#EDEDED` background with `#141415` ink
  - Single Accent: **Drafting Copper `#D48454`** · Proof / Verified: **Burnished Brass `#DFBC88`** · Muted Danger: `#E06C65`
- **Paper Light (`[data-theme="light"]`):**
  - Surfaces: `#FAFAFA` (`--bg`), `#FFFFFF` (panel), `#F4F4F5` (elevated)
  - Hairlines: `rgba(23, 23, 23, 0.08)`
  - Text: `#171717` (primary), `#525252` (secondary), `#737373` (muted)
  - Primary CTA: `#171717` background with `#FFFFFF` ink
  - Single Accent: **Drafting Copper `#A85322`** · Proof / Verified: **Deep Umber Bronze `#7C5321`** · Muted Danger: `#B91C1C`
- **10 Synced Theme IDs** (WCAG AA `>= 4.67:1`, zero glows/gradients/neon borders across all palettes):
  `dark`, `light`, `tokyo-night`, `catppuccin`, `nord`, `everforest`, `retro-82`, `rose-pine`, `hackerman`, `gruvbox`.
- **Banned Patterns:** `#38BDF8`, `#08090D`, `#000000`, `radial-gradient`, hue `linear-gradient`, gradient text, colored glows/shadows, `#hero-ray-canvas`, `backdrop-filter` neon glass, pulsing dot animations, `transition: all`, `hover:scale`, emojis.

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
- **Responsive Floor:** Clean single-column collapse below `768px`, `44px` mobile touch targets, zero horizontal overflow down to `360px`.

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
