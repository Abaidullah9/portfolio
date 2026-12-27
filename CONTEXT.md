# CONTEXT.md — Live Project Handoff State

> **Last Verified:** 2026-12-27  
> **Live URL:** https://abaid-ullah-portfolio.onrender.com/

---

## 1. Currently Completed — Obsidian Foundry Portfolio Overhaul
- **Visual System ([`src/styles/litho-design-system.css`](src/styles/litho-design-system.css)):**
  - Rebuilt with the **Obsidian Foundry / Precision Engineering Monograph** design system (97,681 bytes, 573/573 balanced braces).
  - Typography: `Bricolage Grotesque` (display), `Plus Jakarta Sans` (body), and `JetBrains Mono` (tabular metrics/code) loaded with Google Fonts preconnect + `display=swap`.
  - Default `dark` palette (`#08090D` canvas, `#0F1219` surface, `#38BDF8` accent, `#10B981` proof emerald) and crisp `light` palette (`#F8FAFC` / `#FFFFFF` / `#1D4ED8` / `#047857`).
  - All **10 themes synced 100%** across CSS `[data-theme]`, `theme.js`, and `terminal.js` `THEME_MAP` with WCAG AA contrast checks (`>= 4.94:1` across all 7 ink/accent/btn/proof pairs): `dark`, `light`, `tokyo-night`, `catppuccin`, `nord`, `everforest`, `retro-82`, `rose-pine`, `hackerman`, `gruvbox`. Legacy `kanagawa` mismatch is resolved.
- **Single-Source Data Registry ([`src/scripts/data/projects.js`](src/scripts/data/projects.js)):**
  - 9 ES module exports: `PROFILE_INFO`, `PROOF_METRICS`, `ROLE_TRACKS`, `RESUMES_DATA`, `ARCHITECTURE_BLUEPRINTS`, `FYP_DATA`, `INTERNSHIPS_DATA`, `CERTIFICATIONS_DATA`, `PROJECTS_DATA`.
  - **16 verified repositories** (4 featured flagships — `paysplit-ledger` and `litho-ecosystem` wide, `humify-hr` and `shop-co` normal — plus 12 catalog entries). Zero fabricated stars, forks, or unverified test counts (`testCount` strictly on PaySplit `447 tests`, Humify `380 tests`, HomeLedger `105 tests`).
  - **3 resume tracks** (`fullstack`, `ai`, `flutter`) backed by PDFs in `public/`.
  - **3 interactive architecture blueprints** (`01 PaySplit`, `02 Litho`, `03 Humify`).
  - **Live Litho marketplace URL updated** to `https://lithomd.tech/marketplace` (HTTP 200; dead `marketplace.lithomd.tech` 404 and suspended Render URL removed).
  - **3 private repositories flagged** (`repoPrivate: true` on `Abaidullah9/SplitWise`, `HomeLedger-Mobile`, `Bitenow`) so UI surfaces `Request Code` / `Private Repo · Request Access` (`#contact`) instead of dead GitHub 404 links.
- **Interactive Modules ([`src/scripts/main.js`](src/scripts/main.js) & `src/scripts/modules/`):**
  - **Hero & Live System Blueprint Inspector (`blueprint.js`, `ray-canvas.js`):** Full hero + 4-column `#hero-metrics-strip` fit above the fold at `1440x900` (`metricsBottom=745px`). Interactive SVG nodes (`0 0 560 280`), keyboard tab navigation, `#blueprint-invariants`, telemetry pills, and HiDPI ambient canvas respecting `prefers-reduced-motion` and `IntersectionObserver`.
  - **Role Lens Strip & Dynamic Sections (`sections.js`):** 5 target-role filters (`all`, `backend`, `fullstack`, `ai-systems`, `mobile`) highlighting `.is-role-match` cards, syncing `#catalog`, and updating `#role-lens-resume-cta`.
  - **16-Project Systems Registry (`catalog.js`):** Search, sort (`featured`, `updated`, `name`, `complexity`), category pills (`all`, `fullstack`, `backend`, `systems`, `ai`, `mobile` + virtual `ai-systems`), Cards Grid, and keyboard-navigable Split View.
  - **Multi-Track Resume, Project Deep-Dive & Credential Lightbox Modals (`modal.js`):** Lazy-loaded iframe PDF viewer switching cleanly between `fullstack`, `ai`, and `flutter` tracks; XSS-escaped specs; focus restore and ref-counted scroll lock.
  - **Global `⌘K` / `Ctrl+K` Command Palette (`command-palette.js`):** Searches sections, 16 projects, 3 CV tracks, inline email copy, and 10 themes with full Arrow/Enter/Escape navigation.
  - **CLI Terminal (`terminal.js`):** Classic commands plus `paysplit`, `litho`, `humify`, `cv --fullstack`, `cv --ai`, `cv --flutter`, `stats`, `hire`, synced 10-theme switcher, command history, and mobile quick chips.
  - **Zero Toasts (ADR-004):** `toast.js` remains a strict no-op; `[data-copy]` buttons render inline `Copied ✓` (`.is-copied`) feedback for 1800ms.
- **SEO & Metadata (`public/`):**
  - Updated `public/favicon.svg` (Obsidian Foundry mark), `public/sitemap.xml` (all 3 resume PDFs + 3 credential scans, `lastmod` `2026-12-27`), and `public/robots.txt`.

---

## 2. Active / In-Progress Work
- None. Implementation, QA fixes, headless Chrome E2E verification, and documentation updates are complete.

---

## 3. Resolved Issues & Remaining Known Gaps
### Fixed on 2026-12-27
- **Terminal Theme Sync:** Fixed legacy `kanagawa` mismatch and added `everforest` and `retro-82` across `theme.js`, `terminal.js`, and CSS.
- **Dead Marketplace Subdomain:** Replaced `marketplace.lithomd.tech` (HTTP 404) with `https://lithomd.tech/marketplace` (HTTP 200) across `index.html`, `projects.js`, and `dist/`.
- **Private GitHub Links:** Flagged `SplitWise`, `HomeLedger-Mobile`, and `Bitenow` with `repoPrivate: true` so recruiters see `Request Code` / `Private Repo · Request Access` instead of 404s.
- **UI Polish Fixes from QA:** Centered `.btn-icon` SVGs with `inline-flex`, tightened hero height so all 4 proof cards fit above the fold at `1440x900`, omitted clipped horizontal `.bp-edge-label` text where node gap `< 60px`, deduplicated test-count badges on PaySplit/Humify flagship cards, and balanced `.flagship-card--wide` columns/buttons.

### Remaining Known Notes
1. **No Package Test Script / Linter:** `package.json` only ships `dev`, `build`, and `preview` scripts. Automated QA was executed via an external headless Chrome CDP verification run (see [`TESTING.md`](TESTING.md)).
2. **Windows-Only Resume Generator:** [`scripts/build_ats_resume.js`](scripts/build_ats_resume.js) targets a hardcoded Windows Edge executable path if regenerating PDFs locally.
3. **Private Source Repos:** `Abaidullah9/SplitWise`, `Abaidullah9/HomeLedger-Mobile`, and `Abaidullah9/Bitenow` remain private on GitHub; walkthrough access is requested via `#contact`.

---

## 4. Build & Verification Status
- **`pnpm run build` (`vite v6.4.6`):** **PASS** (verified `2026-12-27`, built in `246ms`, exit `0`):
  - `dist/index.html`: `42.17 kB` (gzip `9.43 kB`)
  - `dist/assets/index-DXPCCbju.css`: `75.94 kB` (gzip `13.82 kB`)
  - `dist/assets/index-Dp-Xu8SP.js`: `119.52 kB` (gzip `35.47 kB`, sourcemap `269.36 kB`)
- **Headless Chrome E2E & Visual QA:** **PASS — 34/34 checks passed, 0 failed**, 0 console/page/log errors, 0 horizontal overflow across `1440x900`, `1024x768`, `768x1024`, `390x844`, `360x800`, and 4 full-window PNG screenshots visually reviewed (see [`TESTING.md`](TESTING.md)).

---

## 5. Prioritized Next Steps for Future Maintainers
1. **Keep External URLs Healthy:** Periodically check all 5 live deployment links and repository visibility flags in `src/scripts/data/projects.js` if any project moves public/private.
2. **Cross-Platform PDF Tooling (Optional):** Parameterize the headless browser path in `scripts/build_ats_resume.js` if rebuilding resumes on Linux/macOS.
3. **CI Smoke Check (Optional):** Promote the CDP E2E script to a committed Playwright workflow if continuous regression testing on PRs is desired later.
