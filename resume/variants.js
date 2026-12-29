// Job-focused resumes, one per landing page (aryanneopane.com/swe, /ai, /data, /analytics, /systems).
// Same locked format as the general resume; every bullet comes from the project bank in
// ARYAN_BOOTSTRAP_CONTEXT.md. Public copies, so the phone number stays off.
module.exports = (h) => {
  const { tr, link, bullet, line, skill, project, role, sectionHeader, Paragraph, TextRun, AlignmentType,
    BLUE, FONT, NAME_SZ } = h;

  const header = () => [
    new Paragraph({ alignment: AlignmentType.CENTER, spacing: { before: 0, after: 20 },
      children: [new TextRun({ text: "ARYAN NEOPANE", bold: true, color: BLUE, size: NAME_SZ, font: FONT })] }),
    new Paragraph({ alignment: AlignmentType.CENTER, spacing: { before: 0, after: 80 }, children: [
      tr("woooj02@gmail.com | Aurora, CO | "), link("Portfolio", "https://aryanneopane.com"), tr(" | "),
      link("GitHub", "https://github.com/woooj02"), tr(" | "),
      link("LinkedIn", "https://www.linkedin.com/in/aryan-neopane-1b92b1258"),
    ] }),
  ];
  const summary = (text) => line([tr(text)], 60);
  const education = (certs = true) => [
    sectionHeader("Education"),
    line([tr("B.S. Computer Science", { bold: true }), tr(" — University of Colorado Denver · December 2023 · GPA 3.59")], 20),
    line([tr("Cybersecurity and Secure Computing Certificate", { bold: true }), tr(" — University of Colorado Denver · May 2023")], 20),
    ...(certs ? [line([tr("Certifications", { bold: true }), tr(" — Anthropic Academy: AI Fluency, Claude 101 · Zetaris x SpaceXSI: AI Data Harness Solution Developer · 11/2026")], 20)] : []),
  ];
  const skills = (relevant, groups) => [
    sectionHeader("Technical Skills"),
    line([tr("Most relevant for this role: ", { bold: true }), tr(relevant)], 40),
    ...groups.map(([label, text]) => skill(label, text)),
  ];
  const projects = (...list) => [sectionHeader("Projects"), ...list.flat()];
  const ED = "B.S. Computer Science (GPA 3.59), University of Colorado Denver; U.S. citizen in Aurora, CO.";

  // ---- experience (locked bullets) ----
  const founder = (swapSecond) => role("Founder & Engineer", "Keeps Running LLC, Aurora, CO", "09/2026 – Present", [
    "Built a multi-agent AI platform to run a small office's front desk — inquiry intake and booking, paperwork " +
    "collection, document reading, and client updates — with every outbound message gated by code and held for the " +
    "owner's approval; live test instance at agent.keepsrunning.com.",
    swapSecond
      ? "Own the business end to end: client onboarding design, pricing, Stripe billing, and compliance-minded data " +
        "handling (SSN/card masking, export/delete on request)."
      : "Engineered the full production stack solo: FastAPI, Together AI and Anthropic model providers, OCR-first " +
        "document pipeline, AWS SES/S3/SNS email ingestion, Stripe billing, a 45-case LLM evaluation suite, and 149 automated tests.",
  ]);
  const caregiver = role("Care Giver", "R&A Home Care, Centennial, CO", "05/2024 – Present", [
    "Deliver direct client services with strict documentation accuracy, schedule adherence, and care-plan compliance " +
    "under deadline-driven home-healthcare workflows.",
  ]);
  const ta = role("Teaching Assistant – Software Engineering", "University of Colorado Denver", "09/2023 – 12/2023", [
    "Led weekly office hours and informal code reviews for Python/C++/OOP/debugging/SE fundamentals; promoted modular " +
    "design, version control, and TDD practices.",
    "Authored supplemental walkthroughs that improved student comprehension scores by 20%.",
  ]);
  const store = role("Store Manager", "Gem Store, Denver, CO", "08/2020 – 12/2022", [
    "Drove a 25% revenue increase over two years by optimizing daily financial reconciliation, sales reporting, and " +
    "inventory analytics in Excel (Pivot Tables, VLOOKUP, INDEX/MATCH, SUMIF).",
    "Owned end-to-end people operations including recruiting, onboarding, training, and scheduling.",
  ]);
  const walmart = role("Sales Associate", "Walmart, Denver, CO", "05/2018 – 08/2020", [
    "Delivered customer service across high-traffic shifts; supported merchandising, inventory replenishment, and " +
    "store operations while consistently meeting daily performance targets.",
  ]);
  const experience = (...roles) => [sectionHeader("Experience"), ...roles.flat()];

  // ---- project bank ----
  const P = {
    keepsrunning: project("Keeps Running Admin Agent", "Multi-Agent Front-Desk Platform for Small Offices",
      "Python, FastAPI, Pydantic, Together AI, Anthropic Claude, RapidOCR, AWS SES/S3/SNS, Stripe, pytest, Linux", [
      "Designed and built a multi-agent office-automation platform as founder of Keeps Running LLC — four agents (inquiry " +
      "intake + booking, paperwork collection, document reading, client status updates) on one engine, where each office " +
      "is a YAML file merged over a per-trade template, so a new office goes live by changing settings, not code.",
      "Engineered human-in-the-loop guardrails where the model decides and code gates every action: drafts held for owner " +
      "approval (dashboard or reply-by-email OK / PAUSE / RESUME), never-answer rules for forwards, auto-replies, robots and " +
      "mail loops, a 6-emails-a-day per-person cap, SSN and card-number masking, and same-language replies verified in code.",
      "Built a hybrid document pipeline: scans read on-server first by RapidOCR (~1 s a page, nothing leaves the server), " +
      "escalating to a vision LLM only for low-confidence pages, then schema-validated field extraction with a person-checks " +
      "step; model 429/5xx errors retried with backoff and unfinished scans re-queued at 3/10/30 minutes.",
      "Built an evaluation harness and regression suite for the agent — 45 scored LLM eval cases (45/45 passing, Oct 2026) " +
      "plus 149 offline pytest tests against a fake model, so prompt and model changes are measured, not guessed.",
    ], "https://agent.keepsrunning.com"),

    mlflow: project("Open Source", "MLflow Tracing, Four Merged PRs", "Python, MLflow tracing / autolog, Mistral SDK, Groq SDK, pytest", [
      "Diagnosed an MLflow tracing bug where mlflow.mistral.autolog() silently dropped tool definitions passed as Mistral SDK " +
      "models, and authored the fix with a regression test verified against mistralai 1.10.0 and 2.10.1 — merged (PR #26959, Nov 2026).",
      "Authored PR #27287 adding Groq streaming traces: the span stays open until the stream is consumed, then records the " +
      "reassembled response and token usage — approved by two MLflow maintainers and merged (Nov 2026).",
      "Authored PR #28142 adding sync and async streaming traces to mlflow.mistral.autolog(), verified against mistralai " +
      "1.10.0 and 2.10.1 — approved and merged by an MLflow maintainer (Dec 2026).",
      "Authored PR #28607 tracing async Groq chat, streaming, embeddings and audio calls, tested on groq 0.34.0 and 1.7.0; " +
      "fixed a cancelled-call span leak a maintainer found in review with regression tests the same day — merged (Dec 2026).",
    ]),

    shayaakSwe: project("Shayaak", "Full-Stack Wellness App, Live on the Web and the iOS App Store",
      "React, Node.js, Express, SQLite, Capacitor, Swift, Stripe, Apple In-App Purchase, nginx", [
      "Designed, built, and operate Shayaak, a full-stack wellness app live on the web and the iOS App Store — React (Vite) " +
      "frontend shipped natively via Capacitor, Node/Express REST backend with 16 route modules, SQLite persistence, session " +
      "auth with bcrypt plus native Sign in with Apple and Google, Helmet security headers, and rate limiting.",
      "Built and shipped dual-rail subscription billing — Stripe on web plus Apple In-App Purchase on iOS with server-side " +
      "JWS receipt verification, per-user account tokens to prevent subscription sharing, and App Store Server Notifications.",
      "Took the iOS app through App Store review to release — v1.0 approved August 2026, v1.1 (native Apple/Google sign-in, " +
      "storefront-aware purchase links) approved ten days later — with a 250+ test automated backend suite run before every deploy.",
      "Own the full production lifecycle on a Linux VPS: nginx reverse proxy with SSL, systemd service management, " +
      "one-command git-based deploys, and automated nightly database backups with 14-day retention.",
    ], "https://shayaak.com"),

    shayaakAi: project("Shayaak", "AI Companion with a 16-Tool Agent Layer, Live on the Web and iOS",
      "React, Node.js, Express, Together AI, Ollama, SQLite, Capacitor", [
      "Engineered a 16-tool agent layer where the model decides and deterministic server code executes: two intent gates " +
      "that withhold the tool schema entirely on non-request turns, text-resolved targets, destructive actions that can only " +
      "be proposed, and output repair for models that print a call instead of emitting one.",
      "Integrated an empathetic AI companion over a provider-neutral adapter layer — one env var switches between a hosted " +
      "model under zero-data-retention and a local Ollama fallback, with no per-provider branching in the route.",
      "Built the privacy architecture to a stated contract: journal access is off by default and reaches the model only after " +
      "the user switches it on, note access is one user-facing switch enforced at four call sites, and a consent gate blocks " +
      "the provider call until the user agrees.",
    ], "https://shayaak.com"),

    waive: project("Waive", "LLM + Theorem-Prover Policy Audit, Nebius × NVIDIA Hackathon Entry",
      "Python, FastAPI, NVIDIA Nemotron, Z3 SMT solver, Tavily, pypdf, pytest", [
      "Built a neuro-symbolic audit pipeline: NVIDIA Nemotron translates each hospital's 10–40 page charity-care policy into " +
      "formal logic, and the Z3 theorem prover checks it exhaustively against Colorado's Hospital Discounted Care law and " +
      "501(r) — a failure returns the exact household or billing day as a counterexample.",
      "Engineered hallucination controls across a multi-model chain: every encoded clause must quote the policy verbatim " +
      "(checked in code), Z3 rejects rules that can never fire, a second model verifies each quote, and a gap counts as " +
      "confirmed only if it reproduces in at least 3 of 5 independently generated formal models; 53 pytest tests.",
      "Surfaced cited findings from public written policies — e.g. a timeline permitting collection lawsuits from day 166 " +
      "where Colorado bars them until day 182 — each shown with the policy's and the law's own words.",
    ], "https://github.com/woooj02/waive"),

    interleave: project("Interleave", "Find and Replay Timing Bugs on QNX 8, QNX Global Hackathon Entry",
      "C++17, QNX 8.0, Python, QEMU/KVM, CMake, q++", [
      "Built a tool in C++17 on QNX 8.0 that pauses workers at checkpoints using QNX message passing (MsgSend/MsgReply) " +
      "and controls the order they run in, so timing bugs can be found and replayed on demand.",
      "Caught a known Eclipse S-CORE automotive timing bug on try 5 that had passed 1,000 of 1,000 normal test runs, replayed it " +
      "20 out of 20 times, and confirmed the upstream fix across every order in the same bounded search.",
      "Verified seven QNX cases on a QEMU target, including three sensor races and a resource-manager driver.",
    ], "https://github.com/woooj02/interleave-qnx"),

    sandbox: project("Sandbox City", "Crash-Test Lab for AI Shopping Agents on PayPal, PayPal AI Hackathon Entry",
      "TypeScript, Node 22, Fastify, React, PayPal Orders v2, PayPal Agent Toolkit, Ollama, GitHub Actions", [
      "Built a crash-test lab for AI agents that pay through PayPal: 16 agent test cases with a plain-code verdict, a fix per " +
      "failure, a Markdown report, and exit code 1 on a breach so it runs in CI.",
      "Benchmarked six payment-defense rulebooks over 30 simulated days per round with 95% intervals; rulebooks were frozen " +
      "and hashed before each round. A real model was talked into a $1,620.64 order on the PayPal sandbox; the recommended " +
      "rulebook refuses it before PayPal.",
      "Enforced the chosen rulebook at a real sandbox checkout (PayPal Orders v2: authorize, capture after delivery, void, " +
      "refund; PayPal-Request-Id on retries; verified webhooks — a forged one gets 401).",
      "Engineered a durable payment journal: the capture intent is written before the capture leaves, and a test SIGKILLs " +
      "the process right after a capture — recovery reads the order back from PayPal and charges exactly once.",
    ], "https://github.com/woooj02/sandbox_city"),

    woundtrace: project("WoundTrace", "Agentic Computer Vision on AWS, OpenCV AI Competition Entry",
      "Python, OpenCV, PyTorch, Amazon Bedrock, AWS Lambda, CloudWatch", [
      "Trained (PyTorch) and evaluated the OpenCV wound-outline model on held-out public research datasets: Dice 0.82 on 200 " +
      "expert-annotated foot-ulcer photos (up from 0.03 with the first colour-based method) and 0.77 on 122 smartphone photos, " +
      "zero false outlines on 1,378 healthy-foot photos, and failure cases on an unseen clinic's photos documented in a technical report.",
      "Built an agent on Amazon Bedrock (Converse API, 9 tools) that turns one phone photo beside a printed calibration card " +
      "into a wound area in cm² with its uncertainty, rejects tilted, blurred or flash-lit photos with a retake instruction, " +
      "and gates every action in plain code, with a rules-engine fallback.",
      "Deployed serverless on AWS Lambda with structured CloudWatch logging; a measurement aid built for a competition, " +
      "with printed or synthetic demo patients, not a clinical tool.",
    ], "https://github.com/woooj02/woundtrace"),

    fundlab: project("Fund Lab + Market Terminal", "Stock Research Lab and Quant Research Platform",
      "Rust, Python, FastAPI, WebSockets, SQLite, SEC EDGAR (XBRL), pandas, NumPy, pytest, GitHub Actions", [
      "Built a Bloomberg-style web terminal in Python on FastAPI + WebSockets: live streaming quotes, a 500-stock S&P " +
      "scanner, options analytics (put/call, max pain, IV), macro screens, and a paper-by-default order ticket.",
      "Built a stock research lab in Rust that runs 24/7 on my own server: reads every US company's SEC filings " +
      "point-in-time (only what was public on each date), prices 6,000+ US stocks daily including later delistings, and " +
      "backfilled 2010–2015 history to re-check every idea on data it never saw.",
      "Tested 160 versions of 19 investing ideas across three separate eras (2016–2024) after trading costs, with " +
      "luck-adjusted scoring (deflated Sharpe) and 2025 sealed as a final exam; the best idea grew 21.0%/yr in backtest " +
      "vs 14.5% for the S&P 500.",
      "Engineered a no-look-ahead backtest engine over a 10-year adjusted daily-bar warehouse with a point-in-time universe " +
      "that includes 239 former index members to remove survivorship bias (135 pytest tests in GitHub Actions), and " +
      "shipped a public dashboard racing the surviving strategies against the S&P 500 and Berkshire with simulated money " +
      "since November 2026.",
    ], "https://stock-terminal.keepsrunning.com"),

    supply: project("Supply Chain Analytics Platform", "ETL, Anomaly Detection and Forecasting",
      "Python, Pandas, NumPy, SciPy, scikit-learn, PostgreSQL, Redis, Pydantic, Plotly Dash", [
      "Built a real-time ETL platform processing 5,000+ transactions with Pydantic validation, structured logging, and retry logic.",
      "Engineered ensemble anomaly detection (Z-score, IQR, Isolation Forest, Elliptic Envelope) with severity-routed " +
      "Slack/Email alerting.",
      "Designed a 6-page interactive Plotly Dash dashboard with KPI monitoring and drill-down filtering.",
      "Built time-series forecasting with Holt-Winters and ARIMA, validated against historical holdouts.",
    ], "https://github.com/woooj02/supply-chain-analytics"),

    jobagent: project("Autonomous Job Application Agent", "AI-Powered Multi-Agent Pipeline",
      "Python, Google Gemini API, SQLite, Playwright, BeautifulSoup, fpdf2, Linux, cron", [
      "Designed and built an autonomous Python agent pipeline — multi-source data acquisition across 6 external job APIs " +
      "with deduplication, staging, cleaning, and validation into SQLite; ran unattended, cron-driven on cloud Linux.",
      "Architected stateful multi-stage LLM decision logic (Gemini): relevance scoring with hard-rejection guardrails, " +
      "location/age/clearance filters, and independently re-runnable pipeline stages (new → analyzed → ready → approved).",
      "Built hallucination-guarded generation — the LLM selects ordering and writes prose while resume content renders " +
      "deterministically from a typed profile, so the model cannot invent skills or experience; structured JSON output " +
      "validation on every call.",
    ]),

    lumen: project("Lumen", "Automated Data-Analysis Dashboard", "Python, Streamlit, pandas, scikit-learn, Plotly, SQLAlchemy, pytest", [
      "Built an end-to-end automated data-analysis web app turning any uploaded dataset into a dashboard with KPIs, " +
      "plain-English insights, and charts.",
      "Implemented dataset-agnostic anomaly detection using scikit-learn Isolation Forest with adjustable sensitivity.",
      "Engineered a leak-free AutoML pipeline (Pipeline + ColumnTransformer, cross-validated).",
      "Built a pure-function engine with pytest coverage (10/10 passing) and reproducible cleaning workflows that export " +
      "as runnable pandas code.",
    ]),

    rover: project("Mars Rover Challenge", "CS Team Lead, University Rover Challenge",
      "C++, Python, ROS2, Hybrid A*, Pure Pursuit, MPC, PID, Raspberry Pi, Gazebo, UART/SPI/I2C, MATLAB/Simulink, SysML", [
      "Led the CS team through the full SDLC — requirements review, design, embedded C++ implementation, integration, and test phases.",
      "Implemented motion planning and controls in ROS2 on a Raspberry Pi — global path planning with Hybrid A*, trajectory " +
      "tracking with Pure Pursuit and MPC, and PID control loops — tuning lookahead and horizon parameters against tracking " +
      "accuracy and compute load.",
      "Implemented C++ code for sensor subsystems across UART/SPI/I2C serial protocols; used logic analyzers and gdb for " +
      "hardware/software debugging.",
      "Built MATLAB/Simulink models and Gazebo/URDF/Xacro simulation (chassis, depth camera, robotic arm wired into ROS2 via " +
      "gazebo_ros) to validate that physical hardware matched modeled response.",
    ]),

    home: project("Home Automation System", "Phone-Controlled Smart Home Hub, Embedded Systems Course",
      "C++, Arduino, ESP32, SPI, Wi-Fi", [
      "Built a phone-controlled home automation hub in C++ with one teammate (May 2023): an Arduino handles the sensors " +
      "and outputs, and an ESP32 Wi-Fi module links it to a mobile UI over SPI.",
      "Implemented remote light and RGB control, motion-sensor intrusion alerts, soil-moisture irrigation with water-level " +
      "refill alerts, and a temperature display refreshed by a timer interrupt every 3 seconds.",
    ], "https://github.com/woooj02/Smart-Home-Network"),

  };

  return {
    swe: [
      ...header(),
      summary(
        "Software Engineer who ships full products and operates them in production on Linux servers I administer. " +
        "Shayaak, my wellness app, is live on the web and the iOS App Store with a 250+ test backend suite run before " +
        "every deploy; Interleave, my C++17 tool on QNX 8.0, caught a known automotive timing bug on try 5 after it had " +
        "passed 1,000 of 1,000 normal test runs and replayed it 20 of 20 times; and four of my PRs are merged into MLflow. " + ED),
      ...education(),
      ...skills("React, Node.js, TypeScript, Python, C++17, REST APIs, SQL, Linux, CI/CD, automated testing, App Store release, payments", [
        ["Programming", "Python (FastAPI, asyncio, Pydantic, Pandas), TypeScript/JavaScript (React, Node.js, Express, Fastify, " +
          "Next.js), C++ (C++17, OOP, STL), SQL, Bash, Swift (StoreKit 2 plugin)"],
        ["Web & Mobile", "React (Vite), Capacitor (native iOS), REST APIs, WebSockets, session auth (bcrypt), Sign in with " +
          "Apple / Google, magic-link auth, Helmet, rate limiting"],
        ["Payments", "Stripe subscriptions and webhooks, Apple In-App Purchase / StoreKit 2 and App Store Server API, " +
          "PayPal Orders v2 and Agent Toolkit (sandbox)"],
        ["Testing & CI", "Node test runner (250+ tests on Shayaak), pytest, unit testing, TDD, GitHub Actions, GitLab CI"],
        ["Infrastructure", "Linux (daily driver since 2021), nginx, systemd, Let's Encrypt/SSL, Docker, Kubernetes, " +
          "AWS (Lambda, S3, SES, SNS, CloudWatch Logs), cron, automated nightly backups"],
        ["Data", "PostgreSQL, MySQL, SQLite, Redis, ETL pipelines, schema design, Pydantic validation"],
        ["Systems & AI", "QNX 8.0 message passing, multi-agent systems, tool calling, MCP servers, LLM evaluation suites"],
      ]),
      ...projects(P.shayaakSwe, P.interleave, P.sandbox, P.mlflow),
      ...experience(founder(false), caregiver, ta, store),
    ],

    ai: [
      ...header(),
      summary(
        "AI Engineer who builds LLM agents where plain code checks what the model wants to do before it happens, and " +
        "tests them with scored evals. My Keeps Running platform runs four agents on one engine with 45 scored LLM eval " +
        "cases (45/45 passing) and 149 offline tests; Shayaak, live on the web and the iOS App Store, has a 16-tool agent " +
        "layer where the model decides and server code executes; and four of my PRs are merged into MLflow's tracing. " + ED),
      ...education(),
      ...skills("LLM agents, tool calling, multi-agent orchestration, human-in-the-loop, LLM evaluation, guardrails, " +
        "hallucination controls, MCP, RAG, Python, FastAPI, MLflow tracing, AWS", [
        ["LLMs & Agentic Systems", "Multi-agent orchestration, tool calling, RAG, MCP servers, structured outputs with " +
          "schema validation, human-in-the-loop approval workflows, multi-provider LLM abstraction layers, prompt engineering"],
        ["Evaluation & LLMOps", "Scored LLM eval sets, offline regression suites against fake models, release gates, " +
          "hallucination controls (verbatim-quote checks, multi-model agreement), MLflow tracing, structured logging, alerting"],
        ["Models & Providers", "Anthropic Claude API, Amazon Bedrock (Converse tool use), Together AI, Google Gemini, " +
          "NVIDIA Nemotron on Nebius, OpenAI API, Ollama"],
        ["Programming", "Python (FastAPI, asyncio, Pydantic, Pandas, NumPy), TypeScript/JavaScript (React, Node.js, " +
          "Express, Fastify), SQL, Bash; pytest, TDD"],
        ["Document & Reasoning", "OCR → vision-LLM document extraction (RapidOCR), Z3 SMT solver, speech/voice AI (TTS)"],
        ["Infrastructure", "Linux (daily driver since 2021), nginx, systemd, SSL, Docker, GitHub Actions, " +
          "AWS (Lambda, Bedrock, S3, SES, SNS, CloudWatch Logs)"],
        ["Data & Security", "PostgreSQL, SQLite, Redis, ETL pipelines; Cybersecurity Certificate, OWASP Top 10 awareness, " +
          "SSN/card masking, verified webhook signatures, zero-data-retention model hosting"],
      ]),
      ...projects(P.keepsrunning, P.mlflow, P.shayaakAi, P.waive),
      ...experience(founder(true), caregiver, ta, store),
    ],

    data: [
      ...header(),
      summary(
        "Machine Learning and Data Engineer who builds data pipelines and models, then tests them on data they have " +
        "never seen. I trained a wound-segmentation model that scored Dice 0.82 on 200 expert-annotated photos with zero " +
        "false outlines on 1,378 healthy-foot photos; built a stock research lab that tested 160 strategy versions on " +
        "point-in-time SEC data with luck-adjusted scoring; and built ETL with ensemble anomaly detection over 5,000+ " +
        "transactions. " + ED),
      ...education(),
      ...skills("Python, SQL, Pandas, scikit-learn, PyTorch, computer vision, statistical modeling, anomaly detection, " +
        "time-series forecasting, ETL, data validation, data visualization", [
        ["Machine Learning", "PyTorch, scikit-learn (Pipeline, ColumnTransformer), OpenCV segmentation validated on " +
          "held-out data, CNNs, AutoML, NLP, supervised and unsupervised learning"],
        ["Statistics & Modeling", "Anomaly detection (Z-score, IQR, Isolation Forest, Elliptic Envelope), time-series " +
          "forecasting (Holt-Winters, ARIMA), statistical modeling"],
        ["Python Data Stack", "Pandas, NumPy, SciPy, SQLAlchemy, Pydantic, matplotlib, seaborn"],
        ["Data Engineering", "ETL/ELT pipelines, multi-source ingestion, schema design, data validation, structured " +
          "logging (Loguru), retry logic (tenacity)"],
        ["SQL & Databases", "SQL (advanced), PostgreSQL, MySQL, SQLite, Redis"],
        ["BI & Visualization", "Plotly Dash, Streamlit, Tableau, Power BI (DAX), Excel (advanced)"],
        ["Cloud & Infrastructure", "AWS (Lambda, Bedrock, S3, CloudWatch Logs), Linux (daily driver since 2021), " +
          "Docker, GitHub Actions, cron"],
      ]),
      ...projects(P.woundtrace, P.fundlab, P.supply, P.jobagent),
      ...experience(founder(false), caregiver, ta, store),
    ],

    analytics: [
      ...header(),
      summary(
        "Data Analyst who turns raw data into dashboards and reports people can act on, using SQL, Excel, Power BI, " +
        "Tableau and Python. I built an automated analysis app that turns any uploaded dataset into KPIs, plain-English " +
        "insights and charts, and an ETL platform that processes 5,000+ transactions with validation, ensemble anomaly " +
        "detection and a 6-page Plotly Dash dashboard. As a store manager I drove a 25% revenue increase over two years " +
        "with daily sales and inventory analytics in Excel. " + ED),
      ...education(),
      ...skills("SQL, Excel, Power BI (DAX), Tableau, Python (Pandas), data cleaning, ETL, dashboards, KPI reporting, " +
        "anomaly detection, forecasting, data validation", [
        ["SQL & Databases", "SQL (advanced), PostgreSQL, MySQL, SQLite, Redis"],
        ["BI & Visualization", "Power BI (DAX), Tableau, Plotly Dash, Streamlit, matplotlib, seaborn"],
        ["Excel", "Advanced Excel (Pivot Tables, VLOOKUP, INDEX/MATCH, SUMIF, COUNTIF), PowerPoint"],
        ["Python", "Pandas, NumPy, SciPy, scikit-learn, SQLAlchemy, Pydantic"],
        ["Statistics", "Anomaly detection (Z-score, IQR, Isolation Forest, Elliptic Envelope), time-series forecasting " +
          "(Holt-Winters, ARIMA), statistical modeling"],
        ["Data Engineering", "ETL pipelines, multi-source ingestion, data validation, structured logging, " +
          "multi-channel alerting (Slack, Email)"],
        ["Tools", "Git, GitHub, Linux (daily driver since 2021), cron, reproducible cleaning workflows exported as pandas code"],
      ]),
      ...projects(P.supply, P.lumen, P.fundlab, P.jobagent),
      ...experience(caregiver, ta, store, walmart),
    ],

    systems: [
      ...header(),
      summary(
        "Systems and Embedded Software Engineer who takes work from requirements through integration and test. I led " +
        "the CS team on our University Rover Challenge entry — requirements review, embedded C++ for sensor subsystems " +
        "over UART/SPI/I2C, ROS2 motion planning and controls, and Gazebo and MATLAB/Simulink models — and built " +
        "Interleave, a C++17 tool on QNX 8.0 that caught a known automotive timing bug on try 5 after it had passed " +
        "1,000 of 1,000 normal test runs. " + ED),
      ...education(false),
      ...skills("C++17, embedded C++, QNX 8.0, ROS2, UART/SPI/I2C, SysML, MATLAB/Simulink, Python, Linux, integration " +
        "and test, logic analyzers, gdb", [
        ["Embedded & Real-Time", "QNX 8.0 (message passing), UART, SPI, I2C, Arduino, ESP32, Raspberry Pi"],
        ["Programming", "C++ (C++17, OOP, STL, embedded), Python, Bash, SQL, x86 Assembly (coursework)"],
        ["Robotics & Controls", "ROS2, path planning (Hybrid A*, A*, Dijkstra), motion control (Pure Pursuit, MPC, PID)"],
        ["Modeling & Simulation", "MATLAB/Simulink, SysML, Gazebo, URDF/Xacro"],
        ["Hardware Debugging", "Logic analyzers, gdb, LabVIEW exposure"],
        ["Linux & Tooling", "Linux (daily driver since 2021), Git, Docker, Kubernetes, GitHub Actions, cron"],
        ["Security", "Cybersecurity and Secure Computing Certificate, Secure SDLC, CIA Triad, TLS/HTTPS"],
      ]),
      ...projects(P.interleave, P.rover, P.woundtrace, P.home, P.sandbox),
      ...experience(caregiver, ta, store, walmart),
    ],
  };
};
