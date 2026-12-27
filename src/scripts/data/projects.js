/**
 * Abaid Ullah Bhatti — Portfolio Single Source of Truth
 * Verified data synced to GitHub, UET Lahore, Resume PDFs, and live deployments (Dec 2026).
 */

export const PROFILE_INFO = {
  name: "Abaid Ullah Bhatti",
  handle: "Abaidullah9",
  location: "Lahore, Pakistan",
  email: "abaidullah99999@gmail.com",
  altEmail: "abaidullahhatti998@gmail.com",
  phone: "+92-327-9399269",
  portfolio: "https://abaid-ullah-portfolio.onrender.com",
  github: "https://github.com/Abaidullah9",
  linkedin: "https://www.linkedin.com/in/abaidullah-bhatti-579b98290",
  availability: "Available for SWE / Backend / Full-Stack Roles · Lahore / Remote",
  eyebrow: "Software Engineer · Backend, Systems & Full-Stack · UET Lahore",
  headline: "I engineer production systems that hold up under load.",
  title: "I engineer production systems that hold up under load.",
  bio: "B.S. Computer Science senior at UET Lahore (7th Semester, CGPA 3.351/4.00) and former Software Engineering Intern at Quaid Ventures / Tracking. Compiler Lead on Litho (FYP) with production delivery across PaySplit Ledger, Humify, and Shop.co.",
  education: {
    institution: "University of Engineering and Technology (UET), Lahore",
    degree: "B.S. in Computer Science (7th Semester)",
    period: "2023 – Expected 2027",
    cgpa: "3.351 / 4.00",
    honors: "Government Merit-Based Academic Scholarship (2020–2025) · Prime Minister's Merit Laptop Scheme",
    coursework: [
      "Data Structures & Algorithms",
      "Object-Oriented Programming",
      "Database Systems",
      "Operating Systems",
      "Computer Networks",
      "Compiler Construction",
      "Software Engineering"
    ]
  },
  leadership: [
    {
      role: "Event Management Coordinator",
      organization: "UET ACM Student Chapter",
      period: "2023 – Present",
      location: "Lahore, Pakistan",
      detail: "Coordinated technical workshops, coding bootcamps, and hackathons for 300+ CS students."
    },
    {
      role: "Volunteer",
      organization: "Kaar-e-Kamal Welfare",
      period: "2023 – Present",
      location: "Muridke, Pakistan",
      detail: "Community outreach, educational assistance, and youth empowerment initiatives."
    }
  ],
  skills: {
    languages: [
      "TypeScript",
      "JavaScript (ES6+)",
      "Python",
      "Dart",
      "C / C++",
      "C#",
      "SQL",
      "x86 Assembly (MASM32)"
    ],
    frontend: [
      "Next.js 16 (App Router)",
      "React 18/19",
      "Redux Toolkit",
      "Tailwind CSS",
      "Vite",
      "shadcn/ui",
      "HTML5 & CSS3"
    ],
    backend: [
      "Node.js",
      "Express 5",
      "FastAPI",
      "ASP.NET Core",
      "REST APIs",
      "Socket.IO",
      "Apache Kafka",
      "gRPC",
      "JWT / httpOnly Cookies",
      "RBAC",
      "Safepay & Stripe Webhooks"
    ],
    databases: [
      "PostgreSQL / Supabase",
      "Prisma 6/7",
      "MongoDB / Mongoose 9",
      "SQL Server",
      "Redis",
      "SQLite (Drift)",
      "Hive CE",
      "Docker",
      "Caddy TLS"
    ],
    systems: [
      "Compiler Design (AST, TAC)",
      "Flex & Bison (LALR Parser)",
      "Tectonic TeX Fork",
      "Linux / Bash",
      "GitHub Actions CI/CD",
      "Vercel Fluid Compute"
    ],
    ai: [
      "Model Context Protocol (MCP)",
      "RAG Pipelines",
      "Multi-Agent Orchestration",
      "Gemini & OpenAI APIs",
      "OpenRouter",
      "PyTorch (CNNs)",
      "Scikit-learn",
      "Prompt Engineering"
    ],
    mobile: [
      "Flutter 3.50",
      "Riverpod",
      "GoRouter",
      "Provider",
      "Drift (SQLite Outbox)",
      "Dio",
      "ML Kit OCR",
      "Firebase (Auth, Firestore, Functions)",
      "Google Play Billing"
    ],
    testing: [
      "Vitest",
      "Jest & Supertest",
      "Playwright E2E",
      "flutter test & analyze",
      "Pytest",
      "Golden-PDF Visual CI",
      "Zod",
      "Pino"
    ]
  }
};

export const PROOF_METRICS = [
  {
    value: "930+",
    label: "Automated Tests",
    detail: "447 PaySplit · 380 Humify · 105 HomeLedger"
  },
  {
    value: "4",
    label: "Live Deployments",
    detail: "PaySplit · Litho · Shop.co · AMS"
  },
  {
    value: "3",
    label: "Verified Credentials",
    detail: "Quaid Ventures · Tracking · Pak Angels"
  },
  {
    value: "24+",
    label: "Open-Source Repos",
    detail: "Full-stack, systems, AI & mobile"
  }
];

export const ROLE_TRACKS = [
  {
    id: "all",
    label: "All Engineering",
    catalogCategory: "all",
    resumeTrack: "fullstack",
    summary: "Full systems, backend, web, AI, and mobile portfolio",
    highlightIds: ["paysplit-ledger", "litho-ecosystem", "humify-hr", "shop-co"]
  },
  {
    id: "backend",
    label: "Backend & Distributed",
    catalogCategory: "backend",
    resumeTrack: "fullstack",
    summary: "Event-driven Kafka/Redis APIs, RBAC, PostgreSQL locking, gRPC",
    highlightIds: [
      "paysplit-ledger",
      "humify-hr",
      "realtime-socket-kafka",
      "taskflow-kafka-api",
      "distributed-matrix-grpc"
    ]
  },
  {
    id: "fullstack",
    label: "Full-Stack Web",
    catalogCategory: "fullstack",
    resumeTrack: "fullstack",
    summary: "Next.js 16, React 18/19, Express 5, Stripe/Safepay payments",
    highlightIds: [
      "paysplit-ledger",
      "shop-co",
      "humify-hr",
      "litho-ecosystem",
      "attendance-management-system"
    ]
  },
  {
    id: "ai-systems",
    label: "AI & Compilers",
    catalogCategory: "ai-systems",
    resumeTrack: "ai",
    summary: "AST-to-LaTeX compiler, Tectonic, RAG, autonomous B2B AI, C++",
    highlightIds: [
      "litho-ecosystem",
      "locallead-ai",
      "mini-compiler-cpp",
      "multi-db-benchmark",
      "rag-pyforge-academy",
      "eco-advisor-ai"
    ]
  },
  {
    id: "mobile",
    label: "Flutter & Mobile",
    catalogCategory: "mobile",
    resumeTrack: "flutter",
    summary: "Offline-first Drift/Hive apps, Riverpod, ML Kit OCR, Firebase",
    highlightIds: [
      "paysplit-ledger",
      "homeledger-mobile",
      "habitflow-flutter",
      "bitenow-flutter"
    ]
  }
];

export const RESUMES_DATA = [
  {
    id: "fullstack",
    label: "Full-Stack & Backend",
    shortLabel: "Full-Stack",
    pdfUrl: "/Abaid_Ullah_Resume.pdf",
    filename: "Abaid_Ullah_Resume.pdf",
    bestFor: "SWE, Backend, Full-Stack & Node/TS/Next.js roles",
    highlights: [
      "PaySplit & Humify (19 domains, 99 RBAC actions)",
      "Express 5, Next.js 16, Postgres, MongoDB, Kafka",
      "Automated Vitest/Jest/Supertest/Playwright suites"
    ]
  },
  {
    id: "ai",
    label: "AI & Systems",
    shortLabel: "AI & Systems",
    pdfUrl: "/Abaid_Ullah_AI_Resume.pdf",
    filename: "Abaid_Ullah_AI_Resume.pdf",
    bestFor: "AI Engineering, LLM/RAG, Compiler & Python/C++ roles",
    highlights: [
      "Top Performer — iCodeGuru × Pak Angels GenAI",
      "Litho AST-to-LaTeX compiler & Tectonic TeX fork",
      "LocalLead AI 7-stage pipeline & RAG labs"
    ]
  },
  {
    id: "flutter",
    label: "Flutter & Mobile",
    shortLabel: "Flutter",
    pdfUrl: "/Abaid_Ullah_Flutter_Resume.pdf",
    filename: "Abaid_Ullah_Flutter_Resume.pdf",
    bestFor: "Flutter, Dart, Mobile & Offline-First App roles",
    highlights: [
      "PaySplit Khata UI, ML Kit OCR & Play Billing",
      "HomeLedger Drift outbox sync & 64-bit integer money",
      "HabitFlow (Hive CE) & BiteNow (5-role Firebase)"
    ]
  }
];

export const ARCHITECTURE_BLUEPRINTS = [
  {
    id: "paysplit",
    indexLabel: "01",
    tabLabel: "PaySplit",
    title: "PaySplit Ledger",
    subtitle: "Append-only double-entry expense & settlement engine with multi-rail checkout",
    projectId: "paysplit-ledger",
    liveUrl: "https://paysplit-api-chi.vercel.app",
    githubUrl: "https://github.com/Abaidullah9/SplitWise",
    repoPrivate: true,
    statusBadge: "LIVE · SANDBOX VERIFIED",
    telemetry: [
      { label: "Tests", value: "447 Passing" },
      { label: "Cold Boot", value: "-66% (1301→441ms)" },
      { label: "Webhook", value: "210ms E2E" }
    ],
    nodes: [
      {
        id: "client",
        layer: "CLIENT",
        label: "Flutter 3.50",
        sublabel: "Drift + ML Kit OCR",
        x: 78,
        y: 110,
        tone: "accent",
        invariant: "Offline-tolerant EN/UR Khata UI with 64-bit integer money math",
        detail:
          "Shared JSON split-parity fixtures keep Dart and TypeScript allocators mathematically identical with zero floating-point drift.",
        tech: ["Flutter 3.50", "Riverpod", "Drift SQLite", "ML Kit OCR"]
      },
      {
        id: "api",
        layer: "API EDGE",
        label: "Express 5 API",
        sublabel: "Vercel Fluid Compute",
        x: 210,
        y: 110,
        tone: "accent-2",
        invariant: "Strict Zod validation & cold-boot reduced from 1301ms to 441ms (-66%)",
        detail:
          "Layered Express 5 runtime handling JWT authentication, encrypted IBAN storage, and raw-byte webhook verification.",
        tech: ["TypeScript", "Express 5", "Zod", "Vercel Fluid"]
      },
      {
        id: "engine",
        layer: "CORE ENGINE",
        label: "Ledger Engine",
        sublabel: "R1–R8 Double-Entry",
        x: 344,
        y: 110,
        tone: "proof",
        invariant: "Every journal entry balances to zero with a unique idempotent source_key",
        detail:
          "Posts compensating journals for adjustments and orchestrates server-computed settlement transfers across group balances.",
        tech: ["Double-Entry R1–R8", "Largest-Remainder", "Prisma 6"]
      },
      {
        id: "storage",
        layer: "STORAGE",
        label: "Supabase PG 17",
        sublabel: "Immutable Triggers",
        x: 480,
        y: 110,
        tone: "proof",
        invariant: "Append-only ledger enforced via immutability & deferred zero-sum triggers",
        detail:
          "Database-level guards reject updates/deletes on ledger rows and assert exact transaction balance before commit.",
        tech: ["PostgreSQL 17", "Deferred Triggers", "AES-256-GCM"]
      },
      {
        id: "rails",
        layer: "RAILS",
        label: "Payment Rails",
        sublabel: "Safepay · Stripe · Play",
        x: 344,
        y: 218,
        tone: "warning",
        invariant: "Raw-body HMAC-SHA512 webhook verification verified E2E in 210ms",
        detail:
          "Safepay Sandbox checkout and payouts, Stripe test-mode sessions, and Google Play Billing entitlements.",
        tech: ["Safepay HMAC-SHA512", "Stripe", "Play Billing"]
      }
    ],
    edges: [
      { from: "client", to: "api", label: "REST / Minor Int", animated: true },
      { from: "api", to: "engine", label: "Validated DTO" },
      { from: "engine", to: "storage", label: "Deferred Σ=0" },
      { from: "engine", to: "rails", label: "210ms Webhook", animated: true }
    ]
  },
  {
    id: "litho",
    indexLabel: "02",
    tabLabel: "Litho",
    title: "Litho Publishing Ecosystem",
    subtitle: "Schema-driven Markdown-to-LaTeX compiler with lossless XMP source recovery",
    projectId: "litho-ecosystem",
    liveUrl: "https://lithomd.tech",
    githubUrl: "https://github.com/litho-md/litho",
    statusBadge: "LIVE · FYP CAPSTONE",
    telemetry: [
      { label: "Builds", value: ">40% Faster" },
      { label: "Platform", value: "5 Subdomains" },
      { label: "Round-Trip", value: "Lossless XMP" }
    ],
    nodes: [
      {
        id: "source",
        layer: "INPUT",
        label: "Markdown + YAML",
        sublabel: "CommonMark + Frontmatter",
        x: 78,
        y: 110,
        tone: "accent",
        invariant: "One authored source document compiles reproducibly across CLI, API, and MCP",
        detail:
          "CommonMark extended with structured frontmatter and shortcodes for academic theses, IEEE papers, and technical books.",
        tech: ["CommonMark", "Frontmatter", "Shortcodes"]
      },
      {
        id: "interpreter",
        layer: "COMPILER",
        label: "Python Engine",
        sublabel: "F4 Schema + F5 Jinja2",
        x: 210,
        y: 110,
        tone: "accent-2",
        invariant: "Shared Interpreter facade drives CLI, FastAPI service, and litho-mcp identically",
        detail:
          "Binds parsed AST nodes to versioned template schemas (F4) and emits high-fidelity LaTeX via Jinja2 (F5).",
        tech: ["Python", "AST Binder (F4)", "Jinja2 (F5)", "FastAPI / MCP"]
      },
      {
        id: "tectonic",
        layer: "TEX ENGINE",
        label: "Tectonic Fork",
        sublabel: "F6 Precompiled Formats",
        x: 344,
        y: 110,
        tone: "proof",
        invariant: "Trimmed TeX fork with precompiled formats cuts PDF compile times by >40%",
        detail:
          "Containerized subprocess isolation ensures deterministic LaTeX compilation with pinned dependency bundles.",
        tech: ["Tectonic TeX", "Docker", "Precompiled Formats"]
      },
      {
        id: "output",
        layer: "ARTIFACT",
        label: "PDF + XMP",
        sublabel: "Source Recovery",
        x: 480,
        y: 110,
        tone: "proof",
        invariant: "Original Markdown and template ID embedded in XMP metadata for lossless recovery",
        detail:
          "Readers and reviewers can extract the exact authoring source directly out of the published PDF artifact.",
        tech: ["PDF/XMP", "Round-Trip", "Next.js 16 Registry"]
      },
      {
        id: "ci",
        layer: "CI GATE",
        label: "Golden-PDF CI",
        sublabel: "F22 Visual Diffs",
        x: 344,
        y: 218,
        tone: "warning",
        invariant: "Automated pixel-diff regression checks catch layout shifts across templates",
        detail:
          "Continuous integration compiles canonical thesis, IEEE, and book fixtures and diffs rendered pages against baselines.",
        tech: ["GitHub Actions", "Pixel-Diff", "Baseline Fixtures"]
      }
    ],
    edges: [
      { from: "source", to: "interpreter", label: "AST Parse", animated: true },
      { from: "interpreter", to: "tectonic", label: "LaTeX Emit" },
      { from: "tectonic", to: "output", label: "Compile + XMP" },
      { from: "tectonic", to: "ci", label: "F22 Regression", animated: true }
    ]
  },
  {
    id: "humify",
    indexLabel: "03",
    tabLabel: "Humify",
    title: "Humify Enterprise HR",
    subtitle: "Multi-tenant HR & statutory payroll platform spanning 19 business domains",
    projectId: "humify-hr",
    liveUrl: null,
    githubUrl: "https://github.com/Abaidullah9/HR-Portal-Backend",
    statusBadge: "380 TESTS PASSING",
    telemetry: [
      { label: "Tests", value: "380 Passing" },
      { label: "Domains", value: "19 Modules" },
      { label: "RBAC", value: "99 Actions" }
    ],
    nodes: [
      {
        id: "client",
        layer: "CLIENT",
        label: "Next.js 16",
        sublabel: "React 19 + Redux Toolkit",
        x: 78,
        y: 110,
        tone: "accent",
        invariant: "134 frontend tests across 19 files covering dashboards and approval flows",
        detail:
          "Role-aware workspace for workforce administration, attendance, leave balances, appraisals, and payroll runs.",
        tech: ["Next.js 16", "React 19", "Redux Toolkit", "TypeScript"]
      },
      {
        id: "api",
        layer: "API EDGE",
        label: "Express 5 API",
        sublabel: "AsyncLocalStorage Scope",
        x: 210,
        y: 110,
        tone: "accent-2",
        invariant: "Automatic tenant scoping isolates every request without manual query leakage",
        detail:
          "httpOnly JWT cookie authentication, login rate limiting, standardized API envelopes, and centralized error handling.",
        tech: ["Express 5", "AsyncLocalStorage", "httpOnly JWT"]
      },
      {
        id: "engine",
        layer: "CORE ENGINE",
        label: "RBAC & Payroll",
        sublabel: "99 Actions · Tax Yr 2027",
        x: 344,
        y: 110,
        tone: "proof",
        invariant: "Action-based authorization gates every mutation across all 19 business domains",
        detail:
          "Implements Tax Year 2027 statutory payroll calculations with immutable rule-hash accountant sign-off.",
        tech: ["99 RBAC Actions", "Tax Year 2027", "Sign-Off Workflow"]
      },
      {
        id: "storage",
        layer: "STORAGE",
        label: "MongoDB",
        sublabel: "Mongoose 9 · Audits",
        x: 480,
        y: 110,
        tone: "proof",
        invariant: "Atomic writes and structured audit trails persist across 19 HR domains",
        detail:
          "Indexed Mongoose 9 schemas covering employee lifecycles, interviews, leave ledgers, payroll, and org settings.",
        tech: ["MongoDB", "Mongoose 9", "Indexes", "Audit Trails"]
      },
      {
        id: "qa",
        layer: "VERIFICATION",
        label: "Test Suite",
        sublabel: "246 BE + 134 FE",
        x: 344,
        y: 218,
        tone: "warning",
        invariant: "37 backend suites + 19 frontend test files guard multi-tenant invariants",
        detail:
          "Comprehensive integration and unit verification covering auth, RBAC denials, tenant isolation, and payroll math.",
        tech: ["380 Total Tests", "37 BE Suites", "19 FE Files"]
      }
    ],
    edges: [
      { from: "client", to: "api", label: "httpOnly Cookie", animated: true },
      { from: "api", to: "engine", label: "Tenant Context" },
      { from: "engine", to: "storage", label: "Atomic Audits" },
      { from: "engine", to: "qa", label: "380 Assertions", animated: true }
    ]
  }
];

export const FYP_DATA = {
  title: "Litho: Markdown-to-LaTeX Publishing Ecosystem for Reproducible Technical Documents",
  institution: "University of Engineering and Technology (UET), Lahore",
  department: "Department of Computer Science (Session 2023–2027)",
  degree: "B.S. Computer Science",
  team: [
    { name: "Abaidullah Bhatti", roll: "2023-CS-713", role: "Compiler & LaTeX Backend Engine Lead" },
    { name: "Rabia Nadeem", roll: "2023-CS-705", role: "Grammar Spec, Parser & Metadata Embedding" },
    { name: "Abdul Rahman", roll: "2023-CS-725", role: "CLI, Template Packages & MCP/API Server" },
    { name: "Sohaib Shaukat", roll: "2023-CS-740", role: "Editor Tooling & Template Marketplace App" }
  ],
  description:
    "A template-driven Markdown-to-LaTeX publishing ecosystem with lossless round-trip reproducibility. Authors write CommonMark extended with frontmatter and shortcodes; a shared Python Interpreter parses it across CLI, FastAPI, and MCP, binds it to versioned LaTeX templates, and compiles it through a trimmed Tectonic fork into PDFs embedding the original Markdown source in XMP metadata.",
  abaidullahOwnership: [
    {
      feature: "Template-Binding Compiler (F4)",
      detail:
        "Engineered the schema resolution and AST-to-template binding compiler mapping parsed CommonMark nodes into versioned publisher LaTeX templates."
    },
    {
      feature: "LaTeX Code Generator (F5)",
      detail:
        "Developed the high-fidelity Jinja2 LaTeX emission pipeline covering callouts, mathematical formulae, figures, citations, and diagrams."
    },
    {
      feature: "Litho-Optimized Tectonic Backend (F6)",
      detail:
        "Trimmed and configured a custom Tectonic TeX fork with precompiled formats and containerized execution, achieving >40% faster PDF builds."
    },
    {
      feature: "Golden-PDF Regression Testing (F22)",
      detail:
        "Built the automated golden-PDF visual regression CI harness comparing pixel-diff baselines across thesis, IEEE paper, and technical book templates."
    }
  ],
  liveUrl: "https://lithomd.tech",
  marketplaceUrl: "https://lithomd.tech/marketplace",
  githubUrl: "https://github.com/litho-md/litho",
  webGithubUrl: "https://github.com/litho-md/litho-web"
};

export const INTERNSHIPS_DATA = [
  {
    type: "work",
    role: "Software Engineering Intern",
    organization: "Quaid Ventures",
    period: "Jun 28, 2026 – Aug 25, 2026",
    location: "Lahore, Pakistan",
    letterUrl: "/credentials/quaid-ventures-experience-letter.png",
    githubUrl:
      "https://github.com/Abaidullah9/portfolio/blob/master/public/credentials/quaid-ventures-experience-letter.png",
    points: [
      "Conducted targeted debugging and QA on Shipr, resolving complex AI-related bugs to improve data accuracy and runtime reliability.",
      "Architected the modular backend for Humify, an Enterprise HR Portal spanning 19 business domains (workforce, leave, attendance, payroll).",
      "Engineered a high-concurrency Inventory Management System with PostgreSQL and Prisma using row-level locks and atomic transactions.",
      "Built an event-driven background task system with Apache Kafka and Redis for real-time analytics, caching, and granular RBAC.",
      "Built a full-duplex real-time messaging engine with Socket.IO and Kafka for JWT-authenticated private and group messaging.",
      "Developed Shop.co, a production full-stack clothing commerce platform with React, Redux, Stripe checkout, and MongoDB analytics."
    ]
  },
  {
    type: "work",
    role: "IT Department Software Engineering Intern",
    organization: "Tracking",
    period: "Jun 2026 – Aug 2026",
    location: "Lahore, Pakistan",
    certificateUrl: "/credentials/tracking-internship-certificate.png",
    githubUrl:
      "https://github.com/Abaidullah9/portfolio/blob/master/public/credentials/tracking-internship-certificate.png",
    points: [
      "Completed a 2-month professional software engineering internship in the IT Department.",
      "Contributed to enterprise software quality assurance, internal tooling, and IT infrastructure workflows."
    ]
  },
  {
    type: "work",
    role: "Generative AI Application Developer Intern (Top Performer)",
    organization: "iCodeGuru × Pak Angels",
    period: "May 2025 – Aug 2025",
    location: "Remote · Silicon Valley",
    credentialId: "322056cbc677032d",
    certificateUrl: "/credentials/pak-angels-genai-certificate.jpg",
    githubUrl:
      "https://github.com/Abaidullah9/portfolio/blob/master/public/credentials/pak-angels-genai-certificate.jpg",
    points: [
      "Awarded Top Performer in the Silicon Valley Generative AI Application Developer cohort (Certificate ID: 322056cbc677032d).",
      "Implemented RAG pipelines combining document chunking, embeddings, vector similarity retrieval, and grounded prompt engineering."
    ]
  },
  {
    type: "leadership",
    role: "Event Management Coordinator",
    organization: "UET ACM Student Chapter",
    period: "2023 – Present",
    location: "Lahore, Pakistan",
    points: [
      "Coordinated technical workshops, coding bootcamps, and hackathons for 300+ UET Computer Science students.",
      "Managed logistics, team scheduling, and cross-departmental event execution."
    ]
  },
  {
    type: "leadership",
    role: "Community Outreach Volunteer",
    organization: "Kaar-e-Kamal Welfare",
    period: "2023 – Present",
    location: "Muridke, Pakistan",
    points: [
      "Contributed to educational assistance, youth empowerment programs, and community welfare drives."
    ]
  }
];

export const CERTIFICATIONS_DATA = [
  {
    id: "cert-pak-angels",
    title: "Generative AI Application Developer (Top Performer)",
    issuer: "iCodeGuru × Pak Angels · Silicon Valley",
    period: "May 2025 – Aug 2025",
    credentialId: "322056cbc677032d",
    image: "/credentials/pak-angels-genai-certificate.jpg",
    githubUrl:
      "https://github.com/Abaidullah9/portfolio/blob/master/public/credentials/pak-angels-genai-certificate.jpg",
    skills: ["Generative AI", "LLMs", "RAG", "Prompt Engineering", "Python", "Agentic Workflows"],
    description:
      "Awarded Top Performer in the Silicon Valley Generative AI Application Developer program (Certificate ID: 322056cbc677032d)."
  },
  {
    id: "cert-quaid-ventures",
    title: "Software Engineering Internship Experience Letter",
    issuer: "Quaid Ventures · Lahore, Pakistan",
    period: "Jun 28, 2026 – Aug 25, 2026",
    image: "/credentials/quaid-ventures-experience-letter.png",
    githubUrl:
      "https://github.com/Abaidullah9/portfolio/blob/master/public/credentials/quaid-ventures-experience-letter.png",
    skills: ["Express 5", "PostgreSQL", "Kafka", "Redis", "MongoDB", "React"],
    description:
      "Official experience letter verifying software engineering contributions across Shipr QA, Humify HR, Inventory API, Socket.IO/Kafka, and Shop.co."
  },
  {
    id: "cert-tracking",
    title: "IT Department Software Engineering Internship",
    issuer: "Tracking · IT Department",
    period: "Jun 2026 – Aug 2026",
    image: "/credentials/tracking-internship-certificate.png",
    githubUrl:
      "https://github.com/Abaidullah9/portfolio/blob/master/public/credentials/tracking-internship-certificate.png",
    skills: ["Software Engineering", "Enterprise Systems", "Quality Assurance", "IT Infrastructure"],
    description:
      "Official completion certificate for the 2-month IT Department software engineering internship."
  },
  {
    id: "cert-web",
    title: "Full-Stack Web Development & Modern Architecture",
    issuer: "Technical Specialization",
    period: "2023 – 2025",
    skills: ["React", "Next.js", "Node.js", "Express", "REST APIs"],
    description:
      "Component architectures, client-side routing, JWT authentication, and responsive web application engineering."
  },
  {
    id: "cert-sql",
    title: "Advanced SQL & Relational Database Architecture",
    issuer: "Technical Specialization & UET Coursework",
    period: "2023 – 2025",
    skills: ["PostgreSQL", "SQL Server", "Indexing", "Transactions"],
    description:
      "Schema normalization, ACID isolation levels, query execution plans, and multi-database benchmarking."
  },
  {
    id: "cert-dsa",
    title: "Data Structures & Algorithms (DSA)",
    issuer: "UET Lahore · Academic Curriculum",
    period: "2023 – 2025",
    skills: ["Trees & Graphs", "Dynamic Programming", "C++", "Complexity Analysis"],
    description:
      "Algorithmic problem solving, recursion, graph traversals, greedy strategies, and memory management."
  }
];

export const PROJECTS_DATA = [
  {
    id: "paysplit-ledger",
    name: "PaySplit Ledger",
    subtitle: "Double-Entry Expense & Settlement Engine with Flutter Client",
    featured: true,
    flagshipSpan: "wide",
    roleTracks: ["all", "backend", "fullstack", "mobile"],
    liveUrl: "https://paysplit-api-chi.vercel.app",
    githubUrl: "https://github.com/Abaidullah9/SplitWise",
    repoPrivate: true,
    category: "fullstack",
    tags: ["typescript", "express-5", "prisma", "postgresql", "flutter", "drift", "riverpod", "safepay"],
    status: "LIVE · 447 TESTS",
    kind: "Full-Stack Fintech & Mobile",
    testCount: "447 tests",
    updated: "2026-12-27",
    problem:
      "Group expense splitters routinely suffer floating-point rounding drift, mutable balances that hide audit history, and fragile payment webhook fulfillment.",
    architectureSummary:
      "Express 5 + Prisma 6 + Supabase Postgres 17 backend paired with a Flutter 3.50 / Drift / Riverpod client. Uses 64-bit integer minor units, shared JSON split-parity fixtures, append-only R1–R8 journals, deferred zero-sum DB triggers, and encrypted IBAN storage.",
    impact:
      "447 automated tests passing (247 Vitest + 200 Flutter), Safepay HMAC-SHA512 Sandbox verified E2E (210ms webhook), Stripe & Google Play Billing integrated, ML Kit offline receipt OCR, EN/UR Khata UI, and -66% cold-boot optimization (1301ms → 441ms).",
    description:
      "Production group and personal expense splitter built around exact integer money math, an append-only double-entry ledger, local/global payment rails, and a bilingual English/Urdu Flutter Khata UI.",
    highlights: [
      "Append-only double-entry ledger (R1–R8) enforced by Postgres immutability and deferred zero-sum triggers",
      "64-bit integer minor-unit arithmetic with shared JSON parity fixtures across Dart and TypeScript",
      "Safepay HMAC-SHA512 Sandbox verified end-to-end (210ms webhook), Stripe test mode, and Google Play Billing",
      "Flutter 3.50 offline-tolerant Khata UI with Drift SQLite, Riverpod, ML Kit receipt OCR, and EN/UR localization",
      "Vercel Fluid Compute cold boot optimized by 66% (1301ms → 441ms)",
      "447 passing automated tests (247 Vitest + 200 Flutter)"
    ],
    architecture: {
      mobile: "Flutter 3.50, Dart, Riverpod, Drift (SQLite), Dio, ML Kit OCR",
      backend: "Node.js 22, TypeScript 5.9, Express 5.1, Prisma 6, Zod",
      database: "Supabase PostgreSQL 17 with immutability & deferred zero-sum triggers",
      payments: "Safepay HMAC-SHA512 webhooks, Stripe test mode, Google Play Billing",
      security: "AES-256-GCM versioned IBAN encryption, raw-body HMAC verification, PII redaction",
      deployment: "Vercel Fluid Compute (441ms cold boot)"
    },
    metricsRubric: "Engineering Rubric (0–100)",
    metrics: {
      backendComplexity: 97,
      databaseArchitecture: 98,
      testCoverage: 95,
      systemsLogic: 96,
      productionReadiness: 97
    }
  },
  {
    id: "litho-ecosystem",
    name: "Litho Publishing Ecosystem",
    subtitle: "Markdown-to-LaTeX Compiler, Tectonic Fork & 5-Subdomain Platform (FYP)",
    featured: true,
    flagshipSpan: "wide",
    roleTracks: ["all", "fullstack", "ai-systems"],
    liveUrl: "https://lithomd.tech",
    secondaryLiveUrl: "https://lithomd.tech/marketplace",
    githubUrl: "https://github.com/litho-md/litho",
    secondaryGithubUrl: "https://github.com/litho-md/litho-web",
    category: "systems",
    tags: ["python", "latex", "tectonic", "compiler", "nextjs-16", "fastapi", "mcp", "docker"],
    status: "LIVE · FYP CAPSTONE",
    kind: "Compiler & Publishing Platform",
    updated: "2026-12-06",
    problem:
      "Academic and technical authors face brittle LaTeX toolchains, slow full TeX distributions, and PDFs that sever traceability back to their original source.",
    architectureSummary:
      "Shared Python Interpreter powering CLI, FastAPI, and litho-mcp identically. Features F4 schema-validated AST-to-template binding, F5 Jinja2 LaTeX emission, F6 trimmed Tectonic fork with precompiled formats, XMP source embedding, and a Next.js 16 5-subdomain web platform.",
    impact:
      "Over 40% faster PDF builds via custom Tectonic precompiled formats, automated F22 golden-PDF visual regression CI across thesis/IEEE/book templates, and live deployments on lithomd.tech and lithomd.tech/marketplace.",
    description:
      "UET Lahore Final Year Project creating a reproducible Markdown-to-LaTeX publishing ecosystem with lossless XMP round-trip source recovery and a curated multi-subdomain template registry.",
    highlights: [
      "Compiler & LaTeX Backend Engine Lead owning features F4, F5, F6, and F22",
      "Shared Python Interpreter facade consumed identically by CLI, FastAPI service, and litho-mcp",
      "Trimmed Tectonic TeX fork with precompiled formats delivering >40% faster PDF compilation",
      "Lossless XMP metadata embedding for extracting exact Markdown source from compiled PDFs",
      "Automated golden-PDF pixel-diff visual regression harness in CI (F22)",
      "Next.js 16 5-subdomain platform including template marketplace with token search and moderation"
    ],
    architecture: {
      compiler: "Python AST-to-template binder (F4), Jinja2 LaTeX emitter (F5)",
      engine: "Trimmed Tectonic TeX fork with precompiled format bundles (F6)",
      interfaces: "CLI, hosted FastAPI service, and litho-mcp server",
      web: "Next.js 16 App Router 5-subdomain platform & marketplace",
      verification: "Automated golden-PDF visual regression CI (F22)"
    },
    metricsRubric: "Engineering Rubric (0–100)",
    metrics: {
      backendComplexity: 95,
      databaseArchitecture: 88,
      testCoverage: 92,
      systemsLogic: 99,
      productionReadiness: 96
    }
  },
  {
    id: "humify-hr",
    name: "Humify — Enterprise HR & Payroll",
    subtitle: "Multi-Tenant 19-Domain HR Platform with 99 RBAC Actions",
    featured: true,
    flagshipSpan: "normal",
    roleTracks: ["all", "backend", "fullstack"],
    liveUrl: null,
    githubUrl: "https://github.com/Abaidullah9/HR-Portal-Backend",
    secondaryGithubUrl: "https://github.com/Abaidullah9/HR-Portal-Frontend",
    category: "backend",
    tags: ["typescript", "express-5", "mongodb", "mongoose-9", "nextjs-16", "react-19", "redux-toolkit", "rbac"],
    status: "VERIFIED · 380 TESTS",
    kind: "Enterprise Multi-Tenant Platform",
    testCount: "380 tests",
    updated: "2026-12-13",
    problem:
      "Multi-tenant HR systems risk cross-tenant data leaks, inconsistent authorization checks across dozens of modules, and untraceable statutory payroll adjustments.",
    architectureSummary:
      "Express 5 + TypeScript + MongoDB/Mongoose 9 backend paired with Next.js 16 + React 19 + Redux Toolkit frontend. Enforces AsyncLocalStorage tenant scoping, 99 action-based RBAC permissions, httpOnly JWT cookies, and Tax Year 2027 payroll sign-off workflows.",
    impact:
      "380 automated tests passing across the full stack (246 backend tests in 37 suites + 134 frontend tests in 19 files) covering 19 HR business domains.",
    description:
      "Enterprise multi-tenant HR and payroll platform spanning employee lifecycles, attendance, leave balances, appraisals, recruitment, and Tax Year 2027 statutory payroll with accountant sign-off.",
    highlights: [
      "19 modular business domains with AsyncLocalStorage automatic tenant scoping",
      "99 fine-grained action-based RBAC permissions guarding routes and mutations",
      "Tax Year 2027 statutory payroll pipeline with accountant sign-off workflow",
      "Next.js 16 + React 19 + Redux Toolkit frontend workspace",
      "380 automated tests: 246 backend (37 suites) + 134 frontend (19 files)"
    ],
    architecture: {
      frontend: "Next.js 16, React 19, Redux Toolkit, TypeScript",
      backend: "Node.js, Express 5, TypeScript, AsyncLocalStorage tenant isolation",
      database: "MongoDB with Mongoose 9 indexed schemas across 19 domains",
      security: "httpOnly JWT cookies, rate limiting, 99 RBAC actions",
      testing: "37 backend test suites (246 tests) + 19 frontend files (134 tests)"
    },
    metricsRubric: "Engineering Rubric (0–100)",
    metrics: {
      backendComplexity: 96,
      databaseArchitecture: 92,
      testCoverage: 96,
      systemsLogic: 90,
      productionReadiness: 95
    }
  },
  {
    id: "shop-co",
    name: "Shop.co",
    subtitle: "Full-Stack E-Commerce Platform with Stripe & Atomic Stock",
    featured: true,
    flagshipSpan: "normal",
    roleTracks: ["all", "fullstack", "backend"],
    liveUrl: "https://shop-co-rust-phi.vercel.app",
    githubUrl: "https://github.com/Abaidullah9/Shop.co",
    category: "fullstack",
    tags: ["react-18", "typescript", "express", "mongodb", "stripe", "tailwind", "docker"],
    status: "LIVE ON VERCEL",
    kind: "Full-Stack Commerce Platform",
    updated: "2026-12-13",
    problem:
      "Concurrent e-commerce checkouts cause inventory overselling, dropped guest carts across sign-in boundaries, and unverified payment state updates.",
    architectureSummary:
      "React 18 + TypeScript + Express + MongoDB Atlas stack featuring httpOnly JWT refresh-token rotation, guest-to-user cart merging, Stripe Checkout with cryptographically verified webhooks, and atomic inventory transactions.",
    impact:
      "Zero-overselling transactional checkout flow live on Vercel backed by MongoDB aggregation pipelines for admin sales and revenue analytics.",
    description:
      "Production-ready TypeScript e-commerce platform demonstrating refresh-token cookie rotation, guest-to-user cart merging, Stripe Checkout fulfillment, atomic MongoDB inventory transactions, and admin analytics.",
    highlights: [
      "Cookie-based JWT authentication with access/refresh token rotation",
      "Unified guest-to-user cart merging across authentication transitions",
      "Stripe Checkout with cryptographically verified webhook fulfillment",
      "Atomic MongoDB inventory transactions preventing concurrent overselling",
      "Admin analytics powered by native MongoDB aggregation pipelines"
    ],
    architecture: {
      frontend: "React 18, TypeScript, Vite, Tailwind CSS",
      backend: "Node.js, Express, TypeScript REST API",
      database: "MongoDB Atlas with atomic transactions & aggregation pipelines",
      payments: "Stripe Checkout + cryptographic webhook verification",
      deployment: "Vercel frontend + Render backend"
    },
    metricsRubric: "Engineering Rubric (0–100)",
    metrics: {
      backendComplexity: 91,
      databaseArchitecture: 90,
      testCoverage: 82,
      systemsLogic: 85,
      productionReadiness: 95
    }
  },
  {
    id: "locallead-ai",
    name: "LocalLead AI",
    subtitle: "7-Stage Autonomous Multi-Agent B2B Lead Pipeline",
    featured: false,
    roleTracks: ["all", "ai-systems", "fullstack"],
    liveUrl: null,
    githubUrl: "https://github.com/Abaidullah9/locallead-ai",
    category: "ai",
    tags: ["typescript", "nodejs", "express", "react-18", "gemini", "openai", "docker"],
    status: "MULTI-AGENT AI",
    kind: "AI Automation Platform",
    updated: "2026-12-08",
    problem:
      "Manual B2B prospecting requires stitching together business discovery, site audits, email verification, and personalized outreach across disconnected tools.",
    architectureSummary:
      "7-stage TypeScript pipeline: OpenStreetMap discovery → live HTTP website auditor → research → 0–100 opportunity scorer → Gemini/OpenAI pitch generator (with deterministic zero-key fallback) → DNS MX verification → drip outreach scheduler.",
    impact:
      "End-to-end automated lead qualification with deterministic zero-key fallback so core workflows operate reliably even without external LLM API keys.",
    description:
      "Autonomous B2B lead generation and outreach platform combining live HTTP auditing, DNS MX checks, opportunity scoring, LLM-backed pitch personalization, and anti-spam drip scheduling.",
    highlights: [
      "OpenStreetMap discovery paired with live HTTP website auditor",
      "Deterministic 0–100 opportunity scoring engine",
      "Gemini/OpenAI pitch generator with zero-key deterministic fallback",
      "DNS MX verification and drip outreach scheduler with anti-spam safeguards"
    ],
    architecture: {
      frontend: "React 18, TypeScript",
      backend: "Node.js, Express, TypeScript 7-stage pipeline",
      ai: "Gemini & OpenAI APIs + deterministic fallback templates",
      verification: "Live HTTP audit + DNS MX validation"
    },
    metricsRubric: "Engineering Rubric (0–100)",
    metrics: {
      backendComplexity: 90,
      databaseArchitecture: 80,
      testCoverage: 82,
      systemsLogic: 91,
      productionReadiness: 88
    }
  },
  {
    id: "homeledger-mobile",
    name: "HomeLedger Mobile",
    subtitle: "Offline-First Household Ledger with Drift Outbox Sync",
    featured: false,
    roleTracks: ["all", "mobile", "backend"],
    liveUrl: null,
    githubUrl: "https://github.com/Abaidullah9/HomeLedger-Mobile",
    repoPrivate: true,
    category: "mobile",
    tags: ["flutter", "dart", "riverpod", "drift", "fastapi", "python", "sqlite", "pytest"],
    status: "VERIFIED · 105 TESTS",
    kind: "Offline-First Mobile App",
    testCount: "105 tests",
    updated: "2026-12-13",
    problem:
      "Shared household ledgers fail without connectivity and break reconciliation across uneven receipt splits and concurrent offline edits.",
    architectureSummary:
      "Local-first Flutter + Riverpod 3 + GoRouter + Drift SQLite app backed by FastAPI. Writes commit atomically to a durable outbox syncing via idempotent POST /api/sync push+pull with tombstones and last-write-wins reconciliation.",
    impact:
      "105 automated tests passing (62 pytest + 43 Flutter) with clean flutter analyze and zero Alembic schema drift.",
    description:
      "Offline-first household expense ledger supporting 5 exact split modes, receipt OCR, recurring bills, durable SQLite outbox sync, and monthly CSV/PDF statement export.",
    highlights: [
      "Durable Drift SQLite outbox with idempotent POST /api/sync push+pull and tombstones",
      "5 split modes (equal, exact, percentage, shares, itemized with largest-remainder reconciliation)",
      "Receipt OCR, recurring bills, and monthly CSV/PDF statement exports",
      "105 passing tests: 62 pytest (backend) + 43 flutter test (mobile)"
    ],
    architecture: {
      mobile: "Flutter, Dart, Riverpod 3, GoRouter, Drift SQLite, Tesseract OCR",
      backend: "FastAPI (Python), SQLAlchemy, Alembic migrations",
      sync: "Atomic outbox queue + idempotent push/pull with tombstones"
    },
    metricsRubric: "Engineering Rubric (0–100)",
    metrics: {
      backendComplexity: 89,
      databaseArchitecture: 92,
      testCoverage: 93,
      systemsLogic: 91,
      productionReadiness: 91
    }
  },
  {
    id: "realtime-socket-kafka",
    name: "Realtime Socket.IO + Kafka Server",
    subtitle: "Full-Duplex JWT-Authenticated Messaging Engine",
    featured: false,
    roleTracks: ["all", "backend"],
    liveUrl: null,
    githubUrl: "https://github.com/Abaidullah9/realtime-socket-kafka-server",
    category: "backend",
    tags: ["typescript", "nodejs", "socketio", "kafka", "jwt", "realtime"],
    status: "EVENT-DRIVEN BACKEND",
    kind: "Distributed Messaging Server",
    updated: "2026-12-13",
    problem:
      "Direct in-memory WebSocket servers drop messages across processes and lose durability when clients disconnect mid-stream.",
    architectureSummary:
      "Node.js + Socket.IO server decoupling real-time delivery over Apache Kafka topics with JWT-authenticated handshakes for private and group messaging.",
    impact:
      "Provides durable event-driven fan-out across authenticated full-duplex private and group chat channels.",
    description:
      "Full-duplex real-time messaging engine combining Socket.IO, Apache Kafka, and JWT authentication for reliable private and group communications.",
    highlights: [
      "JWT-authenticated Socket.IO connections for private and group rooms",
      "Apache Kafka event backbone decoupling message ingestion and delivery",
      "Structured backend service built during Quaid Ventures internship engineering"
    ],
    architecture: {
      transport: "Socket.IO full-duplex WebSockets",
      broker: "Apache Kafka event topics",
      auth: "JWT handshake authentication"
    },
    metricsRubric: "Engineering Rubric (0–100)",
    metrics: {
      backendComplexity: 90,
      databaseArchitecture: 82,
      testCoverage: 78,
      systemsLogic: 89,
      productionReadiness: 86
    }
  },
  {
    id: "taskflow-kafka-api",
    name: "TaskFlow Event-Driven API",
    subtitle: "Kafka & Redis Asynchronous Background Task Engine",
    featured: false,
    roleTracks: ["all", "backend"],
    liveUrl: null,
    githubUrl: "https://github.com/Abaidullah9/taskflow-event-driven-api",
    category: "backend",
    tags: ["typescript", "nodejs", "kafka", "redis", "rbac", "async"],
    status: "EVENT-DRIVEN BACKEND",
    kind: "Async Task & Analytics API",
    updated: "2026-12-13",
    problem:
      "Blocking API threads on heavy background processing stalls request latency and risks duplicate worker execution under load.",
    architectureSummary:
      "Event-driven task API orchestrating asynchronous jobs through Apache Kafka with Redis caching, real-time analytics state, lease-guarded workers, and granular RBAC.",
    impact:
      "Decouples heavy background execution from HTTP API latency with lease-guarded processing and cached analytics reads.",
    description:
      "Event-driven asynchronous task pipeline built with Apache Kafka and Redis for caching, real-time analytics, lease-guarded background jobs, and granular RBAC.",
    highlights: [
      "Apache Kafka producer/consumer pipeline for asynchronous task processing",
      "Redis caching layer and lease-guarded background job coordination",
      "Granular RBAC protecting task and analytics endpoints"
    ],
    architecture: {
      api: "Node.js, TypeScript REST API with RBAC",
      messaging: "Apache Kafka event streaming",
      cache: "Redis for caching and job leases"
    },
    metricsRubric: "Engineering Rubric (0–100)",
    metrics: {
      backendComplexity: 91,
      databaseArchitecture: 84,
      testCoverage: 79,
      systemsLogic: 88,
      productionReadiness: 86
    }
  },
  {
    id: "distributed-matrix-grpc",
    name: "Distributed Matrix Multiplication (gRPC)",
    subtitle: "RPC-Coordinated Partitioned Compute Workers",
    featured: false,
    roleTracks: ["all", "backend", "ai-systems"],
    liveUrl: null,
    githubUrl: "https://github.com/Abaidullah9/distributed-matrix-multiplication-grpc",
    category: "systems",
    tags: ["grpc", "distributed-systems", "protobuf", "rpc", "concurrency"],
    status: "DISTRIBUTED SYSTEMS",
    kind: "Distributed Compute",
    updated: "2026-12-13",
    problem:
      "Large matrix operations saturate single-process compute resources without a structured RPC protocol for partitioning and aggregating work.",
    architectureSummary:
      "gRPC coordinator-worker architecture using Protocol Buffers to dispatch partitioned matrix workloads across remote processes and reassemble results.",
    impact:
      "Demonstrates typed RPC service contracts, workload partitioning, and distributed result aggregation over gRPC.",
    description:
      "Distributed matrix multiplication system using gRPC and Protocol Buffers to partition computation across worker nodes and assemble final outputs.",
    highlights: [
      "Typed gRPC service contracts defined with Protocol Buffers",
      "Coordinator partitioning matrices for parallel worker execution",
      "Aggregates partial worker responses into the final output matrix"
    ],
    architecture: {
      protocol: "gRPC + Protocol Buffers",
      topology: "Coordinator dispatching partitioned tasks to compute workers"
    },
    metricsRubric: "Engineering Rubric (0–100)",
    metrics: {
      backendComplexity: 88,
      databaseArchitecture: 65,
      testCoverage: 76,
      systemsLogic: 93,
      productionReadiness: 80
    }
  },
  {
    id: "multi-db-benchmark",
    name: "Multi-DB Benchmark Suite",
    subtitle: "Dockerized Postgres, MongoDB, SQL Server & Redis Benchmarks",
    featured: false,
    roleTracks: ["all", "ai-systems", "backend"],
    liveUrl: null,
    githubUrl: "https://github.com/Abaidullah9/multi-db-benchmark-suite",
    category: "systems",
    tags: ["python", "postgresql", "mongodb", "sqlserver", "redis", "docker"],
    status: "PERFORMANCE BENCHMARK",
    kind: "Performance Engineering Tool",
    updated: "2026-12-13",
    problem:
      "Database selection debates often rely on vendor claims rather than empirical latency measurements under identical workloads.",
    architectureSummary:
      "Docker Compose CLI benchmarking suite running identical CRUD, JOIN, aggregation, and indexed query workloads across PostgreSQL, MongoDB, SQL Server, and Redis via Python drivers.",
    impact:
      "Exports reproducible p50/p95/p99 latency telemetry, raw CSV logs, and comparative Matplotlib charts across 4 database engines.",
    description:
      "Automated cross-database performance benchmarking CLI comparing SQL Server, PostgreSQL, MongoDB, and Redis on identical synthetic datasets and query workloads.",
    highlights: [
      "Docker Compose spin-up for all 4 database engines",
      "Benchmarks CRUD, JOINs, aggregations, and indexed vs non-indexed queries",
      "Exports p50/p95/p99 latency telemetry, CSV logs, and Matplotlib charts"
    ],
    architecture: {
      language: "Python, SQLAlchemy, PyMongo, Redis-py, pyodbc",
      visualization: "Pandas & Matplotlib comparative latency plots",
      infra: "Docker Compose multi-engine test cluster"
    },
    metricsRubric: "Engineering Rubric (0–100)",
    metrics: {
      backendComplexity: 88,
      databaseArchitecture: 98,
      testCoverage: 84,
      systemsLogic: 94,
      productionReadiness: 90
    }
  },
  {
    id: "mini-compiler-cpp",
    name: "Mini-Compiler (C++)",
    subtitle: "Flex/Bison Front-End, Semantic Analyzer & TAC Optimizer",
    featured: false,
    roleTracks: ["all", "ai-systems"],
    liveUrl: null,
    githubUrl: "https://github.com/Abaidullah9/mini-compiler-cpp",
    category: "systems",
    tags: ["cpp", "flex", "bison", "ast", "tac", "compiler"],
    status: "COMPILER DESIGN",
    kind: "Systems Engineering",
    updated: "2026-12-13",
    problem:
      "Translating structured source code into optimized intermediate representations requires rigorous lexical, syntactic, and scope validation.",
    architectureSummary:
      "C++17 compiler pipeline using Flex for lexical scanning, Bison/Yacc for LALR(1) AST parsing, scoped symbol tables, semantic checks, Three-Address Code (TAC) emission, and constant-folding / dead-code optimization.",
    impact:
      "Complete end-to-end educational compiler front-end and intermediate optimizer reinforcing the systems foundations behind Litho.",
    description:
      "C++ compiler front-end and TAC optimizer implementing Flex tokenization, Bison LALR(1) parsing, symbol-table scoping, semantic validation, and basic-block optimizations.",
    highlights: [
      "Lexical scanner in Flex and LALR(1) AST parser in Bison/Yacc",
      "Scope-aware symbol table with static type and initialization checks",
      "Three-Address Code (TAC) generation with constant folding and dead code elimination"
    ],
    architecture: {
      core: "C++17, Flex, Bison / Yacc",
      ir: "Three-Address Code (TAC) & Quadruples",
      algorithms: "LALR(1) parsing, AST traversal, CFG optimization"
    },
    metricsRubric: "Engineering Rubric (0–100)",
    metrics: {
      backendComplexity: 90,
      databaseArchitecture: 60,
      testCoverage: 82,
      systemsLogic: 98,
      productionReadiness: 84
    }
  },
  {
    id: "attendance-management-system",
    name: "Attendance Management System",
    subtitle: "Live Enterprise Roster & Attendance Tracking Portal",
    featured: false,
    roleTracks: ["all", "fullstack"],
    liveUrl: "https://attendance-management-system-weld.vercel.app",
    githubUrl: "https://github.com/Abaidullah9/attendance-management-system",
    category: "fullstack",
    tags: ["typescript", "react", "csharp", "aspnet", "sqlserver", "vercel"],
    status: "LIVE ON VERCEL",
    kind: "Full-Stack Enterprise Portal",
    updated: "2026-12-13",
    problem:
      "Manual attendance sheets introduce duplicate records, slow monthly roll-ups, and limited visibility across administrative roles.",
    architectureSummary:
      "TypeScript + React frontend deployed on Vercel paired with a C# / ASP.NET Core REST API (`AMS.API`) backed by SQL Server relational schemas.",
    impact:
      "Live production deployment tracking real-time punch logs, leave status, duplicate checks, and monthly attendance percentages.",
    description:
      "Enterprise attendance and roster tracking portal featuring role-based views, duplicate-check validation, leave breakdowns, and reporting dashboards.",
    highlights: [
      "TypeScript/React frontend deployed live on Vercel",
      "C# / ASP.NET Core REST API with SQL Server relational persistence",
      "Role-based dashboards with monthly percentages and audit trails"
    ],
    architecture: {
      frontend: "TypeScript, React, Vercel SPA",
      backend: "C# / ASP.NET Core REST API (AMS.API)",
      database: "SQL Server indexed attendance schemas"
    },
    metricsRubric: "Engineering Rubric (0–100)",
    metrics: {
      backendComplexity: 86,
      databaseArchitecture: 85,
      testCoverage: 78,
      systemsLogic: 83,
      productionReadiness: 92
    }
  },
  {
    id: "habitflow-flutter",
    name: "HabitFlow",
    subtitle: "Offline-First Flutter Habit Tracker Powered by Hive CE",
    featured: false,
    roleTracks: ["all", "mobile"],
    liveUrl: null,
    githubUrl: "https://github.com/Abaidullah9/HabitFlow",
    category: "mobile",
    tags: ["flutter", "dart", "hive-ce", "offline-first", "mobile"],
    status: "FLUTTER · HIVE CE",
    kind: "Mobile Application",
    updated: "2026-12-13",
    problem:
      "Lightweight habit trackers should respond instantaneously offline without forcing users to wait on network round-trips or account setup.",
    architectureSummary:
      "Cross-platform Flutter and Dart application storing habit data locally via Hive CE for low-latency offline persistence.",
    impact:
      "Fast, self-contained local persistence architecture ideal for daily mobile tracking without cloud dependency.",
    description:
      "Cross-platform habit tracking mobile app built with Flutter, Dart, and Hive CE local storage for instant offline-first usage.",
    highlights: [
      "Local-first persistence powered by Hive CE",
      "Built with Flutter and Dart for responsive cross-platform mobile UX",
      "Zero mandatory cloud dependency for everyday habit tracking"
    ],
    architecture: {
      mobile: "Flutter, Dart",
      storage: "Hive CE local key-value database"
    },
    metricsRubric: "Engineering Rubric (0–100)",
    metrics: {
      backendComplexity: 68,
      databaseArchitecture: 76,
      testCoverage: 75,
      systemsLogic: 78,
      productionReadiness: 84
    }
  },
  {
    id: "bitenow-flutter",
    name: "BiteNow",
    subtitle: "5-Role Food Ordering & Delivery Platform on Firebase",
    featured: false,
    roleTracks: ["all", "mobile"],
    liveUrl: null,
    githubUrl: "https://github.com/Abaidullah9/Bitenow",
    repoPrivate: true,
    category: "mobile",
    tags: ["flutter", "dart", "gorouter", "provider", "firebase", "firestore"],
    status: "5-ROLE FIREBASE APP",
    kind: "Multi-Role Mobile & Web App",
    updated: "2026-12-13",
    problem:
      "Food ordering workflows break down when customer, kitchen, rider, store, and admin states drift out of sync across separate apps.",
    architectureSummary:
      "Flutter + GoRouter + Provider unified codebase backed by Firebase Auth, Cloud Firestore real-time streams, and Cloud Functions guarding 5 distinct role portals.",
    impact:
      "Synchronizes Customer, Kitchen, Rider, Store Admin, and Super Admin workflows with live rider chat, promo codes, PDF financial reports, and WCAG 2.1 AA+ UI.",
    description:
      "Multi-role food ordering and delivery platform uniting five guarded portals on Firebase Auth, Firestore real-time streams, and Cloud Functions.",
    highlights: [
      "5 role-guarded portals: Customer, Kitchen, Rider, Store Admin, Super Admin",
      "Firebase Auth, Cloud Firestore real-time streams, and Cloud Functions",
      "Live rider chat, promo codes, PDF financial reports, and WCAG 2.1 AA+ contrast targets"
    ],
    architecture: {
      client: "Flutter, Dart, GoRouter, Provider",
      cloud: "Firebase Auth, Cloud Firestore, Cloud Functions"
    },
    metricsRubric: "Engineering Rubric (0–100)",
    metrics: {
      backendComplexity: 84,
      databaseArchitecture: 83,
      testCoverage: 78,
      systemsLogic: 84,
      productionReadiness: 88
    }
  },
  {
    id: "rag-pyforge-academy",
    name: "RAG & PyForge Interactive Academy",
    subtitle: "Hands-On RAG, Vector Retrieval, FastAPI & Deep Learning Labs",
    featured: false,
    roleTracks: ["all", "ai-systems"],
    liveUrl: null,
    githubUrl: "https://github.com/Abaidullah9/rag-pyforge-interactive-academy",
    category: "ai",
    tags: ["python", "rag", "embeddings", "fastapi", "deep-learning", "llm"],
    status: "AI & RAG LABS",
    kind: "Interactive AI Curriculum",
    updated: "2026-12-13",
    problem:
      "Moving from LLM prompting to reliable retrieval systems requires runnable experiments covering chunking, embeddings, retrieval quality, and API serving.",
    architectureSummary:
      "Self-contained Python learning modules and FastAPI exercises demonstrating chunking strategies, dense embeddings, vector similarity retrieval, and deep-learning fundamentals.",
    impact:
      "Consolidates reproducible hands-on labs supporting practical RAG and Python AI backend engineering.",
    description:
      "Self-contained interactive labs covering document chunking, embeddings, vector retrieval, FastAPI serving, and deep-learning fundamentals.",
    highlights: [
      "Runnable RAG labs covering chunking, embeddings, and vector retrieval",
      "FastAPI backend exercises integrated with ML and LLM workflows",
      "Grounded in skills built during the iCodeGuru × Pak Angels GenAI cohort"
    ],
    architecture: {
      language: "Python, FastAPI",
      ai: "Chunking, embeddings, vector similarity retrieval, Deep Learning"
    },
    metricsRubric: "Engineering Rubric (0–100)",
    metrics: {
      backendComplexity: 82,
      databaseArchitecture: 78,
      testCoverage: 76,
      systemsLogic: 86,
      productionReadiness: 82
    }
  },
  {
    id: "eco-advisor-ai",
    name: "ECO Advisor AI Chatbot",
    subtitle: "Conversational Sustainability Assistant via OpenRouter",
    featured: false,
    roleTracks: ["all", "ai-systems"],
    liveUrl: null,
    githubUrl: "https://github.com/Abaidullah9/eco-advisor-ai-chatbot",
    category: "ai",
    tags: ["javascript", "nodejs", "express", "openrouter", "llm", "prompt-engineering"],
    status: "AI CHATBOT",
    kind: "AI Web Assistant",
    updated: "2026-12-13",
    problem:
      "Generic sustainability tips rarely translate into practical household energy and recycling actions tailored to user context.",
    architectureSummary:
      "Node.js + Express backend connected to OpenRouter LLM APIs with structured prompt templates and lightweight conversational state management.",
    impact:
      "Delivers focused, actionable energy-efficiency and carbon-reduction guidance through a clean web chat interface.",
    description:
      "Conversational sustainability advisor built with Node.js, Express, and OpenRouter LLM APIs using tailored prompt engineering.",
    highlights: [
      "Prompt-engineered recommendations for energy efficiency and recycling",
      "Node.js + Express integration with OpenRouter LLM endpoints",
      "Lightweight JavaScript client with conversational state flow"
    ],
    architecture: {
      backend: "Node.js, Express, OpenRouter API client",
      frontend: "JavaScript, prompt templates"
    },
    metricsRubric: "Engineering Rubric (0–100)",
    metrics: {
      backendComplexity: 78,
      databaseArchitecture: 68,
      testCoverage: 74,
      systemsLogic: 80,
      productionReadiness: 83
    }
  }
];
