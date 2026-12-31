# TESTING.md — Verification, WebGL2 & Multi-Viewport QA Results

## 1. Production Build (Verified 2026-12-31)
- **Command:** `pnpm run build` (`vite v6.4.6`, exit `0`, built in `394ms`, zero errors/warnings):
  - `dist/index.html`: `47.87 kB` (gzip `10.19 kB`)
  - `dist/assets/index-BgKSekx9.css`: `91.19 kB` (gzip `16.89 kB`)
  - `dist/assets/index-C_RXZGVC.js`: `176.36 kB` (gzip `52.05 kB`)

### Simplified Copy & 11-Stop Scroll QA (`qa_zero_gap.mjs`)
- Hero (`Building reliable web, mobile & AI apps`) and Beat 1 (`Clean architecture, tested end to end.`) verified visually on `1440×900` and `375×812`.
- `proofGone: true`, `trackH: 2610`, `chapterCount: 3`, `allStopsOk: true` (`maxOp: 1` at `p = 0.0..1.0`), `revHero: 1`, `overflow: false` across all 6 viewports (`1440/1024/768/414/375/320`), `consoleErrors: []`, `pageErrors: []`, `failedRequests: []`.

### Automatic Beat-to-Beat Scroll Advance QA (`qa_autoscroll.mjs`)
- `skipGone: true` (`.chapter-skip` removed; 3 symmetrical dots verified visually on `1440×900` & `375×812`)
- Real CDP `mouseWheel` down sequence: `0 → 821` (`lithoOp: 1`) → `1642` (`wbOp: 1`) → `2546` (`showcaseTop: 64`) → `2796` (`+250px` free scroll inside `#showcase`)
- Reverse wheel up sequence: `1642 → 821` (`lithoOp: 1`) → `0` (`heroOp: 1`)
- `mobileOverflow: false`, `consoleErrors: []`, `pageErrors: []`, `failedRequests: []`

---

## 2. Zero-Gap 11-Stop Scroll Sweep (Verified 2026-12-31)
Executed via Node WebSocket CDP + headless `google-chrome-stable` (`qa_zero_gap.mjs`):
- `proofGone: true` (`#story-beat-proof` completely removed)
- `trackH: 2610` (`290dvh` desktop / `260dvh` mobile; tightened from `4302px`)
- `chapterCount: 3` (`Intro`, `Litho`, `Workbench` + `Skip`)
- `allStopsOk: true` — `maxOp: 1` at **every** stop `p ∈ {0.0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1.0}` (`revHero: 1` on reverse scroll)
- `overflow: false` across all 6 viewports (`1440×900`, `1024×768`, `768×1024`, `414×896`, `375×812`, `320×568`)
- `consoleErrors: []`, `pageErrors: []`, `failedRequests: []`
- Visually inspected `desktop-p00-hero.png`, `desktop-p30-handoff.png`, `desktop-p50-litho.png`, `desktop-p70-handoff.png`, `desktop-p90-workbench.png`, `mobile-375-p50-litho.png`, and `mobile-375-p95-workbench.png`: frameless radial backdrop shows zero box edge over the hourglass, vertical-reel handoffs avoid both empty gaps and double-exposed text.

---

## 2. Headless Chrome WebGL2, Interaction & Responsive QA (2026-12-31)
Executed via Node WebSocket CDP + headless `google-chrome-stable` (SwiftShader WebGL2) against `vite preview`:

| Area | Result | Evidence |
| :--- | :--- | :--- |
| Runtime cleanliness | PASS | `consoleErrors: []`, `pageErrors: []`, `failedRequests: []` |
| Fonts & anti-flash | PASS | `Geist` + `Geist Mono` loaded; `bodyBg: rgb(14, 9, 4)`; early-load shot confirmed zero white flash |
| WebGL2 fibre story | PASS | `stageAttr: "active"`, `canvasSize: [1425, 900]`, `trackHeight: 4302`, Beats 0→1→2→3 all reach `opacity: 1` |
| Reverse scroll | PASS | Scrolling back to `y=0` cleanly restored `heroOpacity: 1` and `wbOpacity: 0` |
| Interactive Workbench | PASS | PaySplit `Shares` balances `DR − CR = 0.00`; Litho renders `.litho-paper-sheet`; Humify renders `tenant-01` RBAC trace |
| Curved 3D Dossier Deck | PASS | `deckBefore: "PaySplit Ledger"` → next `Litho Publishing Ecosystem`; WAAPI `clip-path` `#deck-sheet` opened & closed on `Escape` |
| Zero green proof badges | PASS | `getComputedStyle(document.querySelector('.badge-proof')).color` → `rgb(229, 150, 116)` (warm copper) |
| Theme sync | PASS | `terminal` `theme light` flipped stage & hero cleanly to warm archival paper with bronze-copper silk fibres |
| Modals & Catalog | PASS | Resume modal serves `/Abaid_Ullah_AI_Resume.pdf`; Catalog split view opens cleanly |
| Responsive (6 viewports) | PASS | `overflow: false` at `1440×900`, `1024×768`, `768×1024`, `414×896`, `375×812`, `320×568` |
| Reduced motion | PASS | `prefers-reduced-motion: reduce` rendered `heroVisible: "visible"`, `wbVisible: "visible"`, unpinned `trackHeight: 1347` |
| Visual inspection | PASS | Inspected desktop early/Beat 0/1/2/3/3D deck/dossier sheet/experience/light hero + mobile `375×812` hero/workbench/deck + `320×568` hero |

---

## 3. Look-and-Fix Polish Applied
1. Sped up scramble decoders (`0.011s/glyph`, wall-clock elapsed) so Beat 1 & Beat 2 headlines resolve crisply without stalling on slow frames.
2. Strengthened hero scrim & Beat 3 iris eyebrow pill so all text holds strong contrast over glowing fibres on desktop and mobile.
3. Hid off-center 3D covers (`o < 0.08`) and active rear spines (`o > 0.94`) so curved spines stay razor-sharp.
4. Added mobile `<= 820px` bottom padding clearance and short-phone `@media (max-height: 660px)` framing so `375×812` workbench buttons clear the bottom chapter rail and `320×568` hero frames both CTAs cleanly.
5. Tuned `--deck-H` so the entire curved 3D shelf, caption, arrows, and CTAs fit inside one `1440×900` frame.
