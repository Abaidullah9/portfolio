# CONTEXT.md — Live Project Handoff State

> **Last Verified:** 2026-12-31  
> **Live URL:** https://abaid-ullah-portfolio.onrender.com/

---

## 1. Currently Completed — Scroll-Driven WebGL2 Story & Curved 3D Dossier Deck
- **Act 1 — WebGL2 Light-Fibre Scroll Story ([`src/scripts/modules/fibre-stage.js`](src/scripts/modules/fibre-stage.js)):**
  - Full-viewport sticky stage (`#story-track` → `#story-stage`) driven by bidirectional smoothed scroll (`95ms` exponential follow) mapped piecewise-linearly (`s → τ`) through monotone cubic (Fritsch–Carlson) keyframe tracks.
  - Pure GLSL ES 3.00 pipeline (zero external media, zero extra runtime dependencies): instanced 96-segment strands with DoF blur + alpha conservation, 2-level separable 9-tap Gaussian bloom (`1/4` + `1/8` res), exponential tone curve (`1 - exp(-c*0.95)`), anti-banding dither, automatic `RGBA16F` → `RGBA8` FBO fallback, `webglcontextlost` handling, CSS/SVG fallback artwork, and `IntersectionObserver` + `visibilitychange` loop pausing.
  - **3 continuous zero-gap vertical-reel beats (`trackH: 2610px`, `allStopsOk: true` across `p = 0.0 → 1.0`):**
    1. `Beat 0 (Hero)`: 300-strand gold fibre fan, drifting bokeh, and wall beads framing identity pill, headline (`Building reliable web, mobile & AI apps`), CTAs, and proof strip.
    2. `Beat 1 (Projects)`: Frameless editorial spotlight over the 72-angle woven hourglass (`Clean architecture, tested end to end.`) summarizing PaySplit, Humify HR, Shop.co, and Litho with direct actions (`Try live demos`, `Browse projects`).
    3. `Beat 2 (Demos)`: 3D perspective-tilted (`38° → 0°`) Interactive Engineering Workbench (`#blueprint-card`: `01 PaySplit`, `02 Litho`, `03 Humify`) rising smoothly beneath the braided Catmull-Rom satin tube and 720-strand radial iris.
  - Includes minimal 3-dot `#story-chapter-rail` (`Intro`, `Projects`, `Demos`; Skip button removed), **automatic beat-to-beat scroll advance** (`wheel`, `touchstart`/`touchend` swipe, `Arrow`/`Page` keys smoothly stepping `Intro → Projects → Demos → #showcase`, then releasing into normal free scrolling below, with scrollable-card & modal guards), fast wall-clock scramble typography (`0.011s/glyph`), and full `prefers-reduced-motion: reduce` static stacked fallback. Removed the old floating `930+` proof card (`#story-beat-proof`).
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
- **`pnpm run build` (`vite v6.4.6`):** **PASS** (`2026-12-31`, built in `394ms`, exit `0`):
  - `dist/index.html`: `47.87 kB` (gzip `10.19 kB`)
  - `dist/assets/index-BgKSekx9.css`: `91.19 kB` (gzip `16.89 kB`)
  - `dist/assets/index-C_RXZGVC.js`: `176.36 kB` (gzip `52.05 kB`)
- **Copy Refresh & 11-Stop Scroll QA:** `allStopsOk: true` (`maxOp: 1` at `p = 0.0..1.0`), `revHero: 1`, `overflow: false` across all 6 viewports (`1440/1024/768/414/375/320`), `0` console/page/network errors; simplified full-stack/mobile/AI copy verified visually on desktop & mobile (see [`TESTING.md`](TESTING.md)).
