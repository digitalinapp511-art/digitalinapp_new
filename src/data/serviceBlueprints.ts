import type { ServiceDeepDiveContent } from "@/components/services/ServicePageTemplate";

export const SERVICE_BLUEPRINTS: Record<string, ServiceDeepDiveContent> = {
  "website-development": {
    badge: "Website Development • Dehradun to Global",
    headlinePrefix: "Next-Gen Web &",
    headlineHighlight: "3D Brand Flagships",
    subheadline:
      "We engineer sub-second Next.js applications, interactive Three.js 3D experiences, headless commerce platforms, and enterprise SaaS portals that convert visitors into high-value leads.",
    orbVariant: "tech",
    pillars: [
      {
        title: "Interactive 3D & WebGL Craft",
        description:
          "Hardware-accelerated Three.js product models, shader backdrops, and GSAP scroll storytelling that separate your brand from generic templates.",
      },
      {
        title: "Next.js App Router & Edge SSR",
        description:
          "Server-rendered React 19 pipelines delivering 99+ Core Web Vitals scores, instant page transitions, and clean structured SEO.",
      },
      {
        title: "Conversion-Engineered UX",
        description:
          "Thoughtful user journeys, micro-interactions, multi-step lead capture, and instant WhatsApp/CRM handoffs built to maximize ROI.",
      },
      {
        title: "Resilient Node.js & MongoDB APIs",
        description:
          "Secure backend endpoints, role-based dashboards, payment gateways, and automated CMS controls tailored to your operations.",
      },
    ],
    architectureSteps: [
      {
        phase: "01 // DISCOVER",
        title: "UX & Technical Blueprint",
        detail:
          "Information architecture, conversion funnel mapping, and interactive wireframes tailored to your target buyers.",
      },
      {
        phase: "02 // DESIGN & 3D",
        title: "Glassmorphism & 3D Prototyping",
        detail:
          "Custom visual system, interactive Three.js assets, and responsive breakpoint validation across mobile and desktop.",
      },
      {
        phase: "03 // ENGINEER",
        title: "Full-Stack TypeScript Build",
        detail:
          "Clean Next.js frontend, GSAP choreography, Node.js APIs, MongoDB schemas, and automated testing.",
      },
      {
        phase: "04 // LAUNCH & SEO",
        title: "Core Web Vitals & Growth",
        detail:
          "Security hardening, schema markup, Google Analytics 4, Search Console submission, and global CDN deployment.",
      },
    ],
    faqs: [
      {
        question: "How fast will our 3D Next.js website load on mobile devices?",
        answer:
          "We dynamically hydrate 3D scenes only when visible, optimize geometries and procedural textures, and target 90–100 Lighthouse performance even on 4G mobile connections.",
      },
      {
        question: "Can we update portfolio items, services, and SEO meta tags ourselves?",
        answer:
          "Yes! Every platform we build includes an intuitive Admin Dashboard allowing your team to manage content, leads, and per-page SEO without touching code.",
      },
      {
        question: "Do you build custom web applications beyond marketing sites?",
        answer:
          "Absolutely. We engineer multi-tenant SaaS products, booking marketplaces, investor portals, and headless e-commerce systems with Stripe/Razorpay integration.",
      },
    ],
  },

  "mobile-app-development": {
    badge: "Mobile App Engineering • iOS & Android",
    headlinePrefix: "Tactile, High-Retention",
    headlineHighlight: "Mobile Applications",
    subheadline:
      "From fintech wallets to live GPS logistics and healthcare companions, Digital In App builds fluid iOS and Android apps engineered for speed, biometric security, and daily engagement.",
    orbVariant: "tech",
    pillars: [
      {
        title: "Cross-Platform Velocity",
        description:
          "Unified React Native and Flutter codebases delivering native 60fps gestures on both iOS and Android while cutting time-to-market by 40%.",
      },
      {
        title: "Offline-First Sync Engine",
        description:
          "Encrypted SQLite/Realm local queues ensure drivers, field reps, and rural users never lose transactions in low-network zones.",
      },
      {
        title: "Real-Time Telemetry & Push",
        description:
          "Live WebSocket location tracking, instant chat, BLE IoT sensor pairing, and smart push notification orchestration.",
      },
      {
        title: "Store Approval & Scale",
        description:
          "Complete App Store Connect & Google Play Console compliance, Crashlytics observability, and CI/CD release automation.",
      },
    ],
    architectureSteps: [
      {
        phase: "01 // PRODUCT",
        title: "User Flows & Mobile UX",
        detail:
          "Thumb-friendly ergonomics, interactive Figma prototypes, and edge-case offline flow mapping.",
      },
      {
        phase: "02 // CORE",
        title: "App & API Engineering",
        detail:
          "Type-safe React Native or Flutter UI paired with high-concurrency Node.js & MongoDB REST/WebSocket backends.",
      },
      {
        phase: "03 // HARDEN",
        title: "Biometrics & Device QA",
        detail:
          "FaceID/Fingerprint auth, SSL pinning, battery profiling, and real-device testing across screen ratios.",
      },
      {
        phase: "04 // DEPLOY",
        title: "App Store Launch & Growth",
        detail:
          "Store metadata optimization, phased rollout, telemetry dashboards, and rapid feature iterations.",
      },
    ],
    faqs: [
      {
        question: "Should we choose React Native, Flutter, or Native Swift/Kotlin?",
        answer:
          "For 90% of startups and enterprises, React Native or Flutter provides indistinguishable native speed with a single shared codebase. We recommend pure native only for specialized ARKit/hardware workloads.",
      },
      {
        question: "Do you handle App Store and Google Play publishing?",
        answer:
          "Yes—we manage signing certificates, privacy nutrition labels, review compliance, and staged rollouts directly under your developer accounts.",
      },
      {
        question: "Can our mobile app share the same backend as our web dashboard?",
        answer:
          "Yes. We architect unified Node.js + MongoDB APIs so mobile apps, web admin portals, and partner dashboards stay synchronized in real time.",
      },
    ],
  },

  "ai-development": {
    badge: "Enterprise AI • Agents & RAG Systems",
    headlinePrefix: "Autonomous AI",
    headlineHighlight: "Copilots & Workflows",
    subheadline:
      "Turn private documents, customer chats, and ERP data into secure, production-ready AI agents, semantic search engines, and predictive analytics built with strict guardrails.",
    orbVariant: "ai",
    pillars: [
      {
        title: "Private Knowledge RAG Engines",
        description:
          "Query PDFs, SQL/MongoDB databases, and internal SOPs with citation-backed answers and role-based document permissions.",
      },
      {
        title: "Autonomous Multi-Step Agents",
        description:
          "LangGraph-powered agents that qualify leads on WhatsApp, book calendar slots, update CRMs, and triage support tickets 24/7.",
      },
      {
        title: "Predictive & Vision AI",
        description:
          "Automated invoice OCR, demand forecasting, churn prediction, and computer-vision inspection pipelines.",
      },
      {
        title: "Security, Evals & Cost Control",
        description:
          "PII redaction, hallucination evaluation suites, prompt-injection defenses, and smart model routing to keep token costs lean.",
      },
    ],
    architectureSteps: [
      {
        phase: "01 // AUDIT",
        title: "AI ROI & Data Readiness",
        detail:
          "Pinpoint high-leverage manual bottlenecks and design clean document/API ingestion pipelines.",
      },
      {
        phase: "02 // PROTOTYPE",
        title: "RAG & Agent Sandbox",
        detail:
          "Rapid vector indexing, tool-calling orchestration, and accuracy benchmarking against golden test sets.",
      },
      {
        phase: "03 // GUARDRAILS",
        title: "Safety, Latency & Auth",
        detail:
          "Streaming responses, tenant isolation, human-in-the-loop escalation, and audit logging.",
      },
      {
        phase: "04 // INTEGRATE",
        title: "Production Rollout",
        detail:
          "Seamless embedding inside your web app, WhatsApp Business, Slack, or internal ERP dashboard.",
      },
    ],
    faqs: [
      {
        question: "Will our proprietary company data be used to train public AI models?",
        answer:
          "Never. We configure enterprise zero-data-retention APIs or private VPC/open-weight models so your documents remain strictly isolated.",
      },
      {
        question: "How do you prevent AI hallucinations on critical business numbers?",
        answer:
          "We enforce grounded RAG citations, deterministic database/API tool calls for calculations, and automated confidence thresholds before responding.",
      },
      {
        question: "Can AI connect directly to our existing CRM or WhatsApp?",
        answer:
          "Yes—we build bidirectional webhook integrations with WhatsApp Business, HubSpot, Zoho, custom Node.js backends, and MongoDB.",
      },
    ],
  },

  "erp-crm-development": {
    badge: "Enterprise Systems • Custom ERP & CRM",
    headlinePrefix: "Unified Operations",
    headlineHighlight: "ERP & CRM Platforms",
    subheadline:
      "Replace brittle spreadsheets and disconnected SaaS subscriptions with a tailored multi-branch ERP & CRM operating system built around your exact workflows and compliance rules.",
    orbVariant: "erp",
    pillars: [
      {
        title: "Multi-Branch Inventory & Supply Chain",
        description:
          "Real-time stock across warehouses, barcode/QR shop-floor tracking, BOM production orders, and automated vendor reorder alerts.",
      },
      {
        title: "Bespoke Revenue & Lead CRM",
        description:
          "Visual deal pipelines, dynamic quotation builders, automated WhatsApp/email reminders, and territory sales analytics.",
      },
      {
        title: "HRMS, Payroll & Role Governance",
        description:
          "Attendance, biometric/geo check-ins, automated salary slips, approval hierarchies, and granular RBAC audit trails.",
      },
      {
        title: "GST Billing & Accounting Sync",
        description:
          "Automated tax invoicing, e-way bill readiness, payment reconciliation, and clean exports/APIs for Tally or external ledgers.",
      },
    ],
    architectureSteps: [
      {
        phase: "01 // MAP",
        title: "Operational Process Audit",
        detail:
          "Shadow department heads across sales, warehouse, finance, and HR to eliminate manual friction.",
      },
      {
        phase: "02 // MODEL",
        title: "Modular Schema & RBAC",
        detail:
          "Design ACID-safe ledgers, multi-branch permission matrices, and high-speed MongoDB/PostgreSQL models.",
      },
      {
        phase: "03 // MIGRATE",
        title: "Build & Legacy Data Import",
        detail:
          "Parallel development of modules alongside automated cleansing and migration of historical Excel/ERP data.",
      },
      {
        phase: "04 // EMPOWER",
        title: "Team Training & SLA",
        detail:
          "Role-specific staff onboarding in Dehradun or remotely, backed by 99.9% cloud uptime monitoring.",
      },
    ],
    faqs: [
      {
        question: "Why build a custom ERP/CRM instead of buying an off-the-shelf tool?",
        answer:
          "Generic ERPs force expensive per-seat licenses and rigid workflows that still leave teams using Excel. Custom systems fit your exact business logic with zero per-user licensing fees.",
      },
      {
        question: "Can we roll out modules in phases rather than all at once?",
        answer:
          "Yes! We typically deploy CRM & Quotations or Inventory first in 4–6 weeks, then layer on HRMS, Manufacturing BOM, and Finance seamlessly.",
      },
      {
        question: "How secure is role access across branches?",
        answer:
          "We enforce server-side RBAC, encrypted sessions, IP/device logs, and immutable audit histories on sensitive edits and approvals.",
      },
    ],
  },

  "digital-marketing": {
    badge: "Growth Engineering • SEO & Performance",
    headlinePrefix: "Data-Driven SEO &",
    headlineHighlight: "Performance Growth",
    subheadline:
      "We combine technical search engineering, Dehradun-to-global geo-targeting, Google & Meta performance ads, and conversion architecture to turn attention into compounding pipeline.",
    orbVariant: "tech",
    pillars: [
      {
        title: "Technical SEO & Schema Authority",
        description:
          "Crawlability optimization, rich JSON-LD structured data, Core Web Vitals tuning, and high-intent topical keyword clusters.",
      },
      {
        title: "High-ROAS Paid Acquisition",
        description:
          "Precision Google Search, Display, YouTube, and Meta ad campaigns engineered around cost-per-qualified-lead rather than vanity clicks.",
      },
      {
        title: "Conversion Rate Optimization",
        description:
          "A/B tested landing pages, heatmaps, friction-free lead forms, and instant WhatsApp funnel routing.",
      },
      {
        title: "Live GA4 & Search Console Attribution",
        description:
          "Full-funnel tracking connecting ad spend and organic keywords straight to closed CRM revenue.",
      },
    ],
    architectureSteps: [
      {
        phase: "01 // AUDIT",
        title: "Search & Funnel Forensics",
        detail:
          "Technical crawl diagnostics, Search Console gap analysis, competitor ad intelligence, and tracking repair.",
      },
      {
        phase: "02 // FOUNDATIONS",
        title: "On-Page SEO & Tracking",
        detail:
          "Schema deployment, metadata optimization, GA4 conversion events, and dedicated campaign landing pages.",
      },
      {
        phase: "03 // ACCELERATE",
        title: "Omnichannel Campaign Launch",
        detail:
          "Targeted Google Ads, Meta retargeting, LinkedIn B2B outreach, and authoritative content sprints.",
      },
      {
        phase: "04 // COMPOUND",
        title: "Weekly ROAS Optimization",
        detail:
          "Bid pruning, creative iteration, and transparent executive reporting tied directly to qualified leads.",
      },
    ],
    faqs: [
      {
        question: "How soon do SEO and Paid Ads start generating leads?",
        answer:
          "Google & Meta performance campaigns begin generating measurable leads within 7–14 days, while technical SEO compounds organic rankings over 60–120 days.",
      },
      {
        question: "Do you optimize for both local Dehradun search and international clients?",
        answer:
          "Yes. We build geo-targeted local authority (Google Business Profile + local schema) alongside international landing clusters for US, UK, UAE, and Pan-India buyers.",
      },
      {
        question: "Can we manage page SEO titles and Google Analytics from our dashboard?",
        answer:
          "Yes—Digital In App builds live SEO & GA4/Search Console controls directly into your Admin Dashboard.",
      },
    ],
  },
};

export function getServiceBlueprint(slug: string, fallbackTitle: string): ServiceDeepDiveContent {
  return (
    SERVICE_BLUEPRINTS[slug] ?? {
      badge: `${fallbackTitle} • Digital In App`,
      headlinePrefix: "Future-Ready",
      headlineHighlight: fallbackTitle,
      subheadline:
        "Custom-engineered architecture, sleek futuristic interfaces, and measurable enterprise performance built by Digital In App in Dehradun.",
      orbVariant: "tech",
      pillars: [
        {
          title: "Custom Architecture",
          description:
            "Designed specifically around your user workflows, performance benchmarks, and scalability targets.",
        },
        {
          title: "Security & Speed First",
          description:
            "Built on strict TypeScript validation, encrypted APIs, and modern cloud resilience.",
        },
        {
          title: "Seamless Integrations",
          description:
            "Connects cleanly with your CRM, WhatsApp, payment gateways, and analytics stack.",
        },
        {
          title: "Dedicated Support",
          description:
            "Transparent agile sprints and direct access to senior engineering leads.",
        },
      ],
      architectureSteps: [
        { phase: "01 // DISCOVER", title: "Requirements & Scope", detail: "Align on goals, KPIs, and architecture." },
        { phase: "02 // DESIGN", title: "UI/UX & Prototype", detail: "Interactive system flows and visual craft." },
        { phase: "03 // BUILD", title: "Agile Engineering", detail: "Modular full-stack development and QA." },
        { phase: "04 // SCALE", title: "Deploy & Optimize", detail: "Monitoring, SEO, and continuous growth." },
      ],
      faqs: [
        {
          question: `How long does a typical ${fallbackTitle} engagement take?`,
          answer:
            "Most initial production releases ship in 4–8 weeks with weekly milestone demos throughout development.",
        },
        {
          question: "Do we receive full source code and IP ownership?",
          answer:
            "Yes. Upon final delivery, 100% of custom source code, databases, and design assets belong to your organization.",
        },
      ],
    }
  );
}
