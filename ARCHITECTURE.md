# ARCHITECTURE.md — System Architecture, File Map & Setup

## 1. High-Level System Architecture
This portfolio is a **zero-backend, zero-framework static client-side application** bundled with Vite (`v6.4.6`).
- At **build time**, Vite bundles [`index.html`](index.html), [`src/styles/litho-design-system.css`](src/styles/litho-design-system.css), and the ES6 module graph rooted at [`src/scripts/main.js`](src/scripts/main.js), copying static assets from `public/` into `dist/`.
- At **runtime**, the browser executes pure ES6 DOM rendering, interactive SVG blueprint inspection, HiDPI canvas ambience, command-palette navigation, modal overlays, and theme switching with zero API dependencies.
- **Offline Resume Utility (`scripts/build_ats_resume.js`):** Standalone Node.js script generating `scripts/resume_preview.html` and printing PDF via Windows Microsoft Edge headless (`--print-to-pdf`).

---

## 2. Directory & File Map
```text
.
├── .cursorrules                     # Cursor AI rules pointing to AGENTS.md
├── .gitignore                       # Ignores node_modules/, dist/, .DS_Store, *.log
├── AGENTS.md                        # Mandatory AI coding agent entry instructions
├── ARCHITECTURE.md                  # This file
├── CLAUDE.md                        # Claude AI entry pointer to AGENTS.md
├── CONTEXT.md                       # Live state, resolved issues, build metrics
├── DECISIONS.md                     # Architectural Decision Records (ADR-001..011)
├── DESIGN.md                        # UX flows, schemas, state, module contracts
├── PROBLEM.md                       # Problem statement, scope, constraints
├── README.md                        # Project overview & quickstart
├── TESTING.md                       # Build metrics, 34/34 E2E results, URL audit
├── index.html                       # Semantic Obsidian Foundry markup (89 unique IDs)
├── package.json                     # Vite scripts & devDependencies
├── package-lock.json                # Locked npm tree
├── pnpm-lock.yaml                   # Locked pnpm tree
├── pnpm-workspace.yaml              # pnpm workspace config
├── render.yaml                      # Render static site Blueprint config
├── vercel.json                      # Vercel build & security headers config
├── vite.config.js                   # Vite config (root '.', port 3000, outDir 'dist')
├── public/                          # Static assets served at '/'
│   ├── Abaid_Ullah_Resume.pdf       # Full-Stack & Backend ATS resume PDF
│   ├── Abaid_Ullah_AI_Resume.pdf    # AI & Systems ATS resume PDF
│   ├── Abaid_Ullah_Flutter_Resume.pdf # Flutter & Mobile ATS resume PDF
│   ├── avatar.png                   # Contact avatar asset (lazy-loaded)
│   ├── favicon.svg                  # Obsidian Foundry geometric SVG favicon
│   ├── profile.png                  # Hero portrait & og:image / apple-touch-icon
│   ├── robots.txt                   # Crawl rules + sitemap pointer
│   ├── sitemap.xml                  # Sitemap (/, 3 PDFs, 3 credentials; 2026-12-27)
│   └── credentials/                 # Verified credential proof scans
│       ├── pak-angels-genai-certificate.jpg
│       ├── quaid-ventures-experience-letter.png
│       └── tracking-internship-certificate.png
├── scripts/
│   ├── build_ats_resume.js          # Windows headless Edge HTML-to-PDF generator
│   └── resume_preview.html          # Generated HTML preview for ATS resume
└── src/
    ├── scripts/
    │   ├── main.js                  # App entry orchestrator, [data-copy], contact form
    │   ├── data/
    │   │   └── projects.js          # Single source of truth (9 exports, 16 projects)
    │   └── modules/
    │       ├── blueprint.js         # Interactive Live System Blueprint SVG inspector
    │       ├── catalog.js           # 16-project search, filter, sort, Cards & Split
    │       ├── command-palette.js   # Global Cmd/Ctrl+K searchable command palette
    │       ├── dom-utils.js         # escapeHtml, safeUrl, clipboard, scroll lock
    │       ├── mobile-nav.js        # Mobile slide-out drawer & resize/Escape guards
    │       ├── modal.js             # Project, Multi-Track Resume & Credential modals
    │       ├── ray-canvas.js        # Ambient HiDPI canvas behind #blueprint-card
    │       ├── sections.js          # Dynamic renderer for metrics, roles, flagships, etc.
    │       ├── terminal.js          # Interactive CLI emulator & quick-command chips
    │       ├── theme.js             # 10-theme picker, localStorage & themechange event
    │       └── toast.js             # Strict no-op stub (ADR-004)
    └── styles/
        └── litho-design-system.css  # Obsidian Foundry tokens, 10 themes & responsive CSS
```

---

## 3. Runtime Initialization Flow
1. [`index.html`](index.html) inline `<script>` reads `localStorage["litho-theme"]` and sets `html[data-theme]` synchronously before first paint.
2. [`src/scripts/main.js`](src/scripts/main.js) initializes on `DOMContentLoaded`:
   - `initTheme()` → applies active theme, updates `<meta name="theme-color">`, renders 10 swatches, emits `themechange`.
   - `initRayCanvas()` → reads `--accent`, `--accent-2`, `--proof`; reacts to pointer and `themechange`; pauses offscreen or under `prefers-reduced-motion`.
   - `initBlueprint()` → renders `01 PaySplit`, `02 Litho`, `03 Humify` interactive SVG blueprints (`0 0 560 280`).
   - `initSections()` → populates `#hero-metrics-strip`, `#role-lens-bar`, `#flagship-grid`, `#fyp-ownership-grid`, `#fyp-team-grid`, `#experience-timeline`, `#verified-credentials-grid`, `#resume-tracks-grid`, and `#skills-matrix-grid`.
   - `initCatalog()` → populates `#plugin-grid` & `#catalog-split` from all 16 `PROJECTS_DATA` entries.
   - `initProjectModal()` → registers `window.openProjectModal`, `window.openResumeModal`, `window.openCredentialModal` (and close counterparts).
   - `initCommandPalette()` → binds `⌘K` / `Ctrl+K` and `#cmdk-open-btn`.
   - `initTerminal()` → binds `#terminal-form`, command history, and `#terminal-chips`.
   - `initMobileNav()` → binds `#mobile-menu-toggle` and `#mobile-nav-drawer`.
   - Inline listeners → binds `[data-copy]` inline `Copied ✓` buttons, `[data-open-resume]`, `#contact-form` `mailto:` builder, and smooth anchor scroll.

---

## 4. External Dependencies & Hosting
- **Build Tooling:** `vite` (`^6.2.0`, resolved `6.4.6`) — sole npm devDependency; zero runtime dependencies.
- **Google Fonts:** `Bricolage Grotesque`, `Plus Jakarta Sans`, `JetBrains Mono` (preconnect + `display=swap`, clean system fallbacks).
- **Hosting Targets:**
  - **Render ([`render.yaml`](render.yaml)):** Static web service (`staticPublishPath: dist`, SPA rewrite `/* -> /index.html`, `NODE_VERSION: 20.18.0`).
  - **Vercel ([`vercel.json`](vercel.json)):** `outputDirectory: dist`, `cleanUrls: true`, security headers (`X-Content-Type-Options`, `X-Frame-Options: DENY`, `X-XSS-Protection`).
- **Live Deployments Linked (all verified HTTP 200 on 2026-12-27):**
  - `https://paysplit-api-chi.vercel.app`
  - `https://lithomd.tech`
  - `https://lithomd.tech/marketplace`
  - `https://shop-co-rust-phi.vercel.app`
  - `https://attendance-management-system-weld.vercel.app`

---

## 5. Setup, Build & Run Commands
```bash
# Install dependencies (pnpm or npm)
pnpm install

# Start Vite dev server (http://localhost:3000)
pnpm run dev

# Build production bundle into dist/
pnpm run build

# Preview production build locally
pnpm run preview

# Regenerate primary ATS Resume PDF (Windows + Microsoft Edge required)
node scripts/build_ats_resume.js
```
