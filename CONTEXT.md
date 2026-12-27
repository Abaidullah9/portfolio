# CONTEXT.md — Live Project Handoff State

> **Last Verified:** 2026-12-27  
> **Live URL:** https://abaid-ullah-portfolio.onrender.com/

---

## 1. Currently Completed — Editorial Graphite & Paper Overhaul
- **Visual System ([`src/styles/litho-design-system.css`](src/styles/litho-design-system.css)):**
  - Converted from the earlier Obsidian Foundry cyan aesthetic to the **Editorial Graphite & Paper** system (`79,716` bytes, `509/509` balanced braces).
  - Default **Graphite dark**: `#0F0F10` / `#141415` / `#19191B` / `#232325` surfaces, quiet `8%` hairlines, `#EDEDED` primary ink and CTA (`#141415` button text), single **Drafting Copper** accent (`#D48454`), and **Burnished Brass** proof (`#DFBC88`).
  - Crisp **Paper light**: `#FAFAFA` / `#FFFFFF` / `#F4F4F5` surfaces, `#171717` primary ink and CTA (`#FFFFFF` button text), `#A85322` copper accent, and **Deep Umber Bronze** proof (`#7C5321`).
  - Strictly **`Geist`** (`400;500;600`) and **`Geist Mono`** (`400;500`), weights `400`–`500` (rare `600`; zero `700`/`800`/`900`), sentence case everywhere, zero trailing periods on headlines/labels/buttons/captions, `4px` spacing scale, nested radius math (`16/12/8/6/4px`), single easing `cubic-bezier(0.22, 1, 0.36, 1)` (`140/200/360ms`), zero glows/gradients/emojis/ambient canvas rays.
  - All **10 quietened themes synced** across CSS `[data-theme]`, `theme.js`, and `terminal.js` `THEME_MAP` (`dark`, `light`, `tokyo-night`, `catppuccin`, `nord`, `everforest`, `retro-82`, `rose-pine`, `hackerman`, `gruvbox`); WCAG AA verified (`>= 4.67:1` across all 8 ink/muted/faint/accent/btn/proof pairs).
- **Single-Source Data Registry ([`src/scripts/data/projects.js`](src/scripts/data/projects.js)):**
  - 10 ES module exports: `PROFILE_INFO`, `PROOF_METRICS`, `ROLE_TRACKS`, `RESUMES_DATA`, `WORKBENCH_DATA`, `ARCHITECTURE_BLUEPRINTS`, `FYP_DATA`, `INTERNSHIPS_DATA`, `CERTIFICATIONS_DATA`, `PROJECTS_DATA`.
  - Unslopped sentence-case copy (`headline: "Ledgers, compilers, and production APIs"`), zero emojis, zero hype words, zero fabricated stars/forks/counts (`testCount` strictly PaySplit `447 tests`, Humify `380 tests`, HomeLedger `105 tests`).
  - **16 verified repositories** (4 editorial flagship rows `01`–`04` + 12 catalog entries), **3 resume tracks** (`fullstack`, `ai`, `flutter`), `https://lithomd.tech/marketplace` live URL, and `repoPrivate: true` on `SplitWise`, `HomeLedger-Mobile`, and `Bitenow` (rendered as `Request code` / `Private repo · Request access` to `#contact`).
- **Interactive Product Proof Workbench & Modules ([`src/scripts/main.js`](src/scripts/main.js), `src/scripts/modules/`):**
  - **Workbench (`blueprint.js`):** Replaces `#hero-ray-canvas` (now removed; `ray-canvas.js` is a no-op stub) with 3 live interactive artifacts backed by `WORKBENCH_DATA`:
    1. `01 PaySplit`: `#TX-R1` double-entry integer ledger (`480000` minor units, `Equal` / `Shares` / `Exact` recalculating `DR`/`CR` strictly to `0.00`).
    2. `02 Litho`: split Markdown + YAML source pane → tactile white `.litho-paper-sheet` (`UET thesis` / `IEEE paper` templates with equations and XMP tags).
    3. `03 Humify`: full-width `AsyncLocalStorage` `tenant-01` RBAC trace (`payroll:signoff`, `leave:approve`, `audit:export` showing `200 Allowed` and `403 Denied`) + illustrative Tax Year 2027 rows.
  - **Editorial Sections (`sections.js`):** Unboxed 4-column `#hero-metrics-strip`, 5-role `#role-lens-bar`, border-top hairline flagship rows (`01`–`04`), 3-row horizontal `#resume-tracks-grid` list, and 2-column typographic `#skills-matrix-grid` definition rows (no pill walls).
  - **Catalog (`catalog.js`), Modals (`modal.js`), Command Palette (`command-palette.js`), Terminal (`terminal.js`), Theme Picker (`theme.js`), Mobile Drawer (`mobile-nav.js`):** All updated to uniform `16px` stroke `1.5` monochrome SVG icons, zero emojis, inline `Copied` state, and strict no-op `toast.js` (ADR-004).
- **Header & Brand Assets (`index.html`, `public/favicon.svg`):**
  - Quiet `60px` header with flat mark + `Abaid Ullah`, 5 nav links (`Work`, `Registry`, `Experience`, `Resumes`, `Contact`), `Search` with `⌘`/`K` keycaps, and flat Graphite/Alabaster/Copper `public/favicon.svg` (`#141415` / `#EDEDED` / `#D48454`).

---

## 2. Active / In-Progress Work
- None. Implementation, QA polish fixes, 26/26 E2E + hard-ban audit, and 6 screenshot inspections are complete; ready for final commit, push, and live Render check.

---

## 3. Resolved Issues & Remaining Known Notes
### Resolved on 2026-12-27
- Replaced old Obsidian Foundry cyan/glow/canvas styling with Editorial Graphite & Paper + Drafting Copper and `Geist` / `Geist Mono`.
- Fixed Humify RBAC trace truncation (`403 Denied` + trace steps now render full-width with zero clipping).
- Separated `#blueprint-invariants` invariant and fixture note onto distinct block rows and spanned `#blueprint-actions` top hairline full card width.
- Rebalanced Litho flagship row so all 5 action buttons fit on one row at `1440px`.
- Previous fixes retained: `kanagawa` mismatch resolved, `marketplace.lithomd.tech` (404) replaced with `https://lithomd.tech/marketplace` (200), and private repos guarded from dead 404 links.

### Known Notes
1. **No Package Test Script / Linter:** `package.json` ships `dev`, `build`, and `preview`; automated verification runs via headless Chrome CDP script outside the repo.
2. **Windows-Only Resume Generator:** [`scripts/build_ats_resume.js`](scripts/build_ats_resume.js) hardcodes the Windows Edge executable path when regenerating PDFs locally.
3. **Private Source Repos:** `Abaidullah9/SplitWise`, `Abaidullah9/HomeLedger-Mobile`, and `Abaidullah9/Bitenow` remain private on GitHub; walkthrough requests route to `#contact`.

---

## 4. Build & Verification Status
- **`pnpm run build` (`vite v6.4.6`):** **PASS** (`2026-12-27`, built in `234ms`, exit `0`):
  - `dist/index.html`: `37.55 kB` (gzip `7.84 kB`)
  - `dist/assets/index-B3rAwT70.css`: `61.46 kB` (gzip `11.21 kB`)
  - `dist/assets/index-DoZjLVix.js`: `117.34 kB` (gzip `32.89 kB`)
- **Static Hard-Ban Audit:** **0 hits** across `index.html`, CSS, JS, `projects.js`, and `favicon.svg`.
- **Headless Chrome E2E & Visual QA:** **26/26 PASS**, `0` console/page/log errors, `0` horizontal overflow at `1440/1024/768/390/360`, and 6 screenshots visually approved (see [`TESTING.md`](TESTING.md)).
