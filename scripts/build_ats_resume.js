import fs from "fs";
import path from "path";
import { execFileSync } from "child_process";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, "..");

const sharedStyles = `
  @page {
    size: letter;
    margin: 0.28in 0.38in 0.26in 0.38in;
  }
  * {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
  body {
    font-family: "Liberation Sans", "DejaVu Sans", Arial, Helvetica, sans-serif;
    color: #111827;
    background: #ffffff;
    font-size: 8.5pt;
    line-height: 1.24;
  }
  code {
    font-family: "Liberation Mono", "DejaVu Sans Mono", monospace;
    font-size: 7.9pt;
  }
  a {
    color: #1d4ed8;
    text-decoration: none;
  }
  .header {
    text-align: center;
    border-bottom: 1.5px solid #111827;
    padding-bottom: 4.5px;
    margin-bottom: 6px;
  }
  .header h1 {
    font-size: 17.5pt;
    font-weight: 700;
    letter-spacing: 0.04em;
    text-transform: uppercase;
    color: #000000;
    line-height: 1.08;
    margin-bottom: 2px;
  }
  .header .title-sub {
    font-size: 8.9pt;
    font-weight: 600;
    color: #1f2937;
    margin-bottom: 2px;
  }
  .contact-line {
    font-size: 7.95pt;
    color: #374151;
    line-height: 1.28;
  }
  .contact-line a {
    color: #1e3a8a;
    font-weight: 500;
  }
  .sep {
    color: #9ca3af;
    margin: 0 4px;
  }
  .section {
    margin-bottom: 5.5px;
  }
  .section:last-child {
    margin-bottom: 0;
  }
  .section-title {
    font-size: 8.8pt;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    color: #000000;
    border-bottom: 1px solid #374151;
    padding-bottom: 1px;
    margin-bottom: 3.5px;
  }
  .summary-text {
    font-size: 8.2pt;
    line-height: 1.26;
    color: #1f2937;
  }
  .entry {
    margin-bottom: 4.2px;
    page-break-inside: avoid;
  }
  .entry:last-child {
    margin-bottom: 0;
  }
  .entry-header {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    gap: 8px;
    font-size: 8.55pt;
    line-height: 1.22;
  }
  .entry-title {
    font-weight: 700;
    color: #000000;
  }
  .entry-title a {
    color: #000000;
    font-weight: 700;
  }
  .entry-meta {
    font-size: 7.9pt;
    color: #374151;
    font-weight: 600;
    white-space: nowrap;
    flex-shrink: 0;
  }
  .entry-sub {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    gap: 8px;
    font-size: 7.95pt;
    font-style: italic;
    color: #374151;
    margin-bottom: 1.5px;
    line-height: 1.2;
  }
  .entry-sub a {
    font-style: normal;
    font-size: 7.75pt;
    color: #1e3a8a;
  }
  ul.bullets {
    margin-left: 13px;
    margin-top: 1px;
  }
  ul.bullets li {
    font-size: 8.15pt;
    line-height: 1.24;
    color: #1f2937;
    margin-bottom: 1.6px;
  }
  ul.bullets li:last-child {
    margin-bottom: 0;
  }
  ul.bullets li strong {
    color: #000000;
    font-weight: 600;
  }
  .skills-list {
    font-size: 8.15pt;
    line-height: 1.27;
    color: #1f2937;
  }
  .skill-line {
    margin-bottom: 1.4px;
  }
  .skill-line:last-child {
    margin-bottom: 0;
  }
  .skill-line strong {
    color: #000000;
    font-weight: 700;
  }
  .compact-line {
    font-size: 8.1pt;
    line-height: 1.25;
    color: #1f2937;
    margin-bottom: 1.5px;
  }
  .compact-line:last-child {
    margin-bottom: 0;
  }
  .compact-line strong {
    color: #000000;
    font-weight: 700;
  }
`;

const headerHtml = (subtitle) => `
  <header class="header">
    <h1>Abaid Ullah Bhatti</h1>
    <div class="title-sub">${subtitle}</div>
    <div class="contact-line">
      Lahore, Pakistan<span class="sep">|</span>+92-327-9399269<span class="sep">|</span><a href="mailto:abaidullah99999@gmail.com">abaidullah99999@gmail.com</a>
    </div>
    <div class="contact-line">
      <a href="https://abaid-ullah-portfolio.onrender.com">abaid-ullah-portfolio.onrender.com</a><span class="sep">|</span><a href="https://github.com/Abaidullah9">github.com/Abaidullah9</a><span class="sep">|</span><a href="https://www.linkedin.com/in/abaidullah-bhatti-579b98290">linkedin.com/in/abaidullah-bhatti-579b98290</a>
    </div>
  </header>
`;

const fullStackHtml = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<title>Abaid Ullah Bhatti — Full-Stack & Backend Software Engineer Resume</title>
<style>${sharedStyles}</style>
</head>
<body>
  ${headerHtml("Full-Stack &amp; Backend Software Engineer &bull; TypeScript &bull; Node.js &bull; Next.js")}

  <section class="section">
    <div class="section-title">Summary</div>
    <p class="summary-text">
      Computer Science undergraduate (UET Lahore, Class of 2027) and former Software Engineering Intern at Quaid Ventures / Tracking with production experience shipping TypeScript, Node.js, Express 5, Next.js 16, PostgreSQL, and MongoDB systems. Proven track record in multi-tenant API architecture, row-level transactional concurrency, event-driven Kafka/Redis pipelines, automated testing (214 passing Jest/Supertest tests), and full-stack product delivery.
    </p>
  </section>

  <section class="section">
    <div class="section-title">Education</div>
    <div class="entry">
      <div class="entry-header">
        <span class="entry-title">University of Engineering and Technology (UET), Lahore</span>
        <span class="entry-meta">2023 &ndash; Expected 2027</span>
      </div>
      <div class="entry-sub">
        <span>B.S. in Computer Science (7th Semester) &bull; CGPA: 3.351 / 4.00</span>
        <span>Lahore, Pakistan</span>
      </div>
      <p class="compact-line"><strong>Honors:</strong> Government Merit-Based Academic Scholarship (2020&ndash;2025) &bull; Prime Minister&rsquo;s Merit Laptop Scheme.</p>
      <p class="compact-line"><strong>Core Coursework:</strong> Data Structures &amp; Algorithms, Object-Oriented Programming, Database Systems, Operating Systems, Computer Networks, Compiler Construction, Software Engineering.</p>
    </div>
  </section>

  <section class="section">
    <div class="section-title">Technical Skills</div>
    <div class="skills-list">
      <p class="skill-line"><strong>Languages:</strong> TypeScript, JavaScript (ES6+), Python, SQL, C/C++, C#, HTML5, CSS3</p>
      <p class="skill-line"><strong>Frontend:</strong> Next.js 16 (App Router), React 18/19, Redux Toolkit, Tailwind CSS, Vite, shadcn/ui, Responsive Design</p>
      <p class="skill-line"><strong>Backend &amp; APIs:</strong> Node.js, Express 5, FastAPI, ASP.NET Core, REST APIs, Socket.IO, Apache Kafka, JWT/httpOnly Cookies, RBAC, Stripe Webhooks</p>
      <p class="skill-line"><strong>Databases &amp; Infra:</strong> PostgreSQL, Prisma 7, MongoDB (Mongoose 9, Atlas), Redis, Supabase, Docker, Caddy TLS, Linux/Bash, GitHub Actions CI/CD</p>
      <p class="skill-line"><strong>Testing &amp; Tooling:</strong> Jest, Supertest, Vitest, Playwright E2E, Postman/Newman, Swagger/OpenAPI 3.0, Git, Zod, Pino</p>
    </div>
  </section>

  <section class="section">
    <div class="section-title">Work Experience</div>

    <div class="entry">
      <div class="entry-header">
        <span class="entry-title">Software Engineering Intern &mdash; Quaid Ventures / Tracking</span>
        <span class="entry-meta">Jun 2026 &ndash; Aug 2026</span>
      </div>
      <div class="entry-sub">
        <span>Lahore, Pakistan &bull; Full-Stack &amp; Backend Engineering</span>
        <span>
          <a href="https://github.com/Abaidullah9/portfolio/blob/master/public/credentials/quaid-ventures-experience-letter.png">Experience Letter</a> &middot;
          <a href="https://github.com/Abaidullah9/portfolio/blob/master/public/credentials/tracking-internship-certificate.png">Certificate</a>
        </span>
      </div>
      <ul class="bullets">
        <li>Architected the modular backend for <strong>Humify</strong>, a multi-tenant Enterprise HR Portal spanning <strong>19 business domains</strong> (Express 5, TypeScript, MongoDB/Mongoose 9, <code>AsyncLocalStorage</code> tenant scoping, httpOnly JWT cookies, action-based RBAC, statutory payroll rule-hash signoff), verified by <strong>30 Jest/Supertest suites (214 passing tests)</strong> and Playwright E2E.</li>
        <li>Engineered a high-concurrency <strong>Inventory Management API</strong> (TypeScript, Express 5, PostgreSQL, Prisma 7, Zod, Vitest) using row-level locking and atomic transactions to eliminate race conditions and negative-stock overselling.</li>
        <li>Built event-driven asynchronous task pipelines with <strong>Apache Kafka</strong> and <strong>Redis</strong> (caching, real-time analytics, lease-guarded background jobs), plus a full-duplex <strong>Socket.IO + Kafka</strong> JWT-authenticated real-time chat engine.</li>
        <li>Developed <strong>Shop.co</strong>, a production TypeScript/React/Express e-commerce platform with refresh-token cookie rotation, guest-to-user cart merging, Stripe Checkout + verified webhooks, and atomic MongoDB stock transactions.</li>
        <li>Conducted targeted root-cause debugging and QA on flagship platform <strong>Shipr</strong>, resolving complex AI workflow defects to strengthen data accuracy and runtime reliability.</li>
      </ul>
    </div>

    <div class="entry">
      <div class="entry-header">
        <span class="entry-title">Generative AI Application Developer Intern &mdash; iCodeGuru &times; Pak Angels</span>
        <span class="entry-meta">May 2025 &ndash; Aug 2025</span>
      </div>
      <div class="entry-sub">
        <span>Remote &bull; Silicon Valley GenAI Training &bull; Top Performer (Cert ID: 322056cbc677032d)</span>
        <span><a href="https://github.com/Abaidullah9/portfolio/blob/master/public/credentials/pak-angels-genai-certificate.jpg">Verified Certificate</a></span>
      </div>
      <ul class="bullets">
        <li>Awarded <strong>Top Performer</strong> in Silicon Valley Generative AI training; built Python LLM API integrations implementing RAG pipelines, chunking, embeddings, vector similarity retrieval, and structured prompt engineering.</li>
      </ul>
    </div>
  </section>

  <section class="section">
    <div class="section-title">Selected Engineering Projects</div>

    <div class="entry">
      <div class="entry-header">
        <span class="entry-title"><a href="https://github.com/Litho-MD">Litho Publishing Ecosystem</a> &mdash; UET Capstone FYP</span>
        <span class="entry-meta">Python, Next.js 16, Express 5, Supabase, Tectonic</span>
      </div>
      <div class="entry-sub">
        <span>Compiler &amp; Backend Engine Lead &bull; Shared Interpreter, Template Marketplace &amp; Golden-PDF CI</span>
        <span>2024 &ndash; Present</span>
      </div>
      <ul class="bullets">
        <li>Architected the schema-validated CommonMark AST-to-LaTeX template-binding compiler and Jinja2 code generator powering Litho&rsquo;s shared <code>Interpreter</code> facade across CLI, FastAPI service, and MCP server with lossless XMP source recovery.</li>
        <li>Trimmed a custom Tectonic TeX fork with precompiled formats, cutting PDF compile times by <strong>over 40%</strong>, and built an automated golden-PDF visual regression CI harness across thesis, IEEE, and technical book templates.</li>
        <li>Contributed to the <strong>Litho Template Marketplace</strong> (Next.js 16 App Router, Express 5, Supabase PostgreSQL, Docker) featuring multi-token search (<code>tag:</code>, <code>kind:</code>), dual-pane preview, and admin moderation workflows.</li>
      </ul>
    </div>

    <div class="entry">
      <div class="entry-header">
        <span class="entry-title"><a href="https://github.com/Abaidullah9/locallead-ai">LocalLead AI</a> &mdash; Autonomous Multi-Agent B2B Platform</span>
        <span class="entry-meta">TypeScript, Node.js, Express, React 18, Gemini/OpenAI</span>
      </div>
      <ul class="bullets">
        <li>Built a 7-stage B2B lead engine (OpenStreetMap discovery, live HTTP site auditor, research, DNS MX verification, 0&ndash;100 opportunity scorer, pitch generator with LLM + deterministic zero-key fallback, and drip outreach scheduler).</li>
      </ul>
    </div>

    <div class="entry">
      <div class="entry-header">
        <span class="entry-title"><a href="https://github.com/Abaidullah9/multi-db-benchmark-suite">Cross-Database Performance Benchmarking Suite</a></span>
        <span class="entry-meta">Python, PostgreSQL, MongoDB, SQL Server, Redis, Docker</span>
      </div>
      <ul class="bullets">
        <li>Engineered a Dockerized CLI suite measuring CRUD, JOIN, aggregation, and indexed query workloads across 4 database engines, exporting p50/p95/p99 latency telemetry, CSV logs, and Matplotlib comparison charts.</li>
      </ul>
    </div>
  </section>

  <section class="section">
    <div class="section-title">Leadership &amp; Additional Experience</div>
    <p class="compact-line"><strong>UET ACM Student Chapter &mdash; Event Management Coordinator (2023&ndash;Present):</strong> Coordinated technical workshops, coding bootcamps, and hackathons for 300+ CS students; volunteer outreach with Kaar-e-Kamal Welfare (Muridke).</p>
    <p class="compact-line"><strong>Open-Source &amp; Live Links:</strong> 20+ GitHub repositories including <a href="https://github.com/Abaidullah9/HR-Portal-Backend">HR-Portal-Backend</a>, <a href="https://github.com/Abaidullah9/HR-Portal-Frontend">HR-Portal-Frontend</a>, <a href="https://github.com/Abaidullah9/Shop.co">Shop.co</a> (<a href="https://shop-co-rust-phi.vercel.app/">live</a>), <a href="https://github.com/Abaidullah9/inventory-management-api">Inventory API</a>, <a href="https://github.com/Abaidullah9/realtime-socket-kafka-server">Socket+Kafka Server</a>, and <a href="https://github.com/Abaidullah9/attendance-management-system">Attendance System</a> (<a href="https://attendance-management-system-weld.vercel.app/">live</a>).</p>
  </section>
</body>
</html>
`;

const aiEngineerHtml = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<title>Abaid Ullah Bhatti — AI, LLM & Agent Systems Engineer Resume</title>
<style>${sharedStyles}</style>
</head>
<body>
  ${headerHtml("AI / LLM &amp; Agent Systems Engineer &bull; Python &bull; TypeScript &bull; MCP &bull; RAG")}

  <section class="section">
    <div class="section-title">Summary</div>
    <p class="summary-text">
      Computer Science undergraduate (UET Lahore, Class of 2027) and <strong>Pak Angels Silicon Valley GenAI Top Performer</strong> specializing in production LLM systems, Model Context Protocol (MCP) ecosystems, multi-agent orchestration, RAG pipelines, and reliable Python/TypeScript backends. Hands-on experience debugging AI workflows at Quaid Ventures / Tracking, leading compiler architecture for Litho (FYP), and building tested full-stack AI platforms.
    </p>
  </section>

  <section class="section">
    <div class="section-title">Education</div>
    <div class="entry">
      <div class="entry-header">
        <span class="entry-title">University of Engineering and Technology (UET), Lahore</span>
        <span class="entry-meta">2023 &ndash; Expected 2027</span>
      </div>
      <div class="entry-sub">
        <span>B.S. in Computer Science (7th Semester) &bull; CGPA: 3.351 / 4.00</span>
        <span>Lahore, Pakistan</span>
      </div>
      <p class="compact-line"><strong>Honors:</strong> Government Merit-Based Academic Scholarship (2020&ndash;2025) &bull; Prime Minister&rsquo;s Merit Laptop Scheme.</p>
      <p class="compact-line"><strong>Core Coursework:</strong> Artificial Intelligence, Machine Learning, Natural Language Processing, Data Structures &amp; Algorithms, Database Systems, Operating Systems, Compiler Construction.</p>
    </div>
  </section>

  <section class="section">
    <div class="section-title">Technical Skills</div>
    <div class="skills-list">
      <p class="skill-line"><strong>AI, LLMs &amp; Agents:</strong> Model Context Protocol (MCP: stdio, SSE, Streamable HTTP), Multi-Agent Orchestration, RAG, Chunking &amp; Embeddings, Vector Databases, Prompt &amp; Context Engineering, Schema-Constrained Generation, Gemini &amp; OpenAI APIs</p>
      <p class="skill-line"><strong>ML / DL / NLP:</strong> PyTorch (CNNs), Scikit-learn (Random Forest, Naive Bayes), N-gram Language Models with Smoothing, POS Tagging, Model Evaluation</p>
      <p class="skill-line"><strong>Languages &amp; Backend:</strong> Python, FastAPI, TypeScript, Node.js, Express 5, Next.js 16, React 18/19, SQL, C/C++, REST APIs, SSE, Socket.IO</p>
      <p class="skill-line"><strong>Data, Infra &amp; Testing:</strong> PostgreSQL, Prisma 7, MongoDB (Mongoose 9), Redis, Apache Kafka, Supabase, Docker, GitHub Actions CI, Jest, Supertest, Vitest, Playwright</p>
      <p class="skill-line"><strong>Agentic Dev Workflows:</strong> Claude Code, MCP Toolchains, <code>AGENTS.md</code> / <code>SKILL.md</code> Playbooks, Spec-Driven &amp; Verification-First AI Engineering</p>
    </div>
  </section>

  <section class="section">
    <div class="section-title">Work Experience</div>

    <div class="entry">
      <div class="entry-header">
        <span class="entry-title">Generative AI Application Developer Intern &mdash; iCodeGuru &times; Pak Angels</span>
        <span class="entry-meta">May 2025 &ndash; Aug 2025</span>
      </div>
      <div class="entry-sub">
        <span>Remote &bull; Silicon Valley GenAI Program &bull; Top Performer (Cert ID: 322056cbc677032d)</span>
        <span><a href="https://github.com/Abaidullah9/portfolio/blob/master/public/credentials/pak-angels-genai-certificate.jpg">Verified Certificate</a></span>
      </div>
      <ul class="bullets">
        <li>Awarded <strong>Top Performer</strong> in the Silicon Valley Generative AI Application Developer cohort for building end-to-end LLM applications backed by Python APIs.</li>
        <li>Implemented Retrieval-Augmented Generation (<strong>RAG</strong>) workflows combining document chunking, dense embeddings, vector similarity retrieval, prompt engineering, and grounded response evaluation.</li>
      </ul>
    </div>

    <div class="entry">
      <div class="entry-header">
        <span class="entry-title">Software Engineering Intern &mdash; Quaid Ventures / Tracking</span>
        <span class="entry-meta">Jun 2026 &ndash; Aug 2026</span>
      </div>
      <div class="entry-sub">
        <span>Lahore, Pakistan &bull; AI Workflow QA &amp; Backend Systems</span>
        <span>
          <a href="https://github.com/Abaidullah9/portfolio/blob/master/public/credentials/quaid-ventures-experience-letter.png">Experience Letter</a> &middot;
          <a href="https://github.com/Abaidullah9/portfolio/blob/master/public/credentials/tracking-internship-certificate.png">Certificate</a>
        </span>
      </div>
      <ul class="bullets">
        <li>Performed targeted root-cause debugging and QA on complex <strong>AI workflows in Shipr</strong> (flagship product), diagnosing failure modes and shipping fixes that improved data accuracy and runtime reliability.</li>
        <li>Built asynchronous event-driven backends with <strong>Apache Kafka</strong> and <strong>Redis</strong>, a JWT-authenticated <strong>Socket.IO + Kafka</strong> real-time engine, and row-locked transactional PostgreSQL/Prisma 7 inventory APIs.</li>
        <li>Architected the 19-domain <strong>Humify</strong> HR Portal backend (Express 5, TypeScript, MongoDB, <code>AsyncLocalStorage</code> tenant scoping, action-based RBAC), backed by <strong>30 Jest/Supertest suites (214 passing tests)</strong> and Playwright E2E.</li>
      </ul>
    </div>
  </section>

  <section class="section">
    <div class="section-title">AI, MCP &amp; Systems Projects</div>

    <div class="entry">
      <div class="entry-header">
        <span class="entry-title"><a href="https://github.com/Litho-MD">Litho Publishing &amp; MCP Ecosystem</a> &mdash; UET Capstone FYP</span>
        <span class="entry-meta">Python, CommonMark AST, Jinja2, FastAPI, MCP, Tectonic</span>
      </div>
      <div class="entry-sub">
        <span>Compiler &amp; Backend Engine Lead &bull; Integrated with CLI, FastAPI &amp; <code>litho-mcp</code></span>
        <span>2024 &ndash; Present</span>
      </div>
      <ul class="bullets">
        <li>Engineered the schema-validated CommonMark AST-to-LaTeX template-binding compiler and Jinja2 code generator powering Litho&rsquo;s shared <code>Interpreter</code> facade consumed identically by the CLI, hosted FastAPI service, and <strong><code>litho-mcp</code></strong> (9-tool MCP server over stdio, SSE, and streamable-http with URI resources and path-jailed boundaries).</li>
        <li>Trimmed a Tectonic TeX engine fork with precompiled formats to accelerate PDF compilation by <strong>over 40%</strong>, with lossless XMP source recovery and an automated golden-PDF visual regression CI harness.</li>
      </ul>
    </div>

    <div class="entry">
      <div class="entry-header">
        <span class="entry-title"><a href="https://github.com/Abaidullah9/locallead-ai">LocalLead AI</a> &mdash; 7-Stage Autonomous B2B Agent Pipeline</span>
        <span class="entry-meta">TypeScript, Express, React 18, Gemini/OpenAI, Docker</span>
      </div>
      <ul class="bullets">
        <li>Architected a 7-stage automated pipeline: <em>Discovery</em> (OpenStreetMap) &rarr; <em>Live HTTP Website Auditor</em> &rarr; <em>Research</em> &rarr; <em>0&ndash;100 Opportunity Scorer</em> &rarr; <em>Personalized Pitch Generator</em> (Gemini/OpenAI API + deterministic zero-key fallback) &rarr; <em>DNS MX Verification</em> &rarr; <em>Drip Outreach Scheduler</em> with anti-spam safeguards.</li>
      </ul>
    </div>

    <div class="entry">
      <div class="entry-header">
        <span class="entry-title">Urdu Handwritten Character Recognition &amp; NLP / RAG Labs</span>
        <span class="entry-meta">PyTorch, Scikit-learn, Python, FastAPI, RAG</span>
      </div>
      <ul class="bullets">
        <li>Trained and benchmarked <strong>PyTorch CNN</strong> and <strong>Scikit-learn Random Forest</strong> classifiers on a 120,000-image handwritten Urdu dataset; implemented smoothed N-gram language models, POS taggers, and Naive Bayes text classifiers.</li>
        <li>Built <a href="https://github.com/Abaidullah9/rag-pyforge-interactive-academy">RAG &amp; PyForge Interactive Academy</a> &mdash; self-contained labs covering chunking, embeddings, vector retrieval, FastAPI, and Deep Learning &mdash; plus <a href="https://github.com/Abaidullah9/eco-advisor-ai-chatbot">ECO Advisor AI Chatbot</a> (Node.js, Express, OpenRouter).</li>
      </ul>
    </div>

    <div class="entry">
      <div class="entry-header">
        <span class="entry-title"><a href="https://github.com/Abaidullah9/multi-db-benchmark-suite">Cross-DB Benchmarking Suite</a> &amp; <a href="https://github.com/Abaidullah9/HR-Portal-Backend">Humify Enterprise Backend</a></span>
        <span class="entry-meta">Python, TypeScript, Postgres, MongoDB, Redis, Kafka</span>
      </div>
      <ul class="bullets">
        <li>Automated Dockerized performance benchmarking across PostgreSQL, MongoDB, SQL Server, and Redis (p50/p95/p99 latency); shipped multi-tenant TypeScript/Next.js 16 production apps backed by 214 Jest/Supertest tests and Playwright E2E.</li>
      </ul>
    </div>
  </section>

  <section class="section">
    <div class="section-title">Credentials, Honors &amp; Leadership</div>
    <p class="compact-line"><strong>Verified Credentials:</strong> Pak Angels Silicon Valley GenAI Top Performer (ID: <code>322056cbc677032d</code>) &bull; Quaid Ventures Experience Letter &bull; Tracking IT Internship Certificate (Aug 2026) &bull; Government Merit Scholarship (2020&ndash;2025).</p>
    <p class="compact-line"><strong>Leadership:</strong> UET ACM Student Chapter Event Coordinator (workshops &amp; hackathons for 300+ CS students) &bull; Volunteer, Kaar-e-Kamal Welfare (Muridke).</p>
  </section>
</body>
</html>
`;

const flutterHtml = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<title>Abaid Ullah Bhatti — Flutter & Dart Mobile Engineer Resume</title>
<style>${sharedStyles}</style>
</head>
<body>
  ${headerHtml("Flutter &amp; Dart Mobile Engineer &bull; Cross-Platform &bull; Offline-First &bull; Full-Stack APIs")}

  <section class="section">
    <div class="section-title">Summary</div>
    <p class="summary-text">
      Computer Science undergraduate (UET Lahore, Class of 2027) and former Software Engineering Intern at Quaid Ventures / Tracking specializing in production <strong>Flutter &amp; Dart</strong> mobile applications with Riverpod, GoRouter, Drift (SQLite) offline-first sync, Firebase, and TypeScript/Python REST backends. Track record shipping bilingual, tested mobile platforms alongside multi-tenant Express 5 and FastAPI APIs.
    </p>
  </section>

  <section class="section">
    <div class="section-title">Education</div>
    <div class="entry">
      <div class="entry-header">
        <span class="entry-title">University of Engineering and Technology (UET), Lahore</span>
        <span class="entry-meta">2023 &ndash; Expected 2027</span>
      </div>
      <div class="entry-sub">
        <span>B.S. in Computer Science (7th Semester) &bull; CGPA: 3.351 / 4.00</span>
        <span>Lahore, Pakistan</span>
      </div>
      <p class="compact-line"><strong>Honors:</strong> Government Merit-Based Academic Scholarship (2020&ndash;2025) &bull; Prime Minister&rsquo;s Merit Laptop Scheme.</p>
      <p class="compact-line"><strong>Core Coursework:</strong> Data Structures &amp; Algorithms, Object-Oriented Programming, Mobile Application Development, Database Systems, Operating Systems, Software Engineering, Computer Networks.</p>
    </div>
  </section>

  <section class="section">
    <div class="section-title">Technical Skills</div>
    <div class="skills-list">
      <p class="skill-line"><strong>Mobile (Flutter &amp; Dart):</strong> Flutter 3.x, Dart 3.x, Riverpod, Provider, GoRouter, Drift (SQLite), Dio, fl_chart, ML Kit OCR, Offline-First Sync &amp; Outbox Pattern, Localization (EN/UR), Material 3, WCAG 2.1 AA</p>
      <p class="skill-line"><strong>Backend &amp; Cloud:</strong> Firebase (Auth, Cloud Firestore, Cloud Functions), Node.js, Express 5, TypeScript, FastAPI (Python), PostgreSQL, Prisma 7, MongoDB, Redis, REST APIs, Socket.IO, Safepay &amp; Stripe Payments</p>
      <p class="skill-line"><strong>Testing &amp; Tooling:</strong> <code>flutter test</code>, <code>flutter analyze</code>, Jest, Supertest, Vitest, Pytest, Docker, Git/GitHub, Android Studio, CI/CD, Swagger/OpenAPI</p>
    </div>
  </section>

  <section class="section">
    <div class="section-title">Flutter &amp; Mobile Engineering Projects</div>

    <div class="entry">
      <div class="entry-header">
        <span class="entry-title">PaySplit Ledger (SplitWise) &mdash; Offline-Tolerant Expense &amp; Payment Platform</span>
        <span class="entry-meta">Flutter 3.x, Dart, Riverpod, Drift, Dio, ML Kit OCR</span>
      </div>
      <div class="entry-sub">
        <span>Full-Stack Mobile &amp; API Architect &bull; Express 5, Prisma, PostgreSQL, Safepay</span>
        <span>2026</span>
      </div>
      <ul class="bullets">
        <li>Built a bilingual (English/Urdu) offline-tolerant Flutter client with Riverpod state management, Drift SQLite local persistence, Dio HTTP networking, and ML Kit receipt OCR paired with an Express 5 + Prisma + PostgreSQL REST API.</li>
        <li>Engineered exact 64-bit integer minor-unit money arithmetic (eliminating floating-point drift), deterministic &le; <em>n</em>&minus;1 debt-simplification settlement plans, an append-only double-entry ledger, and Safepay payment/payout rails.</li>
        <li>Verified cross-layer correctness with shared JSON parity fixtures enforced across both mobile and backend test suites (IBAN, split parity, tax, and debt simplification).</li>
      </ul>
    </div>

    <div class="entry">
      <div class="entry-header">
        <span class="entry-title">HomeLedger &mdash; Offline-First Household Ledger Mobile App</span>
        <span class="entry-meta">Flutter 3.x, Dart, Riverpod 3, GoRouter, Drift, FastAPI</span>
      </div>
      <div class="entry-sub">
        <span>Lead Developer &bull; SQLite Outbox Sync, Tesseract OCR &amp; Statement Exports</span>
        <span>2026</span>
      </div>
      <ul class="bullets">
        <li>Architected a local-first Flutter app where every read serves from Drift SQLite and writes commit atomically to a durable outbox with idempotent <code>POST /api/sync</code> push+pull last-write-wins sync and tombstones (&ldquo;works on a plane&rdquo;).</li>
        <li>Implemented 5 split modes (equal, exact, percentage, shares, itemized receipt with largest-remainder cent reconciliation), receipt OCR, recurring bills, and monthly CSV/PDF statement sharing with seeded demo mode.</li>
        <li>Passed <strong>43 mobile tests</strong> (<code>flutter test</code>), clean <code>flutter analyze</code>, and <strong>62 backend tests</strong> (<code>pytest</code>) with zero Alembic schema drift.</li>
      </ul>
    </div>

    <div class="entry">
      <div class="entry-header">
        <span class="entry-title">BiteNow &mdash; Multi-Role Food Ordering &amp; Delivery Platform</span>
        <span class="entry-meta">Flutter, Dart, GoRouter, Provider, Firebase Suite</span>
      </div>
      <div class="entry-sub">
        <span>Mobile &amp; Web Developer &bull; Auth, Firestore, Cloud Functions</span>
        <span>2025 &ndash; 2026</span>
      </div>
      <ul class="bullets">
        <li>Built <strong>5 role-guarded portals</strong> (Customer, Kitchen, Rider, Store Admin, Super Admin) with Firebase Auth, Cloud Firestore real-time streams, and Cloud Functions supporting live rider chat, promo codes, and PDF financial reports.</li>
        <li>Delivered responsive Material UI targeting WCAG 2.1 AA+ contrast, touch-target accessibility, and reliable cross-role state flows via GoRouter and Provider.</li>
      </ul>
    </div>
  </section>

  <section class="section">
    <div class="section-title">Work Experience</div>

    <div class="entry">
      <div class="entry-header">
        <span class="entry-title">Software Engineering Intern &mdash; Quaid Ventures / Tracking</span>
        <span class="entry-meta">Jun 2026 &ndash; Aug 2026</span>
      </div>
      <div class="entry-sub">
        <span>Lahore, Pakistan &bull; Full-Stack &amp; Backend Engineering</span>
        <span>
          <a href="https://github.com/Abaidullah9/portfolio/blob/master/public/credentials/quaid-ventures-experience-letter.png">Experience Letter</a> &middot;
          <a href="https://github.com/Abaidullah9/portfolio/blob/master/public/credentials/tracking-internship-certificate.png">Certificate</a>
        </span>
      </div>
      <ul class="bullets">
        <li>Architected the 19-domain <strong>Humify</strong> HR Portal backend (Express 5, TypeScript, MongoDB/Mongoose 9, <code>AsyncLocalStorage</code> tenant scoping, action-based RBAC), backed by <strong>30 Jest/Supertest suites (214 passing tests)</strong> and Playwright E2E.</li>
        <li>Engineered a high-concurrency <strong>PostgreSQL + Prisma 7 Inventory API</strong> with row-level locks, built <strong>Kafka/Redis</strong> async pipelines and a <strong>Socket.IO + Kafka</strong> real-time messaging engine, and shipped <strong>Shop.co</strong> with Stripe Checkout.</li>
        <li>Conducted root-cause debugging and QA on complex AI workflows inside flagship platform <strong>Shipr</strong>, improving data accuracy and runtime reliability.</li>
      </ul>
    </div>

    <div class="entry">
      <div class="entry-header">
        <span class="entry-title">Generative AI Application Developer Intern &mdash; iCodeGuru &times; Pak Angels</span>
        <span class="entry-meta">May 2025 &ndash; Aug 2025</span>
      </div>
      <div class="entry-sub">
        <span>Remote &bull; Silicon Valley GenAI Training &bull; Top Performer (Cert ID: 322056cbc677032d)</span>
        <span><a href="https://github.com/Abaidullah9/portfolio/blob/master/public/credentials/pak-angels-genai-certificate.jpg">Verified Certificate</a></span>
      </div>
      <ul class="bullets">
        <li>Awarded <strong>Top Performer</strong> in Silicon Valley GenAI training; built Python LLM/RAG API integrations using embeddings, vector retrieval, and prompt engineering.</li>
      </ul>
    </div>
  </section>

  <section class="section">
    <div class="section-title">Leadership, Honors &amp; Capstone FYP</div>
    <p class="compact-line"><strong>Litho Publishing Ecosystem (UET Capstone FYP &mdash; Compiler &amp; Backend Lead):</strong> CommonMark AST-to-LaTeX compiler &amp; Jinja2 emitter, trimmed Tectonic TeX fork (&gt;40% faster PDF builds), golden-PDF visual regression CI, and Next.js 16 + Express 5 + Supabase Template Marketplace.</p>
    <p class="compact-line"><strong>UET ACM Student Chapter &mdash; Event Coordinator (2023&ndash;Present):</strong> Workshops, bootcamps &amp; hackathons for 300+ CS students &bull; Volunteer, Kaar-e-Kamal Welfare (Muridke) &bull; Government Merit Scholarship (2020&ndash;2025).</p>
  </section>
</body>
</html>
`;

function findBrowserBinary() {
  const candidates = process.platform === "win32"
    ? [
        "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
        "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe",
        "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
      ]
    : [
        "/usr/bin/google-chrome-stable",
        "/usr/bin/google-chrome",
        "/usr/bin/chromium",
        "/usr/bin/chromium-browser",
        "/snap/bin/chromium",
      ];

  for (const bin of candidates) {
    if (fs.existsSync(bin)) return bin;
  }

  // Fallback to PATH lookup on Unix
  if (process.platform !== "win32") {
    for (const cmd of ["google-chrome-stable", "google-chrome", "chromium", "chromium-browser"]) {
      try {
        const resolved = execFileSync("which", [cmd], { encoding: "utf8" }).trim();
        if (resolved) return resolved;
      } catch {
        // continue
      }
    }
  }

  throw new Error(
    `No headless Chromium/Chrome/Edge binary found. Checked: ${candidates.join(", ")}`
  );
}

function toFileUrl(filePath) {
  const normalized = path.resolve(filePath).replace(/\\/g, "/");
  return normalized.startsWith("/") ? `file://${normalized}` : `file:///${normalized}`;
}

function renderPdf(browserBin, htmlContent, htmlOutPath, pdfOutPath, distPdfPath) {
  fs.mkdirSync(path.dirname(htmlOutPath), { recursive: true });
  fs.mkdirSync(path.dirname(pdfOutPath), { recursive: true });
  fs.writeFileSync(htmlOutPath, htmlContent, "utf8");

  execFileSync(
    browserBin,
    [
      "--headless=new",
      "--disable-gpu",
      "--no-sandbox",
      "--no-pdf-header-footer",
      `--print-to-pdf=${pdfOutPath}`,
      toFileUrl(htmlOutPath),
    ],
    { stdio: "pipe" }
  );

  if (!fs.existsSync(pdfOutPath)) {
    throw new Error(`PDF generation failed: ${pdfOutPath} not created.`);
  }

  const size = fs.statSync(pdfOutPath).size;
  console.log(`Generated ${path.basename(pdfOutPath)} (${size} bytes) -> ${pdfOutPath}`);

  if (distPdfPath && fs.existsSync(path.dirname(distPdfPath))) {
    fs.copyFileSync(pdfOutPath, distPdfPath);
    console.log(`Copied to ${distPdfPath}`);
  }
}

const browserBin = findBrowserBinary();
console.log("Using browser binary:", browserBin);

renderPdf(
  browserBin,
  fullStackHtml,
  path.join(rootDir, "scripts", "resume_preview.html"),
  path.join(rootDir, "public", "Abaid_Ullah_Resume.pdf"),
  path.join(rootDir, "dist", "Abaid_Ullah_Resume.pdf")
);

renderPdf(
  browserBin,
  aiEngineerHtml,
  path.join(rootDir, "scripts", "resume_ai_preview.html"),
  path.join(rootDir, "public", "Abaid_Ullah_AI_Resume.pdf"),
  path.join(rootDir, "dist", "Abaid_Ullah_AI_Resume.pdf")
);

renderPdf(
  browserBin,
  flutterHtml,
  path.join(rootDir, "scripts", "resume_flutter_preview.html"),
  path.join(rootDir, "public", "Abaid_Ullah_Flutter_Resume.pdf"),
  path.join(rootDir, "dist", "Abaid_Ullah_Flutter_Resume.pdf")
);
