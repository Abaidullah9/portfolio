# Abaid Ullah Bhatti — Software Engineering Portfolio & Systems Registry

A high-performance personal portfolio and engineering showcase designed with the visual language, technical aesthetic, and interaction patterns of the **[Litho Template Marketplace](https://litho-template-marketplace.onrender.com/Litho-Template-Marketplace/index.html)**.

[![Live Portfolio](https://img.shields.io/badge/Live_Portfolio-abaid--ullah--portfolio.onrender.com-46E3B7?style=for-the-badge&logo=render)](https://abaid-ullah-portfolio.onrender.com)
[![Render Deployment](https://img.shields.io/badge/Deploy-Render-46E3B7?style=flat&logo=render)](https://render.com)
[![Vercel Deployment](https://img.shields.io/badge/Deploy-Vercel-black?style=flat&logo=vercel)](https://vercel.com)

---

## 🤖 AI Agent & Developer Documentation

If you are an AI coding agent or contributor onboarding onto this repository, start with [`AGENTS.md`](AGENTS.md) and review the complete handoff suite:

- [`AGENTS.md`](AGENTS.md) — Mandatory agent entry rules, conventions, and constraints (also referenced by [`CLAUDE.md`](CLAUDE.md) and [`.cursorrules`](.cursorrules))
- [`CONTEXT.md`](CONTEXT.md) — Live handoff state, recent changes, known discrepancies, and next steps
- [`PROBLEM.md`](PROBLEM.md) — Problem statement, target users, scope, constraints, and edge cases
- [`DESIGN.md`](DESIGN.md) — UX flows, data schemas, state management, and module contracts
- [`ARCHITECTURE.md`](ARCHITECTURE.md) — System architecture, directory map, runtime data flow, and build setup
- [`DECISIONS.md`](DECISIONS.md) — Architectural Decision Records (ADRs)
- [`TESTING.md`](TESTING.md) — Build verification, test gaps, and desktop/mobile verification checklists

---

## 🌐 Live Portfolio & Flagship Deployments

- **Live Portfolio Website:** **[https://abaid-ullah-portfolio.onrender.com](https://abaid-ullah-portfolio.onrender.com)**
- **Shop.co (Full-Stack E-Commerce):** **[https://shop-co-rust-phi.vercel.app/](https://shop-co-rust-phi.vercel.app/)**
- **Litho Template Marketplace (FYP):** **[https://litho-template-marketplace.onrender.com/Litho-Template-Marketplace/index.html](https://litho-template-marketplace.onrender.com/Litho-Template-Marketplace/index.html)**
- **Attendance Management System (AMS):** **[https://attendance-management-system-weld.vercel.app/](https://attendance-management-system-weld.vercel.app/)**

---

## 🎨 Key Features

- **Litho Design System:** Monospace typography, crisp `1px solid var(--line)` borders, high-contrast palettes, and mobile-first responsive breakpoints (`1024px`, `860px`, `768px`, `480px`, `360px`).
- **10 Switchable Color Themes:** `dark`, `light`, `tokyo-night`, `catppuccin`, `nord`, `everforest`, `retro-82`, `rose-pine`, `hackerman`, and `gruvbox` persisted in `localStorage` with FOUC prevention.
- **Interactive Parametric Ray Visualizer:** Live `<canvas>` waveform generator (`RAY 01/05` through `RAY 05/05`) with click-to-cycle modes (`HARMONIC`, `VORTEX`, `LATTICE`, `QUANTUM`, `NEURAL`).
- **Dual Catalog Browsing Modes:** Cards Grid and Split View (with `ArrowUp`/`ArrowDown`/`Enter` keyboard navigation and `Ctrl/Cmd+K` search) across all 11 GitHub repositories in [`src/scripts/data/projects.js`](src/scripts/data/projects.js).
- **Modals & Credential Verification:** Project Architecture deep-dive modal, interactive ATS Resume PDF viewer, and verified Experience Letter / Certificate proof viewer.
- **Interactive Developer Terminal:** Built-in CLI emulator (`help`, `cat fyp`, `cat resume`, `certs`, `internships`, `projects --live`, `skills`, `contact`, `theme <name>`, `clear`) with one-tap mobile quick-command chips.

---

## 📁 Directory Overview

```text
├── index.html                  # Main single-page entry & sections
├── public/                     # Static assets (resume PDF, profile images, credentials/, robots.txt, sitemap.xml)
├── scripts/                    # Offline ATS Resume HTML-to-PDF generator (build_ats_resume.js)
├── src/
│   ├── scripts/
│   │   ├── main.js             # Entry point orchestrating all modules
│   │   ├── data/projects.js    # Single source of truth for FYP, certs, internships & 11 projects
│   │   └── modules/            # catalog, mobile-nav, modal, ray-canvas, terminal, theme, toast
│   └── styles/
│       └── litho-design-system.css
├── render.yaml                 # Render static site Blueprint
├── vercel.json                 # Vercel build & security headers
└── vite.config.js              # Vite configuration (port 3000, dist/ output)
```

---

## 🚀 Quickstart

### Prerequisites
- Node.js (v18+; Render Blueprint uses `20.18.0`)
- npm

### Commands
```bash
# 1. Install dependencies
npm install

# 2. Run local dev server (http://localhost:3000)
npm run dev

# 3. Build production bundle into dist/
npm run build

# 4. Preview production build locally
npm run preview
```

To regenerate [`public/Abaid_Ullah_Resume.pdf`](public/Abaid_Ullah_Resume.pdf) on Windows (requires Microsoft Edge):
```bash
node scripts/build_ats_resume.js
```

---

## 👤 Profile & Credentials

- **Name:** Abaid Ullah Bhatti
- **Education:** University of Engineering and Technology (UET), Lahore — BS Computer Science (2023 – 2027, CGPA `3.351 / 4.00`)
- **Email:** [abaidullah99999@gmail.com](mailto:abaidullah99999@gmail.com)
- **Phone:** +92-327-9399269
- **Portfolio:** [https://abaid-ullah-portfolio.onrender.com](https://abaid-ullah-portfolio.onrender.com)
- **LinkedIn:** [linkedin.com/in/abaidullah-bhatti-579b98290](https://www.linkedin.com/in/abaidullah-bhatti-579b98290)
- **GitHub:** [github.com/Abaidullah9](https://github.com/Abaidullah9)
