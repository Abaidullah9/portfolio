# TESTING.md — Verification, Hard-Ban Audit & Results

## 1. Production Build (Verified 2026-12-27)
- **Command:** `pnpm run build` (`vite v6.4.6`, exit `0`, built in `234ms`, zero errors/warnings):
  - `dist/index.html`: `37.55 kB` (gzip `7.84 kB`)
  - `dist/assets/index-B3rAwT70.css`: `61.46 kB` (gzip `11.21 kB`)
  - `dist/assets/index-DoZjLVix.js`: `117.34 kB` (gzip `32.89 kB`)

---

## 2. Static Hard-Ban & Contract Audit (`0` hits)
Verified across `index.html`, `src/styles/litho-design-system.css`, `src/scripts/main.js`, `src/scripts/modules/*`, `src/scripts/data/projects.js`, and `public/favicon.svg`:
- Zero banned colors (`#38BDF8`, `#08090D`, `#000000`), gradients, glows, `hero-ray-canvas`, `<canvas>` elements, `transition: all`, `hover:scale`, `uppercase`, `Bricolage`/`Plus Jakarta`/`JetBrains`/`Inter`, font weights `700`–`900`, `kanagawa`, `marketplace.lithomd.tech`, hype words, or emojis.
- Exact 10 themes synced across CSS `[data-theme]`, `theme.js`, and `terminal.js` `THEME_MAP` (WCAG AA `>= 4.67:1`).
- `toast.js` verified as strict no-op `showToast()` (ADR-004).
- All 3 PaySplit `WORKBENCH_DATA` modes (`equal`, `shares`, `exact`) verified: `sum(allocations.minor) === 480000`, `sum(drMinor) - sum(crMinor) === 0`.
- `9/9` local `public/` assets verified.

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
| Images & Responsive | PASS | `5/5` above-fold/key `<img>` loaded; zero horizontal overflow at `1440`, `1024`, `768`, `390`, `360` |
| Visual screenshots (6 PNGs) | PASS | Inspected desktop dark hero + PaySplit workbench, dark flagship rows, light hero + flagship, mobile `390px` dark, Litho proof paper, and Humify RBAC trace |

---

## 4. External URL Audit (Verified 2026-12-27)
- **Live Deployments (5/5 HTTP 200):** `paysplit-api-chi.vercel.app`, `lithomd.tech`, `lithomd.tech/marketplace`, `shop-co-rust-phi.vercel.app`, `attendance-management-system-weld.vercel.app`.
- **Public GitHub & Credential URLs:** `20/20` returned HTTP 200.
- **Private GitHub Repos (3/3 confirmed `private: true` via `gh api`):** `Abaidullah9/SplitWise`, `HomeLedger-Mobile`, `Bitenow` — `0` clickable 404 links in rendered DOM.

---

## 5. Known Test Tooling Gaps
- `package.json` ships only `dev`, `build`, and `preview`; no committed unit test runner, linter, or CI Playwright workflow is configured in the repository.
