# TESTING.md — Verification, Checklists & Results

## 1. Automated Verification Status (Verified 2026-12-27)
- **Production Build:** `pnpm run build` (`vite v6.4.6`, exit `0`, built in `246ms`, zero errors/warnings):
  - `dist/index.html`: `42.17 kB` (gzip `9.43 kB`)
  - `dist/assets/index-DXPCCbju.css`: `75.94 kB` (gzip `13.82 kB`)
  - `dist/assets/index-Dp-Xu8SP.js`: `119.52 kB` (gzip `35.47 kB`, sourcemap `269.36 kB`)
- **Static & Contract Integrity:**
  - `9/9` local `public/` assets verified (`/profile.png`, `/avatar.png`, `/favicon.svg`, 3 resume PDFs, 3 `/credentials/*` scan images).
  - Exact 10 themes synced across CSS `[data-theme]`, `theme.js`, and `terminal.js` `THEME_MAP` (`0` `kanagawa` leftovers).
  - `toast.js` verified as strict no-op `showToast()` (ADR-004).
  - `marketplace.lithomd.tech` verified `0` hits across `index.html`, `src/`, and `dist/`.
  - `node --input-type=module` schema check passed for all 9 exports, 16 projects, 4 flagships, 3 blueprints, 3 resumes, 5 role tracks, 4 proof metrics, and `repoPrivate: true` flags.

---

## 2. External URL Audit (`curl` + `gh api`, 2026-12-27)
- **Live Deployments (5/5 HTTP 200):**
  - `https://paysplit-api-chi.vercel.app`
  - `https://lithomd.tech`
  - `https://lithomd.tech/marketplace` (replaces dead `marketplace.lithomd.tech` 404)
  - `https://shop-co-rust-phi.vercel.app`
  - `https://attendance-management-system-weld.vercel.app`
- **Public GitHub & Credential URLs:** `20/20` returned HTTP 200.
- **Private Repositories (3/3 confirmed `private: true` via `gh api`):**
  - `Abaidullah9/SplitWise`, `Abaidullah9/HomeLedger-Mobile`, `Abaidullah9/Bitenow`
  - `0` clickable 404 links in rendered DOM — surfaced as `Request Code` / `Private Repo · Request Access` (`#contact`).

---

## 3. Headless Chrome E2E & Responsive Verification (34/34 PASS)
Executed against `vite preview` via Node 22 WebSocket CDP + headless `/usr/bin/google-chrome-stable` (`0` console errors, `0` uncaught exceptions, `0` browser error logs):

| Area | Result | Evidence |
| :--- | :--- | :--- |
| Initial render & counts | PASS | `dark` default, 4 proof metrics, 5 role lenses, 4 flagships, 16 catalog entries, 3 resume tracks, 5/5 page `<img>` loaded |
| Hero above-the-fold & `.btn-icon` | PASS | `metricsBottom=745px` (full hero + 4 proof cards + Role Lens visible at `1440x900`); `.btn-icon` uses `inline-flex`, hero GitHub/LinkedIn SVGs centered |
| Blueprint Inspector (`01`/`02`/`03`) | PASS | Tabs switch cleanly, clicking SVG nodes updates `#blueprint-invariants`, vertical `210ms Webhook` label intact with zero clipped horizontal edge labels, PaySplit shows `Request Code` |
| Flagship bento & badges | PASS | Zero duplicate test-count badges; PaySplit & Litho tags/buttons fit cleanly; `lithomd.tech/marketplace` linked |
| Role Lens & Catalog | PASS | Role Lens updates CV CTA, `.is-role-match`, filters; search (`kafka`=2), `backend`=3, sort, and Split View (16 items + detail) toggle cleanly |
| Modals (Project / Resume / Credential) | PASS | Deep-Dive shows `Private Repo` + Escape closes; Resume switches `fullstack`/`ai`/`flutter` (`iframe.src === download.href`); Credential Lightbox loads `1024x790` |
| Command Palette & CLI Terminal | PASS | Trigger button + `Ctrl+K` (42 items → 1 for `humify`, Escape); `help`, `paysplit`, `litho`, `humify`, `cv --ai`, `stats`, `theme nord` + reload persistence + `theme light` → `dark` |
| Inline Copy (ADR-004) | PASS | `.is-copied` applied inline; `0` `.toast` elements |
| Responsive zero-overflow | PASS | `1440x900` (`1425<=1440`), `1024x768` (`1009<=1024`), `768x1024` (`768<=768`), `390x844` (`390<=390`), `360x800` (`360<=360`) |
| Visual screenshot inspection | PASS | 4 full-window PNGs inspected via vision (desktop dark hero + blueprint, desktop dark bento + catalog, desktop light hero + flagship, mobile `390px` dark layout) |

---

## 4. Known Test Tooling Gaps
- `package.json` currently exposes only `dev`, `build`, and `preview`; no committed unit test runner (`vitest`/`jest`), linter, or CI Playwright workflow is configured in the repository.

---

## 5. Quick Manual Smoke Checklist
1. Load `/` — confirm no FOUC, full hero + 4 metrics fit above the fold on desktop, and no console errors.
2. Cycle Blueprint tabs (`01`, `02`, `03`) and click SVG nodes to inspect invariants.
3. Click a Role Lens pill (`AI & Compilers`, `Flutter & Mobile`) and confirm `#role-lens-resume-cta` updates to the matching CV track.
4. Press `⌘K` / `Ctrl+K`, search `humify`, open Deep-Dive modal, and close with `Escape`.
5. Open Resume modal and switch across `Full-Stack`, `AI & Systems`, and `Flutter` tabs.
6. Run `paysplit`, `cv --ai`, `stats`, and `theme nord` inside `#terminal`; reload and verify persistence.
7. On mobile (`360px`/`390px`), confirm zero horizontal overflow, clean drawer navigation, and readable terminal quick chips.
