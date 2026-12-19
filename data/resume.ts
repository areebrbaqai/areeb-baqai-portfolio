// All site content lives here. Edit this file to update the portfolio.

export const profile = {
  name: "Areeb Baqai",
  title: "Staff Full Stack Engineer",
  stackLine: "Next.js · React · Node.js (NestJS) · Python (Django) · PostgreSQL",
  location: "Karachi, Pakistan",
  email: "areebbaqai@gmail.com",
  phone: "+92 347 2011016",
  // Set to true if you want your phone number shown publicly on the site.
  showPhone: false,
  linkedin: "https://www.linkedin.com/in/areebbaqai",
  resumePath: "/Areeb_Baqai_Resume.pdf",
  // Change this to your Vercel / custom domain after deploying.
  siteUrl: "https://areebbaqai.vercel.app",
  summary:
    "Staff Full Stack Engineer with 12+ years of experience building enterprise SaaS, cloud security (CASB), e-learning, and AI-powered products. I deliver features end to end: Next.js, React, and Angular frontends, REST APIs in Django and NestJS, data modeling in PostgreSQL and MongoDB, JWT and MFA authentication, third-party integrations, and CI/CD deployment.",
  summary2:
    "I've led a team of 6 engineers through a full platform rebuild and owned architecture and roadmap decisions with clients and senior management. I run an AI-assisted (agentic) workflow with Claude, Cursor, and Kiro, using parallel agent sessions under strict code review and testing to ship faster without lowering quality.",
};

export const stats = [
  { value: "12+", label: "Years building software" },
  { value: "6", label: "Engineers led on a V2 rebuild" },
  { value: "8+", label: "Products shipped for global clients" },
  { value: "MS", label: "Information Security, NED" },
];

export const skills: { group: string; items: string[] }[] = [
  {
    group: "Frontend",
    items: ["Next.js", "React", "Angular", "Vue.js", "TypeScript", "JavaScript", "RxJS", "NGXS", "PrimeNG", "D3.js", "HTML5", "CSS3"],
  },
  {
    group: "Backend",
    items: ["Node.js", "NestJS", "Python", "Django", "REST API design", "JWT auth", "MFA", "JSON Schema", "Jinja"],
  },
  { group: "Databases & ORM", items: ["PostgreSQL", "MongoDB", "TypeORM"] },
  {
    group: "Cloud, DevOps & Integrations",
    items: ["GCP (foundational)", "CI/CD pipelines", "Bunny video APIs", "WordPress"],
  },
  {
    group: "Architecture",
    items: ["Full stack system design", "API & data modeling", "Frontend architecture", "Legacy modernization", "Dashboards & data viz"],
  },
  {
    group: "Testing & Delivery",
    items: ["Jest", "Code review", "PR governance", "Technical docs", "Agile / Scrum", "Sprint planning"],
  },
  {
    group: "AI-Assisted Development",
    items: ["Claude", "Cursor", "Kiro", "Parallel agent sessions", "Human review & testing"],
  },
];

export type Role = {
  company: string;
  title: string;
  period: string;
  stack?: string[];
  points: string[];
};

export const experience: Role[] = [
  {
    company: "Rushd · AI Coach-Matching Platform",
    title: "Full Stack Developer (via Techwards)",
    period: "Oct 2026 – Present",
    stack: ["Next.js", "Python", "Django", "Bunny APIs", "CI/CD", "WordPress"],
    points: [
      "Built the video courses feature end to end: Django REST APIs, Next.js upload and publishing flows, and Bunny API integration for video upload and streaming, so coaches publish courses without engineering support.",
      "Developed a short-form video reels feature across Next.js and Django APIs, adding a new content and engagement format.",
      "Integrated a CI/CD pipeline for the Rushd website, automating builds and deployments.",
      "Maintain the public WordPress website (rushd.coach) alongside the core product.",
    ],
  },
  {
    company: "Chaajao · Learning Platform",
    title: "Engineering Lead (via Techwards)",
    period: "Jun 2025 – Sep 2026",
    stack: ["Next.js", "Python", "Django", "Native mobile apps"],
    points: [
      "Led a team of 6 engineers through the Version 2 rebuild, owning planning, task allocation, code review, and delivery from kickoff to release.",
      "Owned architecture and roadmap decisions, working daily with the client and reporting weekly to senior management.",
      "Built an advanced dashboard, test analytics, and structured learning content (chapter and class notes) with Next.js and Django APIs.",
      "Stabilized the legacy web app, admin portal, and native mobile apps, and finalized development documentation for a stable V2 base.",
      "Introduced an agentic workflow (Claude, Cursor, Kiro) with mandatory human review and testing of all generated code.",
    ],
  },
  {
    company: "Techwards",
    title: "Backend Engineering & Architecture",
    period: "Nov 2024 – May 2025",
    stack: ["Node.js", "NestJS", "TypeORM", "PostgreSQL", "JWT"],
    points: [
      "Designed and implemented Node.js and NestJS backend services, including REST API architecture, JWT authentication, TypeORM, and PostgreSQL data modeling.",
    ],
  },
  {
    company: "Techwards · Product Engineering",
    title: "Lead Software Engineer",
    period: "Aug 2022 – Nov 2024",
    stack: ["Next.js", "React", "NestJS", "Vue.js", "Python", "PostgreSQL"],
    points: [
      "Led frontend delivery for multiple AI and SaaS products (see Selected Projects below), from POC to MVP.",
      "Ran sprint planning and pull request governance across product teams.",
    ],
  },
  {
    company: "Broadcom Symantec CASB (Techwards client)",
    title: "Senior Software Engineer, UI Modernization",
    period: "Jun 2020 – Jul 2022",
    stack: ["Angular 2+", "TypeScript", "NGXS", "RxJS", "PrimeNG", "Jest"],
    points: [
      "Modernized the CASB product UI from AngularJS to Angular 2+, moving a large enterprise security product onto a maintainable modern stack.",
      "Built dashboards with charts, advanced filters, search, and customizable widgets for enterprise security teams.",
      "Built JSON Schema form definitions with Jinja templates and a proof-of-concept frontend architecture.",
      "Mentored junior developers and reviewed and tested their features.",
    ],
  },
  {
    company: "Elastica → Blue Coat → Symantec (Broadcom)",
    title: "Software Engineer → Senior Software Development Engineer",
    period: "Dec 2014 – Jun 2020",
    stack: ["AngularJS", "JavaScript", "D3.js", "Python", "MongoDB"],
    points: [
      "Worked on CloudSOC CASB, the fastest-growing product within Symantec for 6+ consecutive quarters. Promoted through three roles across the Elastica, Blue Coat, and Symantec acquisitions.",
      "Built and owned core modules end to end, including Securlets, Store, and Reporting Dashboard, integrating the AngularJS frontend with Python and MongoDB services.",
      "Built charts and dashboard views with D3.js for security analytics and reporting.",
      "Triaged release tickets and resolved customer issues as part of the Agile release process.",
    ],
  },
];

export type Project = {
  name: string;
  tag: string;
  stack: string[];
  period?: string;
  description: string;
};

export const projects: Project[] = [
  {
    name: "Mofkrah",
    tag: "AI meeting notes",
    period: "2024",
    stack: ["Next.js", "NestJS", "PostgreSQL", "TypeORM"],
    description:
      "Arabic and English meeting-notes product where a bot joins meetings and delivers transcripts and summaries. Built a full calendar, speaker-wise transcripts, an action-item dashboard, and NestJS CRUD APIs with JWT auth, taking it from POC to MVP.",
  },
  {
    name: "Chatwards",
    tag: "AI chatbot platform",
    period: "2023 – 2024",
    stack: ["Next.js", "Python"],
    description:
      "Knowledgebase chatbot platform. Led the frontend and built bot configuration, user invites, user management, and add-on views integrated with Python backend services.",
  },
  {
    name: "Rushd Video Courses & Reels",
    tag: "Creator tooling",
    period: "2026",
    stack: ["Next.js", "Django", "Bunny"],
    description:
      "End-to-end course publishing and short-form reels for an AI coach-matching platform, with video upload and streaming through Bunny APIs.",
  },
  {
    name: "Chaajao V2",
    tag: "E-learning rebuild",
    period: "2025 – 2026",
    stack: ["Next.js", "Django", "Mobile"],
    description:
      "Full platform rebuild led with a team of 6: advanced dashboard, test analytics, and structured chapter and class notes.",
  },
  {
    name: "Human Safety Environment",
    tag: "Safety inspections",
    stack: ["React", "NestJS"],
    description:
      "Safety inspection monitoring platform with dashboard, reports, and action pages, plus locations and user management.",
  },
  {
    name: "SEED SaaS Starter Kit",
    tag: "Internal accelerator",
    stack: ["React", "NestJS", "MFA"],
    description:
      "User profile and multi-factor authentication configuration across React and NestJS for a starter kit that cuts setup time for new client projects.",
  },
  {
    name: "CloudSOC CASB",
    tag: "Enterprise security",
    stack: ["Angular", "AngularJS", "D3.js", "Python", "MongoDB"],
    description:
      "Core modules (Securlets, Store, Reporting Dashboard) and the later AngularJS → Angular 2+ modernization of a large enterprise cloud security product.",
  },
  {
    name: "Digital Health",
    tag: "Healthcare forms",
    stack: ["Vue.js", "Python", "Jinja"],
    description:
      "Frontend features and server-side JSON Schema form definitions rendered with Python Jinja templates.",
  },
];

export const education = [
  { degree: "MS in Information Security", school: "NED University of Engineering and Technology", period: "2018 – 2020" },
  { degree: "Bachelor's in Computer Science and IT", school: "NED University of Engineering and Technology", period: "2011 – 2014" },
];
