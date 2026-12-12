# ARCHITECTURE.md — System Architecture, File Map & Setup

## 1. High-Level System Architecture
This project is a **zero-backend, static client-side web application** built with Vite.
- At **build time**, Vite bundles [`index.html`](index.html), [`src/styles/litho-design-system.css`](src/styles/litho-design-system.css), and the ES module graph rooted at [`src/scripts/main.js`](src/scripts/main.js), copying static assets from `public/` into `dist/`.
- At **runtime**, the browser executes pure client-side DOM rendering, canvas animation, modal overlays, and theme switching without any API server.
- **Offline Tooling (`scripts/build_ats_resume.js`):** A standalone Node.js script generates `scripts/resume_preview.html` and invokes Microsoft Edge headless (`--print-to-pdf`) to produce [`public/Abaid_Ullah_Resume.pdf`](public/Abaid_Ullah_Resume.pdf).

---

## 2. Directory & File Map (Tracked Files)
```text
.
├── .cursorrules                     # Cursor AI rules pointing to AGENTS.md
├── .gitignore                       # Ignores node_modules/, dist/, .DS_Store, *.log
├── AGENTS.md                        # Mandatory AI coding agent entry instructions
├── ARCHITECTURE.md                  # This file
├── CLAUDE.md                        # Claude AI entry pointer to AGENTS.md
├── CONTEXT.md                       # Live project state, known issues, next steps
├── DECISIONS.md                     # Architectural Decision Records (ADRs)
├── DESIGN.md                        # UX flows, schemas, state, module contracts
├── PROBLEM.md                       # Problem statement, scope, constraints
├── README.md                        # Project overview, quickstart, doc links
├── TESTING.md                       # Build checks, coverage gaps, manual checklists
├── index.html                       # Single-page entry HTML & section markup
├── package.json                     # Vite scripts & devDependencies
├── package-lock.json                # Locked npm dependency tree
├── render.yaml                      # Render static site Blueprint config
├── vercel.json                      # Vercel build & security headers config
├── vite.config.js                   # Vite config (root '.', port 3000, outDir 'dist')
├── public/                          # Static assets served at '/'
│   ├── Abaid_Ullah_Resume.pdf       # Pre-generated ATS resume PDF
│   ├── avatar.png                   # Profile avatar asset
│   ├── favicon.svg                  # SVG favicon
│   ├── profile.png                  # Primary profile image & og:image
│   ├── robots.txt                   # Search engine crawl rules + sitemap URL
│   ├── sitemap.xml                  # Sitemap for Render deployment
│   └── credentials/                 # Verified credential proof images
│       ├── pak-angels-genai-certificate.jpg
│       ├── quaid-ventures-experience-letter.png
│       └── tracking-internship-certificate.png
├── scripts/                         # Offline build utilities
│   ├── build_ats_resume.js          # Generates HTML + prints PDF via Edge headless
│   └── resume_preview.html          # Generated HTML preview for ATS resume
└── src/
    ├── scripts/
    │   ├── main.js                  # App entry point & global DOM listeners
    │   ├── data/
    │   │   └── projects.js          # FYP, Certs, Internships, 11 Projects, Profile data
    │   └── modules/
    │       ├── catalog.js           # Search, filter, sort, Cards & Split views
    │       ├── mobile-nav.js        # Mobile slide-out drawer & resize/Esc handlers
    │       ├── modal.js             # Project, Resume PDF & Credential proof modals
    │       ├── ray-canvas.js        # 5-mode parametric <canvas> hero visualizer
    │       ├── terminal.js          # Interactive CLI emulator & mobile quick chips
    │       ├── theme.js             # 10-theme picker & localStorage persistence
    │       └── toast.js             # Intentionally disabled toast stub (no-op)
    └── styles/
        └── litho-design-system.css  # Complete design tokens, themes & responsive CSS
```

---

## 3. Runtime Data Flow
1. [`index.html`](index.html) inline `<script>` sets `html[data-theme]` from `localStorage["litho-theme"]`.
2. [`src/scripts/main.js`](src/scripts/main.js) runs on `DOMContentLoaded` and initializes:
   - `initTheme()` -> reads `THEMES`, renders theme cards, updates `html[data-theme]`.
   - `initRayCanvas()` -> reads CSS `--accent` token and runs `requestAnimationFrame` loop.
   - `initCatalog()` -> reads `PROJECTS_DATA` from [`src/scripts/data/projects.js`](src/scripts/data/projects.js), renders `#plugin-grid` and `#catalog-split`.
   - `initProjectModal()` -> binds modal backdrops and exposes `window.openProjectModal`, `window.openResumeModal`, `window.openCredentialModal`.
   - `initTerminal()` -> reads `PROJECTS_DATA`, `PROFILE_INFO`, `FYP_DATA`, `CERTIFICATIONS_DATA`, `INTERNSHIPS_DATA` to answer CLI commands.
   - `initMobileNav()` -> binds `#mobile-menu-toggle` and `#mobile-nav-drawer`.

---

## 4. External Dependencies & Deployment Services
- **Build Tooling:** `vite` (`^6.2.0`) — only npm dependency (`devDependencies`).
- **Fonts:** References `"JetBrains Mono"` / `"Inter"` / system fallbacks in CSS (`--mono`, `--sans`); no external Google Fonts `<link>` is required/loaded.
- **Hosting Targets:**
  - **Render ([`render.yaml`](render.yaml)):** Static web service (`runtime: static`, `buildCommand: npm install && npm run build`, `staticPublishPath: dist`, SPA rewrite `/* -> /index.html`).
  - **Vercel ([`vercel.json`](vercel.json)):** `buildCommand: npm run build`, `outputDirectory: dist`, `cleanUrls: true`, security headers (`X-Content-Type-Options`, `X-Frame-Options: DENY`, `X-XSS-Protection`).
- **External Live Demos Linked:** Vercel (`shop-co-rust-phi.vercel.app`, `attendance-management-system-weld.vercel.app`), Render (`litho-template-marketplace.onrender.com`), GitHub (`github.com/Abaidullah9`), LinkedIn.

---

## 5. Environment Variables
- **Runtime `.env`:** None required. No API keys or secrets are used by the client app.
- **Build Environment ([`render.yaml`](render.yaml)):**
  - `NODE_VERSION`: `20.18.0` (pins Node runtime on Render).

---

## 6. Setup, Build & Run Commands
```bash
# Install dependencies
npm install

# Start Vite dev server (http://localhost:3000)
npm run dev

# Build production bundle into dist/
npm run build

# Preview production build locally
npm run preview

# Regenerate ATS Resume PDF (Windows + Microsoft Edge required)
node scripts/build_ats_resume.js
```
