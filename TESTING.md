# TESTING.md — Verification, Hard-Ban Audit & Results

## 1. Production Build (Verified 2026-12-29)
- **Command:** `pnpm run build` (`vite v6.4.6`, exit `0`, built in `231ms`, zero errors/warnings):
  - `dist/index.html`: `38.06 kB` (gzip `7.88 kB`)
  - `dist/assets/index-D00EABZf.css`: `67.48 kB` (gzip `12.44 kB`)
  - `dist/assets/index-yWYlOnNc.js`: `117.53 kB` (gzip `32.93 kB`)

---

## 2. Static, OKLCH, APCA & Hard-Ban Audit (`0` hits)
Verified across `index.html`, `src/styles/litho-design-system.css`, `src/scripts/main.js`, `src/scripts/modules/*`, `src/scripts/data/projects.js`, and `public/favicon.svg`:
- **0 raw hex literals** in component CSS selectors; **0 `vh` hits** (`100%` `dvh`); **0 banned/green proof hits** (`#38BDF8`, `#08090D`, `#000000`, `#4CC38A`, `#15803D`, `Bricolage`, `Plus Jakarta`, `JetBrains`, `hero-ray-canvas`, `transition: all`, `animate-pulse`, `kanagawa`, `marketplace.lithomd.tech`).
- **OKLCH + WCAG 2.1 + APCA 0.0.98G-4g:** `ALL PASS: true` across dark (`19/19`), light (`19/19`), and separate `prefers-contrast: more` blocks (`8/8`).
- Exact 10 themes synced across CSS `[data-theme]`, `theme.js`, and `terminal.js` `THEME_MAP`.
- `toast.js` verified as strict no-op `showToast()` (ADR-004).

---

## 3. Headless Chrome E2E & Visual QA (26/26 PASS)
Executed via Node 22 WebSocket CDP + headless Chrome against `vite preview` (`0` console errors, `0` uncaught exceptions, `0` browser error logs):

| Area | Result | Evidence |
| :--- | :--- | :--- |
| Typography & anti-slop DOM | PASS | Only `Geist` + `Geist Mono` loaded; `0` visible text at weight `>= 700`; `0` uppercase; `0` `<canvas>`; `60px` header; 5 nav links; H1 `Ledgers, compilers, and production APIs` |
| PaySplit workbench (`01`) | PASS | `Equal` / `Shares` / `Exact` all balance strictly `4,800.00 / 4,800.00` (`DR − CR = 0.00`); invariant & fixture note separated; `Request code` (`#contact`) with zero 404 link |
| Litho workbench (`02`) | PASS | `UET thesis` / `IEEE paper` update Markdown source & crisp `rgb(250,250,250)` LaTeX proof paper; links to `lithomd.tech` & `lithomd.tech/marketplace` |
| Humify workbench (`03`) | PASS | Full-width untruncated `tenant-01` `AsyncLocalStorage` trace; `200 Allowed` & muted red `403 Denied` distinct; full-width `#blueprint-actions` top hairline |
| Editorial flagship rows (`01`–`04`) | PASS | Border-top hairline rows with `01`–`04` tabular index; Litho's 5 action buttons fit on one row at `1440px` |
| Role Lens & Catalog | PASS | Filters, `.is-role-match`, CV CTA update, search (`kafka`=2), `backend`=3, Split View (16 items), zero dead links |
| Modals, `⌘K` & Terminal | PASS | Project, Resume (3 PDFs), Credential Lightbox, `⌘K` palette, Terminal + `nord` reload persistence, inline `Copied` with zero toasts |
| Images & Responsive (6 viewports) | PASS | `0` horizontal overflow at `1440×900` (`1425<=1440`), `1024×768` (`1009<=1024`), `768×1024`, `414×896`, `375×812`, `320×568`; all mobile `375px` touch targets `>= 44px`; PaySplit `Entry` col hidden `<= 480px`; `#mobile-cmdk-open-btn` opens palette |
| Visual screenshots (6 PNGs) | PASS | Inspected `1440×900` dark & light, `768×1024` tablet dark, `375×812` mobile dark, `320×568` hero & education (`CGPA 3.351 / 4.00` in Burnished Brass, zero clipping) |

---

## 4. External URL Audit (Verified 2026-12-27)
- **Live Deployments (5/5 HTTP 200):** `paysplit-api-chi.vercel.app`, `lithomd.tech`, `lithomd.tech/marketplace`, `shop-co-rust-phi.vercel.app`, `attendance-management-system-weld.vercel.app`.
- **Public GitHub & Credential URLs:** `20/20` returned HTTP 200.
- **Private GitHub Repos (3/3 confirmed `private: true` via `gh api`):** `Abaidullah9/SplitWise`, `HomeLedger-Mobile`, `Bitenow` — `0` clickable 404 links in rendered DOM.

---

## 5. Known Test Tooling Gaps
- `package.json` ships only `dev`, `build`, and `preview`; no committed unit test runner, linter, or CI Playwright workflow is configured in the repository.
