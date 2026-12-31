# CONTEXT.md — Live Project Handoff State

> **Last Verified:** 2026-12-31  
> **Live URL:** https://abaid-ullah-portfolio.onrender.com/

---

## 1. Currently Completed — Scroll-Driven WebGL2 Story & Curved 3D Dossier Deck
- **Act 1 — WebGL2 Light-Fibre Scroll Story ([`src/scripts/modules/fibre-stage.js`](src/scripts/modules/fibre-stage.js)):**
  - Full-viewport sticky stage (`#story-track` → `#story-stage`) driven by bidirectional smoothed scroll (`95ms` exponential follow) mapped piecewise-linearly (`s → τ`) through monotone cubic (Fritsch–Carlson) keyframe tracks.
  - Pure GLSL ES 3.00 pipeline (zero external media, zero extra runtime dependencies): instanced 96-segment strands with DoF blur + alpha conservation, 2-level separable 9-tap Gaussian bloom (`1/4` + `1/8` res), exponential tone curve (`1 - exp(-c*0.95)`), anti-banding dither, automatic `RGBA16F` → `RGBA8` FBO fallback, `webglcontextlost` handling, CSS/SVG fallback artwork, and `IntersectionObserver` + `visibilitychange` loop pausing.
  - **4 choreographed beats:**
    1. `Beat 0 (Hero)`: 300-strand gold fibre fan + drifting bokeh + wall beads, crisp `Geist` H1 (`Ledgers, compilers, and production APIs`), ivory/gold CTA pill + frosted resume pill, and `#hero-metrics-strip`.
    2. `Beat 1 (Proof)`: Push-in node stem → 460-strand brush framing `930+ automated tests. Four live deployments.`
    3. `Beat 2 (Litho)`: 250-strand horn twisting into a 72-angle woven hourglass framing `Markdown to LaTeX, lossless round-trip.`
    4. `Beat 3 (Workbench)`: Braided Catmull-Rom satin tube opening into a 720-strand radial iris behind the 3D perspective-tilted (`48° → 0°`) rising Interactive Engineering Workbench (`#blueprint-card`: `01 PaySplit`, `02 Litho`, `03 Humify`).
  - Includes right-edge (desktop) / bottom-pill (mobile) `#story-chapter-rail` with 4 beat jump buttons + `Skip` anchor to `#showcase`, fast wall-clock scramble typography (`0.011s/glyph`), and full `prefers-reduced-motion: reduce` static stacked fallback.
- **Act 2 — Curved 3D Interactive Project Dossier Shelf ([`src/scripts/modules/project-deck.js`](src/scripts/modules/project-deck.js)):**
  - Pure CSS 3D (`perspective: 1400px`) curved arc showcasing 10 flagship/verified systems from `PROJECTS_DATA` with `3×` wraparound (`30` virtual dossiers), spring physics, `90°` center cover reveal (hiding off-center covers and active spines cleanly), pointer-fine cursor tilt, horizontal drag/wheel/button/ruler controls (`touch-action: pan-y` — never traps vertical scrolling), masked-line caption swaps, and a **WAAPI `clip-path` full-screen dossier sheet** (`#deck-sheet`).
- **Palette & Themes ([`src/styles/litho-design-system.css`](src/styles/litho-design-system.css), [`src/scripts/modules/theme.js`](src/scripts/modules/theme.js), [`public/favicon.svg`](public/favicon.svg)):**
  - First CSS rule locks `html, body { background: #0e0904; color: #f5f4f7; }` (eliminates dark-mode load flash).
  - Default `Obsidian gold` theme uses Warm Obsidian (`#0E0904`), Burnished Gold (`#E7BD64`), Highlight Ivory (`#F7E6C4`), Architectural Copper (`#E59674`), and Warm Ink (`#F5F4F7`) — **zero green proof badges**, **zero cyan**, **zero purple**.
  - All 10 synced themes update both CSS tokens and WebGL2 fibre uniforms dynamically via `document` `"themechange"` events (including bronze-copper ink fibres on light archival paper!).
- **Preserved Verified Systems & Assets:**
  - Zero edits to [`src/scripts/data/projects.js`](src/scripts/data/projects.js) (10 exports, 16 verified repos, `https://lithomd.tech/marketplace`, `repoPrivate: true` guarded links) or `public/` assets (`profile.png`, `avatar.png`, 3 ATS resume PDFs, 3 credential scans).
  - `toast.js` stays a strict no-op (ADR-004); `mailto:` contact form retained (ADR-005).

---

## 2. Active / In-Progress Work
- None. Implementation, look-and-fix visual polish across desktop (`1440×900`), light theme, and mobile (`375×812`, `320×568`), and headless Chrome QA are complete; committing and pushing to Render next.

---

## 3. Build & Verification Status
- **`pnpm run build` (`vite v6.4.6`):** **PASS** (`2026-12-31`, built in `329ms`, exit `0`):
  - `dist/index.html`: `48.65 kB` (gzip `10.33 kB`)
  - `dist/assets/index-CYkcRoys.css`: `91.32 kB` (gzip `16.91 kB`)
  - `dist/assets/index-Znhvq2d7.js`: `173.88 kB` (gzip `51.21 kB`)
- **Headless Chrome WebGL2 + 6-Viewport QA:** `0` console errors, `0` page errors, `0` failed requests, `Geist` + `Geist Mono` loaded, WebGL2 `stageAttr: "active"`, bidirectional scroll verified (Beat 0 → 1 → 2 → 3 → reverse to Beat 0), Workbench balanced (`DR − CR = 0.00`), 3D deck + WAAPI `#deck-sheet` verified, `badge-proof` rendered warm copper (`rgb(229, 150, 116)` — zero green), `overflow: false` across all 6 viewports (`1440/1024/768/414/375/320`), and `prefers-reduced-motion: reduce` verified (see [`TESTING.md`](TESTING.md)).
