# DESIGN.md — Obsidian Gold WebGL2 & 3D Archive Design System

## 1. Visual Direction & Character
- **Product:** Personal engineering dossier of Abaid Ullah Bhatti (UET Lahore CS '27; Quaid Ventures / Tracking intern) showcasing double-entry financial ledgers, a Markdown-to-LaTeX compiler, and multi-tenant APIs.
- **Character:** `cinematic, exact, unhurried`.
- **Signature Moments:**
  1. **Scroll-Driven WebGL2 Light-Fibre Story (`#story-track`):** Pure GLSL ES 3.00 warm gold fibres morphing bidirectionally with scroll (fan → particle wall → brush → 72-angle woven hourglass → Catmull-Rom braided tube → 720-fibre radial iris) into the **3D perspective-tilted (`48° → 0°`) rising Interactive Workbench** (`PaySplit`, `Litho`, `Humify`).
  2. **Curved 3D Interactive Project Dossier Shelf (`#showcase`):** Pure CSS 3D (`perspective: 1400px`) bowl arc with spring physics, `90°` center cover reveal, pointer-fine tilt, horizontal drag/wheel/ruler navigation, and WAAPI `clip-path` full-screen dossier expansion.
  3. **Editorial Systems & Credentials Below:** Unboxed hairline rows, searchable 16-repo registry (Cards + Split views), real scanned credentials in warm architectural copper accents (zero green proof badges), and 3-track ATS resumes.

---

## 2. Default Palette — Obsidian Gold (Zero Green, Zero Cyan, Zero Purple)
- **Anti-Flash First Rule:** `html, body { background: #0e0904; color: #f5f4f7; }`
- **Warm Obsidian Neutral:** `#080502`, `#0E0904` (primary stage), `#17120D` (surface), `#221A13` (elevated), `#BFB8AE` (muted), `#F5F4F7` (ink).
- **Burnished Gold Accent:** `#F7E6C4` (highlight), `#E7BD64` (primary gold), `#A56E36` (deep amber).
- **Architectural Copper Proof:** `#E59674` (dark proof badges & debit/credit accent), `#773619` (light proof ink).
- **Light Paper Mode (`[data-theme="light"]`):** `#FAF6F0` / `#FCFAF8` warm archival paper with deep bronze-copper WebGL2 fibres and obsidian ink.
- **10 Synced Theme IDs:** `dark`, `light`, `tokyo-night`, `catppuccin`, `nord`, `everforest`, `retro-82`, `rose-pine`, `hackerman`, `gruvbox` (synced across CSS, `theme.js`, `terminal.js`, and live WebGL2 shader uniforms via `"themechange"`).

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
