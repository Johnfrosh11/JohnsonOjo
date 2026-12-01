/* =====================================================================
   EDIT EVERYTHING ABOUT YOU HERE
   Your profile, services, projects, case studies and settings.
   Edit this file on GitHub and commit; the site updates in a minute or two.
   ===================================================================== */
const PROFILE = {
  name: "Johnson Ojo Oluwaseyi",
  short: "Johnson Ojo",
  role: "Senior Backend Engineer",
  photo: "assets/johnson-ojo-blue.jpg",            // put your photo in an "assets" folder with this name
  email: "Johnsonojooluwaseyi@gmail.com",
  whatsapp: "2347065877068",              // international format, no +
  linkedin: "https://www.linkedin.com/in/johnsonojoleadbackendengineer",
  github: "https://github.com/Johnfrosh11",
  cv: "assets/Johnson-Ojo-CV.pdf",         // your CV (download button)
  booking: "",                             // optional: your Calendly link
  company: "SmilesPay Solutions Ltd",
  rc: "8493726",                          // CAC registration number (public). Never put your TIN here.
  incorporated: "May 2025",
  phone: "+234 706 587 7068",
  location: "Lagos, Nigeria",
  availability: "Open — 2 project slots",
  responseTime: "< 24h"
};

/* Projects. Fill "url" with the live link and it shows a "Visit site" button.
   Leave url "" for NDA / internal work — it shows a lock badge instead.
   Categories become filter tabs automatically.                              */
const PROJECTS = [
  /* ---- To add a store or app you built, copy this block ----
  {
    category: "E-commerce",
    tag: "New build",
    title: "Store name",
    scope: "Product catalogue · Cart & checkout · Payments · Admin dashboard",
    outcome: "What changed for the client (e.g. live in 4 weeks, 1,200 orders in month one)",
    url: "https://the-live-store.com",
    image: "assets/work/store-screenshot.jpg",   // optional: a REAL screenshot of the work
    stack: ["ASP.NET Core", "SQL Server", "Azure"]
  },
  ------------------------------------------------------------------ */
  {
    category: "E-commerce",
    tag: "Live demo",
    title: "Adire & Co. — Demo Online Store",
    scope: "Catalogue & search · Cart · Lagos delivery zones · Checkout · Order tracking · Admin view",
    outcome: "A working store you can click through right now: add to cart, check out, see the order",
    url: "demo/store/",
    stack: ["JavaScript", "Payments-ready checkout", "Mobile-first"]
  },
  {
    category: "AI",
    tag: "Live demo",
    title: "AI Shopping Assistant — Demo",
    scope: "Natural-language product search · Price filters · Delivery quotes by area · Order tracking · Add to cart from chat · Human handover",
    outcome: "Ask it \"kaftans under 50k\" or \"delivery to Lekki\" and it answers instantly, around the clock",
    url: "demo/store/?assistant=1",
    stack: ["Conversational UI", "Intent detection", "Store & order data"]
  },
  {
    category: "Fintech",
    tag: "Live platform",
    title: "Digital Banking Platform for a Commercial Bank",
    scope: "5 microservices · Onboarding/KYC · Cards · Islamic investment · Transactions · Staff auth",
    outcome: "Owned 5 core services end to end on a live bank's mobile banking platform",
    url: "",
    stack: [".NET", "SQL Server", "Azure", "Biometric KYC"]
  },
  {
    category: "Fintech",
    tag: "New build",
    title: "Agent Wallet & Transfer Platform",
    scope: "Wallets · P2P & NIP inter-bank transfers · Multi-channel OTP · Fee engine",
    outcome: "PBKDF2 PIN security with lockout and timing-attack protection",
    url: "",
    stack: [".NET 9", "EF Core", "MySQL", "Serilog"]
  },
  {
    category: "Fintech",
    tag: "New build",
    title: "Digital Banking & Investment Platform",
    scope: "11 microservices · API gateway · Stock trading (NGX) · Bill payments · Biometric onboarding",
    outcome: "Event-driven on Kafka, shipped on Azure Container Apps",
    url: "",
    stack: [".NET 9", "PostgreSQL", "Redis", "Kafka", "Docker"]
  },
  {
    category: "SaaS",
    tag: "New build",
    title: "Enterprise HR & Payroll Platform",
    scope: "17 HR modules · 1,000+ API endpoints · Nigerian payroll (PAYE, pension, NHIS) · Bulk salary payments",
    outcome: "Multi-tenant SaaS with 200+ granular permissions",
    url: "",
    stack: ["ASP.NET Core", "Azure SQL", "Azure AD", "SendGrid"]
  },
  {
    category: "Logistics",
    tag: "New build",
    title: "E-Waybill System",
    scope: "Multi-tenant waybill creation · Approval workflows · Depot & site tracking",
    outcome: "Replaced paper waybills across multiple depots",
    url: "",
    stack: ["ASP.NET Core", "SQL Server", "Azure"]
  },
  {
    category: "Fintech",
    tag: "Core banking",
    title: "Core Banking APIs — Cheques & Customers",
    scope: "Cheque lifecycle & clearing · Customer onboarding, KYC, dedup, segmentation",
    outcome: "Part of a core banking platform used by 500+ financial institutions in 8 African countries",
    url: "",
    stack: [".NET", "SQL Server", "Microservices"]
  },
  {
    category: "SME Tools",
    tag: "Freelance",
    title: "Invoicing & Inventory Systems",
    scope: "Backend systems for SMEs · Invoicing · Stock management",
    outcome: "Automated manual bookkeeping and sped up transactions",
    url: "",
    stack: ["ASP.NET Core", "SQL Server", "Azure"]
  },
  {
    category: "Web",
    tag: "Team build",
    title: "Teacher Appreciation Gifting Platform",
    scope: "Students send appreciation gifts to teachers via integrated payments",
    outcome: "Delivered in an Agile, cross-functional team",
    url: "",
    stack: [".NET", "Payments", "Azure DevOps"]
  }
];

const EXPERIENCE = [
  { when: "06/2026 — Now",  role: "Senior Backend Engineer",  org: "Lotus Bank · Ahead Digital Banking" },
  { when: "01/2026 — 06/2026", role: "Backend Software Engineer", org: "Money Master PSB" },
  { when: "10/2025",        role: "Backend Software Engineer", org: "Uridium Technology" },
  { when: "06/2024 — 10/2025", role: "Backend Software Engineer", org: "Wragby Business Solutions" },
  { when: "04/2023 — 05/2024", role: "Associate Developer",    org: "Decagon" },
  { when: "2021 — 2023",    role: "Backend Software Engineer", org: "Rotbun Incorporation · Akungba Akoko" },
  { when: "2019 — 2021",    role: "IT Support Specialist", org: "Adekunle Ajasin University · Akungba Akoko" }
];

/* Teams and platforms you've built for (shown under the hero) */
const BUILT_FOR = ["Lotus Bank", "Money Master PSB", "BankOne · Qore", "Uridium Technology", "Wragby Solutions", "Decagon"];

/* Certification verification links (Microsoft Learn / Credly). Leave "" to show as plain text. */
const CERT_LINKS = {
  "Certified Scrum Developer (CSD)": "",
  "Google Data Analytics Professional": "",
  "Microsoft Azure Developer Associate": "",
  "Microsoft DevOps Engineer Expert (AZ-400)": ""
};

/* TESTIMONIALS — the section stays hidden until you add at least one REAL quote.
   Best sources: LinkedIn recommendations, former managers, clients. Ask them first. */
const TESTIMONIALS = [
  /* {
    quote: "Johnson took our broken payment flow and had it stable within a week...",
    name: "Full Name",
    title: "Head of Engineering",
    company: "Company Name",
    link: "https://www.linkedin.com/in/their-profile"   // optional — lets clients verify
  }, */
];

/* SERVICES — everything you offer. "group" becomes a filter tab.
   "tags" are the sub-services shown as small chips under each card.
   icon: web, cart, mobile, card, plug, layers, cloud, cube, data, ai, shield, flow, wrench, compass, chat */
const SERVICES = [
  { group: "Fintech & payments", core: true, icon: "card", title: "Fintech and banking systems",
    desc: "Wallets, transfers, cards, savings and investment products, fee engines and core-banking work, built to pass security reviews.",
    tags: ["Wallets", "Transfers", "Cards", "Core banking"] },
  { group: "Fintech & payments", core: true, icon: "plug", title: "Payment and bank integrations",
    desc: "Connect your product to payment gateways, inter-bank transfers, bulk payouts and bank APIs, with reconciliation and audit trails.",
    tags: ["Payment gateways", "NIP transfers", "Bulk payouts", "Reconciliation"] },
  { group: "Fintech & payments", core: true, icon: "shield", title: "KYC and identity verification",
    desc: "Customer onboarding with BVN and NIN checks, biometric liveness, duplicate detection and risk segmentation.",
    tags: ["BVN / NIN", "Biometrics", "Onboarding", "Dedup"] },

  { group: "AI solutions", core: true, icon: "ai", title: "AI customer support assistants",
    desc: "A 24/7 assistant on your website or WhatsApp that answers questions, finds products, tracks orders and hands over to your team when needed.",
    tags: ["Website chat", "WhatsApp", "Order tracking", "Human handover"] },
  { group: "AI solutions", icon: "data", title: "AI document reading",
    desc: "Pull data out of invoices, receipts, bank statements and KYC documents automatically, so your team stops typing it in by hand.",
    tags: ["Invoices", "Receipts", "Statements", "KYC documents"] },
  { group: "AI solutions", icon: "chat", title: "Chat with your business knowledge",
    desc: "A private assistant that answers staff questions from your policies, manuals and reports, with links to the source.",
    tags: ["Policies & SOPs", "Internal docs", "Cited answers", "Private data"] },
  { group: "AI solutions", icon: "cart", title: "AI search and recommendations",
    desc: "Store search that understands what customers mean, like \"red dress under 20k\", plus product recommendations that lift order value.",
    tags: ["Smart search", "Recommendations", "Upsell", "E-commerce"] },
  { group: "AI solutions", icon: "flow", title: "AI workflow automation",
    desc: "Turn emails, WhatsApp orders and voice notes into tasks, orders and summaries automatically, connected to the tools you already use.",
    tags: ["Email triage", "Order capture", "Voice notes", "Summaries"] },
  { group: "AI solutions", icon: "shield", title: "Fraud and risk alerts",
    desc: "Flag unusual transactions and suspicious sign-ups early, combining clear business rules with AI scoring, for fintechs and online stores.",
    tags: ["Transaction monitoring", "Risk scoring", "Alerts", "Fintech"] },

  { group: "E-commerce", core: true, icon: "cart", title: "Online stores and marketplaces",
    desc: "Stores with catalogue, cart, secure checkout, delivery zones, inventory and an admin dashboard your team can run.",
    tags: ["Online stores", "Checkout", "Delivery zones", "Admin"] },
  { group: "E-commerce", icon: "layers", title: "Inventory, invoicing and order systems",
    desc: "The back office behind a growing business: stock, invoices, orders and reports in one place instead of spreadsheets.",
    tags: ["Inventory", "Invoicing", "Orders", "Reports"] },

  { group: "Web & business software", icon: "web", title: "Custom web applications",
    desc: "Business web apps, customer portals and dashboards, designed and built end to end on a secure backend.",
    tags: ["Portals", "Dashboards", "Booking", "Admin panels"] },
  { group: "Web & business software", icon: "layers", title: "SaaS and enterprise systems",
    desc: "Multi-tenant platforms for HR and payroll, logistics and operations, with role-based access and approvals.",
    tags: ["HR & payroll", "Logistics", "Multi-tenant", "RBAC"] },
  { group: "Web & business software", icon: "mobile", title: "Mobile app backends",
    desc: "The APIs, authentication, OTP and notifications behind iOS and Android apps, ready to scale with your users.",
    tags: ["REST APIs", "OTP", "Notifications", "Auth"] },
  { group: "Web & business software", icon: "flow", title: "Workflow automation",
    desc: "Replace paper and spreadsheets with approval workflows, scheduled reports and automatic notifications.",
    tags: ["Approvals", "Reports", "Notifications"] },

  { group: "Cloud, security & support", icon: "cloud", title: "Cloud and DevOps",
    desc: "Hosting on Azure, Docker containers and automated build-and-release pipelines, so every release is fast and safe.",
    tags: ["Azure", "Docker", "CI/CD", "Monitoring"] },
  { group: "Cloud, security & support", core: true, icon: "shield", title: "Security and compliance",
    desc: "Encryption, access control, audit trails and OWASP protections, and fixes for findings from penetration tests.",
    tags: ["OWASP", "Pen-test fixes", "RBAC & SSO", "Audit trails"] },
  { group: "Cloud, security & support", icon: "wrench", title: "Rescue, maintenance and support",
    desc: "I take over existing codebases, trace production failures, fix them in priority order and keep things running.",
    tags: ["Code audits", "Bug fixing", "Performance", "Monthly support"] },
  { group: "Cloud, security & support", icon: "chat", title: "Code and architecture reviews",
    desc: "An experienced second opinion on your code, architecture or technology choices before you scale or raise money.",
    tags: ["Code review", "Architecture", "Tech choices"] }
];

/* The four focus areas (the big accordion). Each name must match a "group" in SERVICES. */
const FOCUS = {
  "Fintech & payments": "My speciality. Banking, wallets, transfers and payment integrations, built by someone who has shipped them for live banks.",
  "AI solutions": "Practical AI that saves time and wins sales: assistants that answer customers 24/7, read documents, and automate busywork, built safely on your own data.",
  "E-commerce": "Online stores and the systems behind them, with checkout, delivery and inventory that hold up on your busiest sales day.",
  "Web & business software": "Custom web apps, SaaS platforms and mobile backends that replace spreadsheets and paperwork.",
  "Cloud, security & support": "Reliable hosting, safe releases, security fixes and ongoing support once your product is live."
};

/* Background photo for each focus area (illustrative photos from Unsplash) */
const FOCUS_IMAGES = {
  "Fintech & payments": "https://images.unsplash.com/photo-1677058870677-8f50eb20aff5",
  "AI solutions": "https://images.unsplash.com/photo-1604145559206-e3bce0040e2d",
  "E-commerce": "https://images.unsplash.com/photo-1687422808311-a776f467a468",
  "Web & business software": "https://images.unsplash.com/photo-1531482615713-2afd69097998",
  "Cloud, security & support": "https://images.unsplash.com/photo-1558494949-ef010cbdcc31"
};
const ECOSYSTEM_IMAGE = "https://images.unsplash.com/photo-1550751827-4bd374c3f58b";

/* Starting prices (shown under services). Keep these in line with your proposals. Leave [] to hide. */
/* Starting prices: leave [] to keep the price cards hidden (enterprise style).
   To show them again, paste the list back in, e.g.
   { name: "Online store", from: "₦1,500,000", note: "..." }, */
const PRICING = [];
/* One-line price guide shown under the services. Leave "" to hide it. */
const PRICE_LINE = "Projects typically start from ₦1.5M. Every quote is fixed, written and paid in milestones.";

/* Analytics: paste ONE id to start counting visitors. Leave "" to switch off.
   Google Analytics 4: "G-XXXXXXXXXX"  ·  Cloudflare Web Analytics: the token from your Cloudflare dashboard */
const ANALYTICS = { ga4: "", cloudflare: "" };

/* Industries you serve (shown as a strip under services) */
const INDUSTRIES = ["Banking & fintech", "Retail & e-commerce", "HR & payroll", "Logistics", "Education", "SMEs & startups"];

/* Technologies & platforms (the "ecosystem" wall) */
const TECH = ["C# / .NET", "ASP.NET Core", "Microsoft Azure", "SQL Server", "PostgreSQL", "MySQL", "Redis", "Kafka",
  "Docker", "Azure DevOps", "Azure AD", "EF Core", "NIP transfers", "CoralPay", "Biometric KYC", "SendGrid", "REST APIs", "Microservices", "AI / LLM APIs", "Azure AI", "Clean Architecture", "Serilog"];

/* Case studies — opened from the "Read the case study" button (matched by project title) */
const CASES = {
  "Digital Banking Platform for a Commercial Bank": {
    client: "A Nigerian commercial bank · live mobile banking platform",
    role: "Senior backend engineer, owner of 5 microservices",
    problem: "A bank's live digital platform needed its identity verification, card issuance and investment services to be reliable at scale and ready for security review.",
    did: [
      "Stabilised BVN/NIN identity verification through careful log analysis and root-cause fixes",
      "Redesigned biometric liveness checks into a simpler, stateless mobile flow",
      "Built a self-healing recovery flow for card issuance",
      "Hardened card endpoints with strict token validation",
      "Corrected Islamic investment (Mudarabah) profit and liquidation logic",
      "Built beneficiary management end to end and implemented security-review recommendations for staff authentication"
    ],
    result: "Reliable onboarding and card issuance, correct investment calculations, and services ready for the bank's security standards."
  },
  "Enterprise HR & Payroll Platform": {
    client: "An enterprise software company · multi-tenant SaaS",
    role: "Backend lead",
    problem: "Organisations needed one secure system for HR, payroll and approvals instead of spreadsheets, with each company's data strictly isolated.",
    did: [
      "Architected a multi-tenant platform with tenant isolation on Azure SQL",
      "Built JWT (RS256) auth, Azure AD single sign-on and hierarchical RBAC with 200+ permissions",
      "Delivered 17 HR modules and 1,000+ API endpoints: payroll, recruitment, performance, leave, disciplinary",
      "Engineered a Nigerian payroll engine (PAYE, pension, NHIS) with payslips and approval workflows",
      "Integrated bank bulk-payment APIs for salary runs, with signed requests and audit trails",
      "Added rate limiting, security headers, request signing and full audit logging"
    ],
    result: "A complete HR and payroll platform companies can run end to end, from hiring to paying salaries into bank accounts."
  },
  "Agent Wallet & Transfer Platform": {
    client: "A payment service bank · agent banking",
    role: "Backend engineer",
    problem: "Agents needed secure wallets to move money (P2P, inter-bank, cash-out) with correct fees and a full audit trail for compliance.",
    did: [
      "Built a 4-layer Clean Architecture .NET 9 backend following SOLID principles",
      "Implemented PIN security with PBKDF2-SHA256, lockout and constant-time comparison",
      "Added OTP verification over SMS, email and voice call",
      "Integrated core banking and NIP for real-time lookups and inter-bank transfers",
      "Engineered a fee engine supporting flat, percentage and capped charges per transaction type",
      "Added structured request/response logging for observability and compliance"
    ],
    result: "Agents can manage wallets and send money across banks securely, with every transaction auditable."
  },
  "Digital Banking & Investment Platform": {
    client: "A Lagos fintech company",
    role: "Backend engineer",
    problem: "One platform had to combine digital banking, stock trading and investments, and stay reliable as each part scaled.",
    did: [
      "Built 11 microservices behind an API gateway, each with its own database",
      "Designed event-driven communication with Kafka",
      "Developed onboarding with BVN/NIN and facial biometrics",
      "Integrated real-time NGX stock trading, transfers and bill payments through partner APIs",
      "Implemented JWT, MFA, biometric login and RBAC with 45+ permissions",
      "Shipped on Docker and Azure Container Apps with CI/CD and centralised logging"
    ],
    result: "Banking, trading and investing on one loosely coupled platform, deployable and observable in the cloud."
  },
  "AI Shopping Assistant — Demo": {
    client: "SmilesPay Solutions · demo project",
    role: "Designed and built end to end",
    problem: "Online shops lose sales when customers can't get quick answers about products, prices and delivery, especially at night and on weekends.",
    did: [
      "A chat assistant that understands everyday questions like \"show me shirts under 40k\"",
      "Product answers with prices and an Add to cart button inside the chat",
      "Instant delivery quotes by Lagos area or state",
      "Order tracking by order number, connected to the store's orders",
      "Answers on returns, payment options and pickup",
      "Clear handover to a human on WhatsApp when the assistant can't help"
    ],
    result: "Customers get answers in seconds at any hour. In client projects the assistant runs on an AI model connected to your products, policies and order data, on your website and WhatsApp."
  },
  "Adire & Co. — Demo Online Store": {
    client: "SmilesPay Solutions · demo project",
    role: "Designed and built end to end",
    problem: "Clients want to see an online store working before they commit. This demo shows the shopping and checkout experience I build for Nigerian businesses.",
    did: [
      "Mobile-first catalogue with categories, search and product details",
      "Cart that remembers items between visits",
      "Checkout with Lagos and nationwide delivery zones and automatic delivery fees",
      "Payment step ready for a real gateway (runs in safe demo mode here)",
      "Order confirmation with an order number and status tracking",
      "A simple admin view of orders and revenue"
    ],
    result: "A working store you can try in your browser. Your real store gets your brand, your products, live payments and a secure backend."
  }
};
