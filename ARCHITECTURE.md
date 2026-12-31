# ARCHITECTURE.md — System Architecture, File Map & Setup

## 1. High-Level System Architecture
Zero-backend, zero-framework static client-side application bundled with Vite (`v6.4.6`).
- **Build time:** Bundles [`index.html`](index.html), [`src/styles/litho-design-system.css`](src/styles/litho-design-system.css), and the ES6 module graph rooted at [`src/scripts/main.js`](src/scripts/main.js), copying `public/` into `dist/`.
- **Runtime:** Pure client-side ES6 modules driving the interactive product workbench, 16-project registry, command palette, CLI terminal, modals, and 10-theme switcher with zero API server dependencies.
- **Offline resume tool ([`scripts/build_ats_resume.js`](scripts/build_ats_resume.js)):** Prints `scripts/resume_preview.html` via Windows headless Edge (`--print-to-pdf`).

---

## 2. Directory & File Map
```text
.
├── .cursorrules                     # Cursor AI pointer to AGENTS.md
├── .gitignore                       # Ignores node_modules/, dist/, .DS_Store, *.log
├── AGENTS.md                        # Mandatory AI coding agent entry instructions
├── ARCHITECTURE.md                  # This file
├── CLAUDE.md                        # Claude AI pointer to AGENTS.md
├── CONTEXT.md                       # Live project state & verification summary
├── DECISIONS.md                     # Architectural Decision Records (ADR-001..012)
├── DESIGN.md                        # Editorial Graphite & Paper system & contracts
├── PROBLEM.md                       # Problem statement, scope, constraints
├── README.md                        # Project overview & quickstart
├── TESTING.md                       # Build metrics, 26/26 E2E & hard-ban audit
├── index.html                       # Semantic markup (37.5 KB, 88 IDs, 0 <canvas>)
├── package.json                     # Vite scripts & devDependencies
├── package-lock.json                # Locked npm dependency tree (used by Render)
├── render.yaml                      # Render static site Blueprint config
├── vercel.json                      # Vercel build & security headers config
├── vite.config.js                   # Vite config (root '.', port 3000, outDir 'dist')
├── public/                          # Static assets served at '/'
│   ├── Abaid_Ullah_Resume.pdf       # Full-stack & backend ATS resume PDF
│   ├── Abaid_Ullah_AI_Resume.pdf    # AI & systems ATS resume PDF
│   ├── Abaid_Ullah_Flutter_Resume.pdf # Flutter & mobile ATS resume PDF
│   ├── avatar.png                   # Contact avatar asset (lazy-loaded)
│   ├── favicon.svg                  # Flat Graphite/Alabaster/Copper SVG mark
│   ├── profile.png                  # Hero portrait & og:image / apple-touch-icon
│   ├── robots.txt                   # Crawl rules + sitemap pointer
│   ├── sitemap.xml                  # Sitemap (/, 3 PDFs, 3 credentials; 2026-12-27)
│   └── credentials/                 # Verified credential proof scans
│       ├── pak-angels-genai-certificate.jpg
│       ├── quaid-ventures-experience-letter.png
│       └── tracking-internship-certificate.png
├── scripts/
│   ├── build_ats_resume.js          # Windows headless Edge HTML-to-PDF script
│   └── resume_preview.html          # Generated HTML preview for ATS resume
└── src/
    ├── scripts/
    │   ├── main.js                  # App entry orchestrator (no ray-canvas import)
    │   ├── data/
    │   │   └── projects.js          # Single source of truth (10 exports, WORKBENCH_DATA)
    │   └── modules/
    │       ├── blueprint.js         # Interactive Product Proof Workbench
    │       ├── catalog.js           # 16-project search, filter, sort, Cards & Split
    │       ├── command-palette.js   # Global Cmd/Ctrl+K command palette
    │       ├── dom-utils.js         # escapeHtml, safeUrl, ICONS, formatMinorUnits
    │       ├── fibre-stage.js       # WebGL2 light-fibre scroll story engine
    │       ├── mobile-nav.js        # Mobile slide-out drawer & resize/Escape guards
    │       ├── modal.js             # Project, Multi-Track Resume & Credential modals
    │       ├── project-deck.js      # Curved CSS 3D dossier shelf & WAAPI sheet
    │       ├── ray-canvas.js        # Intentional no-op stub (legacy canvas removed)
    │       ├── sections.js          # Dynamic renderer for editorial sections
    │       ├── terminal.js          # Interactive CLI emulator & quick chips
    │       ├── theme.js             # 10 synced themes + themechange broadcast
    │       └── toast.js             # Strict no-op stub (ADR-004)
    └── styles/
        └── litho-design-system.css  # Obsidian Gold WebGL2 & 3D CSS (10 themes)
```

---

## 3. Runtime Initialization Flow
1. [`index.html`](index.html) inline `<script>` reads `localStorage["litho-theme"]` and applies `html[data-theme]` synchronously before first paint.
2. [`src/scripts/main.js`](src/scripts/main.js) initializes on `DOMContentLoaded`:
   - `initTheme()` → applies active theme, syncs `<meta name="theme-color">` (`#141415` dark / `#FAFAFA` light), renders 10 quietened swatches, emits `themechange`.
   - `initBlueprint()` → renders **Interactive Product Proof Workbench** from `WORKBENCH_DATA` (`01 PaySplit`, `02 Litho`, `03 Humify`).
   - `initSections()` → renders `#hero-metrics-strip`, `#role-lens-bar`, editorial hairline `#flagship-grid`, `#fyp-ownership-grid`, `#fyp-team-grid`, `#experience-timeline`, `#verified-credentials-grid`, 3-row `#resume-tracks-grid`, and 2-col `#skills-matrix-grid`.
   - `initCatalog()` → renders `#plugin-grid` and `#catalog-split` from all 16 `PROJECTS_DATA` entries.
   - `initProjectModal()`, `initCommandPalette()`, `initTerminal()`, `initMobileNav()`.
   - Inline listeners → `[data-copy]` inline `Copied` state, `[data-open-resume]`, `#contact-form` `mailto:` builder, and smooth anchor scrolling.

---

## 4. External Dependencies & Hosting
- **Build Tooling:** `vite` (`^6.2.0`, resolved `6.4.6`) — sole npm devDependency; zero runtime dependencies.
- **Google Fonts:** `Geist` (`400;500;600`) and `Geist Mono` (`400;500`) with preconnect + `display=swap`.
- **Hosting Targets:**
  - **Render ([`render.yaml`](render.yaml)):** Static web service (`npm install && npm run build`, `staticPublishPath: dist`, SPA rewrite `/* -> /index.html`, `NODE_VERSION: 20.18.0`).
  - **Vercel ([`vercel.json`](vercel.json)):** `outputDirectory: dist`, `cleanUrls: true`, security headers.
- **Live Deployments Linked (all verified HTTP 200 on 2026-12-27):**
  - `https://paysplit-api-chi.vercel.app`
  - `https://lithomd.tech`
  - `https://lithomd.tech/marketplace`
  - `https://shop-co-rust-phi.vercel.app`
  - `https://attendance-management-system-weld.vercel.app`

---

## 5. Setup, Build & Run Commands
```bash
# Install dependencies (npm matches render.yaml / package-lock.json)
npm install

# Start Vite dev server (http://localhost:3000)
npm run dev

# Build production bundle into dist/
npm run build

# Preview production build locally
npm run preview

# Regenerate primary ATS Resume PDF (Windows + Microsoft Edge required)
node scripts/build_ats_resume.js
```
