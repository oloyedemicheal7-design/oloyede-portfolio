export const profile = {
  name: "Oloyede Micheal",
  fullName: "Oloyede Micheal Oluwasegun",
  initials: "OM",
  role: "Product Designer & AI Product Engineer",
  title: "Product Designer · AI Product Engineer",
  location: "Lagos, Nigeria",
  timeZone: "Africa/Lagos",
  email: "oloyedemicheal7@gmail.com",
  phone: "+234 815 553 6353",
  phoneHref: "tel:+2348155536353",
  linkedin: "https://www.linkedin.com/in/oloyede-micheal-2a9004177/",
  x: "https://x.com/yourdesignpro1",
  portfolio: "https://oloyede-portfolio.vercel.app",
  cv: "/Oloyede_Micheal_CV_2026.pdf",
  cvPages: ["/resume-pages/cv-1.webp", "/resume-pages/cv-2.webp"],
  available: "Available for senior product design & AI product roles",
  summary:
    "I'm Oloyede Micheal, a Product Designer and AI Product Engineer turning complex problems into simple, meaningful and functional digital experiences.",
  hero: "I design what matters. I build what works.",
  positioning:
    "Product Designer and AI Product Engineer with 6+ years across fintech, enterprise software, product management and AI-powered applications. I think like a product manager, design like a product designer and build like a product engineer.",
} as const;

export const clientLogos = [
  "Sterling Bank",
  "Bazara Tech",
  "Gozade",
  "Syntrum",
  "Hackcity Tech",
  "Platnovate",
  "EDULight",
  "Dove Beauty House",
] as const;

export const principles = [
  {
    number: "01",
    title: "Understand the system",
    body: "Before the interface, there is a rule system: the policy, the permission, the handoff, the thing that makes the work hard. I map that first.",
  },
  {
    number: "02",
    title: "Design the decision",
    body: "The best screens reduce the number of decisions a person has to hold at once. Clarity is not minimalism; it is the right information at the right moment.",
  },
  {
    number: "03",
    title: "Build the proof",
    body: "A prototype that runs is a better argument than a mockup that doesn't. I ship the interface, test it in the browser and stay accountable for the experience.",
  },
] as const;

export const nav = [
  { label: "Work", href: "/#work", id: "work" },
  { label: "About", href: "/#about", id: "about" },
  { label: "Lab", href: "/#lab", id: "lab" },
  { label: "Experience", href: "/#experience", id: "experience" },
  { label: "Contact", href: "/#contact", id: "contact" },
] as const;

export const stats = [
  { value: "6+", label: "Years in product & brand design" },
  { value: "80+", label: "Design system components" },
  { value: "4", label: "Enterprise products shipped" },
  { value: "3", label: "Client banks adopted a platform I helped design" },
] as const;

export type Capability = "Design" | "Product" | "Engineering";

export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  location: string;
  type: string;
  capabilities: Capability[];
  summary: string;
  highlights: string[];
  projects: string[];
  stack?: string[];
  current?: boolean;
}

export const experience: ExperienceItem[] = [
  {
    company: "Gozade",
    role: "Senior Product Designer",
    period: "Jun 2026 — Present",
    location: "United Kingdom · Contract",
    type: "IT Services & Consulting",
    capabilities: ["Design", "Product"],
    current: true,
    summary:
      "Leading design for two client platforms, from concept through to shipped products accepted by paying customers.",
    highlights: [
      "Lead design delivery for Nest My Pets, a two-sided pet-sitting and boarding marketplace covering owner, sitter and admin experiences.",
      "Designed the payment management flow — payment after task confirmation, admin payout release, and owner/sitter activity dashboards.",
      "Designed Albion, a virtual address, nominee and registered-office services platform with separate buyer and admin portals.",
    ],
    projects: ["Nest My Pets", "Albion"],
    stack: ["Figma", "Design systems", "AI-assisted prototyping"],
  },
  {
    company: "Bazara Tech",
    role: "Product Designer",
    period: "Jul 2024 — Apr 2026",
    location: "Fintech & Enterprise SaaS",
    type: "Product design, product management & engineering contributions",
    capabilities: ["Design", "Product", "Engineering"],
    summary:
      "Designed across four concurrent enterprise platforms while authoring PRDs, partnering with engineers and building AI-assisted prototypes.",
    highlights: [
      "Architected an 80+ component cross-platform design system used across all four products, cutting new-screen design time by roughly 40%.",
      "Designed corporate banking payment initiation, bulk transfers, beneficiary management and multi-level approvals across web and mobile.",
      "Designed the full ITSM module suite — incident, problem and change management, service catalogue, knowledge base, asset/CMDB and SLA monitoring.",
      "Authored PRDs, researched requirements and prioritised feature work alongside PMs and engineering.",
      "Built functional, interactive prototypes with Claude Code and Lovable to validate flows before engineering handoff.",
    ],
    projects: ["Manovar Engage", "ManovarConnect", "Manovar Reporting", "Manovar Talent"],
    stack: ["Figma", "Claude Code", "Lovable", "Design systems"],
  },
  {
    company: "Sterling Bank",
    role: "Product Designer",
    period: "Feb 2024 — Dec 2024",
    location: "Nigeria",
    type: "Banking & financial services",
    capabilities: ["Design", "Product"],
    summary:
      "Designed Gazelle, a self-serve digital lending experience that moved a branch-dependent loan process into web and mobile.",
    highlights: [
      "Contributed to the full loan application flow: eligibility screening, credit scoring, document upload and offer acceptance.",
      "Designed credit scoring and eligibility screens that translated underwriting logic into plain, actionable language.",
      "Designed the loan dashboard giving customers visibility into disbursement, balance and repayment schedules.",
      "Supported compliance and UAT sign-off for Gazelle, achieved without a single design revision.",
    ],
    projects: ["Gazelle — Digital Loan Product"],
    stack: ["Figma", "Prototyping", "UAT"],
  },
  {
    company: "Sterling Bank / Bazara Tech",
    role: "Product Manager & Technical Analyst",
    period: "Client engagement",
    location: "Nigeria",
    type: "Core banking delivery",
    capabilities: ["Product", "Engineering", "Design"],
    summary:
      "Worked with the project lead on validation, UAT and integration checks for a modern core banking platform.",
    highlights: [
      "Validated role-based access control dashboards supporting 200+ internal operators, securing compliance and audit approval before launch.",
      "Identified and resolved 17 usability and functional issues pre-launch across critical financial workflows.",
      "Worked alongside design and engineering on core modules including user and role management, product factory and branch operations.",
    ],
    projects: ["Seabass — Sterling Bank Core Application"],
    stack: ["UAT", "RBAC", "Integration validation", "PRDs"],
  },
  {
    company: "Platnovate",
    role: "Product Designer",
    period: "Jun 2023 — Jan 2024",
    location: "Nigeria",
    type: "B2B SaaS",
    capabilities: ["Design", "Product"],
    summary:
      "Designed role-based dashboards and onboarding flows for a B2B SaaS platform, with a focus on reducing friction in core tasks.",
    highlights: [
      "Ran three rounds of usability testing that reduced task-completion time on the primary flow by 30%.",
      "Led an information architecture overhaul, cutting average click depth to primary actions from five to three.",
      "Designed NeedArtisan, a marketplace connecting customers with skilled local artisans.",
    ],
    projects: ["NeedArtisan", "Platnovate B2B SaaS"],
    stack: ["Figma", "Usability testing", "Information architecture"],
  },
  {
    company: "Syntrum",
    role: "Product Designer",
    period: "Mar 2023 — Sep 2023",
    location: "Dubai",
    type: "Blockchain / Web3",
    capabilities: ["Design"],
    summary:
      "Designed wallet, transfer and portfolio experiences for a live blockchain platform at mainnet launch.",
    highlights: [
      "Designed wallet connection, token transfer and portfolio dashboard interfaces across web and mobile.",
      "The platform shipped to 10,000+ wallet users at mainnet launch.",
      "Produced a visual asset system adopted across five marketing campaigns with zero revision cycles after handoff.",
    ],
    projects: ["Syntrum Wallet"],
    stack: ["Figma", "Web3 UX", "Visual systems"],
  },
  {
    company: "Hackcity Tech",
    role: "Product Designer",
    period: "Jun 2022 — Mar 2023",
    location: "California",
    type: "Fintech / Edtech",
    capabilities: ["Design"],
    summary:
      "Contributed to cross-border payments and global tuition products, standardising the wireframe-to-handoff process.",
    highlights: [
      "Contributed to the end-to-end design of Piremet, an international money-transfer platform covering cross-border payments, recipient management and transaction tracking.",
      "Designed Educart, a global tuition-payment platform for international students, focused on clarity and trust across payment scenarios.",
      "Introduced a structured wireframe-to-handoff workflow that cut client revision cycles by an average of two rounds per project.",
    ],
    projects: ["Piremet", "Educart"],
    stack: ["Figma", "Design systems", "Fintech UX"],
  },
  {
    company: "Exclusive Graphics",
    role: "Brand Designer",
    period: "Jun 2020 — Mar 2023",
    location: "Nigeria",
    type: "Brand & graphic design",
    capabilities: ["Design"],
    summary:
      "Built brand identities and visual systems for clients across digital, print and presentation formats.",
    highlights: [
      "Developed and maintained brand identities — logos, colour palettes, typography and visual guidelines — for multiple clients.",
      "Produced marketing materials across social, print and presentation formats in collaboration with marketing, product and content teams.",
    ],
    projects: ["Brand identity systems"],
    stack: ["Adobe Photoshop", "Typography", "Brand systems"],
  },
];

export const capabilities = [
  {
    key: "Think",
    title: "Product thinking",
    body: "I frame the problem before the pixels. Requirements, PRDs, prioritisation, UAT and stakeholder alignment are part of the design work — not someone else's job.",
    tags: ["Discovery", "PRDs", "Prioritisation", "UAT"],
  },
  {
    key: "Design",
    title: "Product design",
    body: "End-to-end interfaces for complex, regulated products. Strong systems thinking, interaction design and the Figma craft to make it real.",
    tags: ["UX/UI", "Design systems", "Prototyping", "Research"],
  },
  {
    key: "Build",
    title: "Product engineering",
    body: "I close the gap between the file and the product using Next.js, React, TypeScript, Tailwind, Supabase and AI-assisted development.",
    tags: ["Next.js", "React", "TypeScript", "Supabase"],
  },
] as const;

export const skillGroups = [
  {
    title: "Product design",
    items: [
      "End-to-end product design",
      "Design systems",
      "Component libraries",
      "Interaction design",
      "User flows & wireframes",
      "Information architecture",
      "Mobile-first design",
      "MVP design",
    ],
  },
  {
    title: "UX practice",
    items: [
      "User research & validation",
      "Usability testing",
      "Accessibility (WCAG)",
      "Developer handoff",
      "Figma Dev Mode",
      "Prototyping",
    ],
  },
  {
    title: "Product management",
    items: [
      "Requirements gathering",
      "PRD authoring",
      "Feature prioritisation",
      "Stakeholder collaboration",
      "Product demos",
      "UAT & delivery support",
    ],
  },
  {
    title: "Product engineering",
    items: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Supabase",
      "Git & Vercel",
      "AI-assisted development",
    ],
  },
] as const;

export const tools = [
  "Figma",
  "ProtoPie",
  "Claude",
  "Claude Code",
  "Cursor",
  "OpenCode",
  "Lovable",
  "OpenAI Codex",
  "Next.js",
  "React",
  "TypeScript",
  "Tailwind CSS",
  "Supabase",
  "Vercel",
  "Adobe Photoshop",
] as const;

export const education = [
  {
    title: "Higher National Diploma, Mechanical Engineering",
    year: "2021",
  },
  {
    title: "National Diploma, Mechanical Engineering",
    year: "2017",
  },
] as const;

export const certifications = [
  "Certified UI/UX Designer",
  "Advanced Prototyping",
  "Generative AI for Product Managers & Designers",
  "No-Code / Low-Code Application Development",
  "Product Management: Building Digital Products End-to-End",
] as const;

export interface ProjectImage {
  src: string;
  alt: string;
  caption?: string;
  span?: "full" | "half" | "tall";
}

export type CaseBlock =
  | {
      type: "text";
      title?: string;
      paragraphs: string[];
      bullets?: string[];
      note?: string;
    }
  | {
      type: "stats";
      items: { value: string; label: string }[];
    }
  | {
      type: "decisions";
      items: { title: string; body: string }[];
    }
  | {
      type: "gallery";
      images: ProjectImage[];
      columns?: 1 | 2;
    }
  | {
      type: "quote";
      text: string;
      source: string;
    };

export interface CaseSection {
  id: string;
  label: string;
  title: string;
  blocks: CaseBlock[];
}

export interface Project {
  slug: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  company: string;
  year: string;
  industry: string;
  role: string;
  type: string;
  status: "Shipped" | "Live" | "In development" | "Prototype" | "Experiment" | "Pre-launch";
  summary: string;
  problem: string;
  cover: string;
  coverAlt: string;
  coverRatio?: "wide" | "tall" | "square";
  tags: string[];
  skills: string[];
  team?: string;
  timeline?: string;
  platforms?: string;
  live?: string;
  featured?: boolean;
  index?: number;
  outcomeNote?: string;
  caveat?: string;
  sections: CaseSection[];
}

const commonRoles = {
  team: "Product managers, engineers, QA and client stakeholders",
};

export const projects: Project[] = [
  {
    slug: "corporate-banking",
    title: "Manovar Engage — Corporate Banking",
    shortTitle: "Corporate Banking",
    subtitle: "Streamlining enterprise financial operations through unified digital banking",
    company: "Bazara Tech",
    year: "2024 — 2025",
    industry: "Fintech · Enterprise",
    role: "Product Designer",
    type: "Web & native mobile",
    status: "Shipped",
    featured: true,
    index: 1,
    summary:
      "A corporate banking platform helping businesses manage payments, accounts, approvals and transaction tracking through one centralised interface.",
    problem:
      "Corporate banking teams were working across fragmented tools for high-volume payments, beneficiary management and multi-level approvals. The work was slow, error-prone and hard to audit.",
    cover: "/case-images/dashboard-CpyYKPo9.webp",
    coverAlt: "Manovar Engage corporate banking dashboard",
    coverRatio: "wide",
    tags: ["Fintech", "Enterprise", "Web & Mobile"],
    skills: ["Product design", "Design systems", "Payments", "Approval workflows"],
    team: "Product manager, engineers, QA and banking stakeholders",
    timeline: "6—9 months",
    platforms: "Web application + native mobile",
    outcomeNote:
      "The adoption and design-system figures below come from the CV and internal delivery records. I've left out client-confidential performance data.",
    sections: [
      {
        id: "overview",
        label: "Overview",
        title: "A single operating layer for corporate money movement",
        blocks: [
          {
            type: "text",
            paragraphs: [
              "Manovar Engage is a corporate banking product for businesses managing payments, accounts, beneficiaries and approvals. I designed the core payment and approval experiences across web and mobile, working within a four-product design system at Bazara Tech.",
              "The brief was not to make banking look modern. It was to make high-volume, high-consequence work feel legible: who is paying, who approves, what happens next, and where the audit trail lives.",
            ],
          },
          {
            type: "stats",
            items: [
              { value: "3", label: "Client banks adopted the platform" },
              { value: "80+", label: "Shared design system components across four enterprise products" },
              { value: "~40%", label: "Reduction in new-screen design time" },
            ],
          },
        ],
      },
      {
        id: "context",
        label: "Context",
        title: "The work behind the interface",
        blocks: [
          {
            type: "text",
            paragraphs: [
              "Corporate banking is a chain of custody. A payment is initiated by one person, checked by another, approved by a third, and reconciled later. Each step needs a clear owner, a visible state and an audit trail.",
              "The existing experience assumed a desk-bound operator with a wide screen. In reality, approvers were often between meetings or away from their desks. The mobile experience had to preserve the same controls and confidence as the web product — not become a read-only companion.",
            ],
            bullets: [
              "Payment initiation and bulk transaction upload",
              "Beneficiary management and validation",
              "Multi-level approval workflows with role-based permissions",
              "Liquidity, account overview and transaction tracking",
              "Mobile approvals for on-the-go decision makers",
            ],
          },
        ],
      },
      {
        id: "problem",
        label: "Problem",
        title: "High-volume work, low-confidence interfaces",
        blocks: [
          {
            type: "text",
            paragraphs: [
              "The product had to hold two truths at once: corporate users need speed, but financial operations cannot trade accuracy for it. Bulk files need validation before submission. Approvals need context before a decision. Status needs to be visible without a phone call.",
            ],
            note:
              "Problem statement: How might we make corporate payments and approvals fast enough for daily operations, while making every consequential action clear, traceable and safe?",
          },
        ],
      },
      {
        id: "role",
        label: "Role",
        title: "What I owned",
        blocks: [
          {
            type: "text",
            paragraphs: [
              "I was the product designer on the corporate banking platform within a four-product enterprise suite. I worked with product managers and engineers from requirements through delivery, designed core payment and approval flows, and contributed components and patterns to the shared design system.",
            ],
            bullets: [
              "Mapped payment initiation, bulk transfer and approval workflows",
              "Designed dashboard, account and liquidity views",
              "Designed mobile approval and mobile home experiences",
              "Created reusable patterns for data-heavy tables, filters and status states",
              "Supported stakeholder demos and product presentations",
            ],
          },
        ],
      },
      {
        id: "discovery",
        label: "Discovery",
        title: "Designing for the shape of the work",
        blocks: [
          {
            type: "text",
            paragraphs: [
              "I ran stakeholder interviews with banking teams, analysed existing workflows, and benchmarked enterprise banking products including Oracle Banking Digital Experience and Temenos Infinity. The useful insight was not a feature gap — it was a confidence gap.",
              "Approvers did not need more data on screen. They needed the right data in the right order: amount, beneficiary, source account, approval stage, and the consequence of saying yes.",
            ],
          },
          {
            type: "gallery",
            images: [
              {
                src: "/case-images/liquidity-CKnPPygq.webp",
                alt: "Liquidity management screen with cash position and entity breakdown",
                caption: "Liquidity overview — cash position across accounts and entities",
                span: "full",
              },
              {
                src: "/case-images/administration-jC-dO_nl.webp",
                alt: "Administration panel with segregation of duties configuration",
                caption: "Administration and segregation-of-duties controls",
              },
              {
                src: "/case-images/role-management-Y-8BNiOl.webp",
                alt: "Role management screen with permission controls",
                caption: "Role-based access and approval permissions",
              },
            ],
            columns: 2,
          },
        ],
      },
      {
        id: "decisions",
        label: "Decisions",
        title: "Four decisions that shaped the product",
        blocks: [
          {
            type: "decisions",
            items: [
              {
                title: "Validate before the file is uploaded",
                body: "Bulk payments fail at the edges: wrong formats, missing fields, unmatched beneficiaries. I designed the upload flow to surface validation early, with a preview state before submission rather than a generic error after it.",
              },
              {
                title: "Make the approval chain visible",
                body: "Every payment shows its current stage, who has acted and what remains. The approval view is structured as a timeline, not a status badge, so an approver can understand the history before making a decision.",
              },
              {
                title: "One dashboard, different jobs",
                body: "A finance lead needs liquidity and exposure. An operator needs pending actions. The dashboard uses role-based hierarchy so the first screen answers the question each role actually opens the product with.",
              },
              {
                title: "Mobile is a decision surface, not a smaller screen",
                body: "Mobile approvals prioritise the amount, beneficiary, approval context and a single decisive action. Dense configuration stays on web; time-sensitive decisions travel.",
              },
            ],
          },
        ],
      },
      {
        id: "solution",
        label: "Solution",
        title: "The shipped experience",
        blocks: [
          {
            type: "text",
            paragraphs: [
              "The final platform brings payment initiation, bulk transfers, approvals, liquidity and reporting into one role-aware interface. The design system let the team move between products without relearning the interface, while preserving the specific controls each workflow demands.",
            ],
          },
          {
            type: "gallery",
            images: [
              {
                src: "/case-images/workflow-config-BD_sxkRc.webp",
                alt: "Bulk transfer workflow configuration with multi-level approvals",
                caption: "Multi-level approval configuration for bulk transfers",
                span: "full",
              },
              {
                src: "/case-images/mobile-home-Duhk_bme.webp",
                alt: "Corporate banking mobile home screen",
                caption: "Mobile home — balances, quick actions and approvals",
                span: "tall",
              },
              {
                src: "/case-images/mobile-approvals-DiYe7cy-.webp",
                alt: "Mobile approval queue",
                caption: "Mobile approvals designed for quick, informed decisions",
                span: "tall",
              },
              {
                src: "/case-images/entity-management-Dmj2UOKp.webp",
                alt: "Multi-entity management and consolidation hierarchy",
                caption: "Entity management across the corporate group",
              },
              {
                src: "/case-images/integrations-CP60qi7m.webp",
                alt: "API integration management screen",
                caption: "Integration management for data sources",
              },
            ],
            columns: 2,
          },
        ],
      },
      {
        id: "system",
        label: "Design system",
        title: "Designing the system, not just the screen",
        blocks: [
          {
            type: "text",
            paragraphs: [
              "Corporate banking, ITSM, reporting and HR shared one design language. I architected an 80+ component cross-platform system used across all four products, which cut new-screen design time by roughly 40% and reduced engineering QA revision cycles by about two rounds per sprint.",
              "The system covered data tables, filters, status states, form patterns, mobile navigation and role-based empty states — the unglamorous primitives that enterprise products live or die by.",
            ],
          },
        ],
      },
      {
        id: "outcomes",
        label: "Outcomes",
        title: "What changed",
        blocks: [
          {
            type: "text",
            paragraphs: [
              "The platform was adopted across three client banks. I supported client-facing product demos and stakeholder presentations, and the shared system became the foundation for the other three products in the suite.",
            ],
          },
          {
            type: "stats",
            items: [
              { value: "3", label: "Client banks adopted the platform" },
              { value: "2", label: "Design cycles saved per sprint through shared components" },
              { value: "4", label: "Enterprise products using the same system" },
            ],
          },
          {
            type: "quote",
            text: "The interface earns trust by showing its work: what happened, who approved it, and what comes next.",
            source: "Design principle carried into the build",
          },
        ],
      },
      {
        id: "learnings",
        label: "Learnings",
        title: "What I'd carry forward",
        blocks: [
          {
            type: "text",
            paragraphs: [
              "In enterprise finance, clarity is the feature. The most valuable design work was often removing a screen, collapsing a decision or making a state visible — not adding a new surface.",
              "I also learned how much product management belongs inside design. Writing requirements, sitting in UAT and understanding the integration constraints made the final interface better than a handoff ever could.",
            ],
          },
        ],
      },
    ],
  },
  {
    slug: "itsm-platform",
    title: "ManovarConnect — ITSM Platform",
    shortTitle: "ITSM Platform",
    subtitle: "AI-native IT service management for enterprise teams",
    company: "Bazara Tech",
    year: "2024 — 2025",
    industry: "Enterprise SaaS",
    role: "Module Lead Product Designer",
    type: "Web (enterprise SaaS) + native mobile",
    status: "Shipped",
    featured: true,
    index: 2,
    summary:
      "A ServiceNow-style ITSM platform covering incident, problem and change management, service catalogue, knowledge, assets and SLA monitoring across web and mobile.",
    problem:
      "IT teams were managing critical service operations across disconnected tools, with unclear ownership, slow approvals and no shared view of the ticket lifecycle.",
    cover: "/case-images/incident-logs-CZQ3dDYW.webp",
    coverAlt: "ManovarConnect incident management dashboard",
    coverRatio: "wide",
    tags: ["Enterprise SaaS", "ITSM", "Web & Mobile"],
    skills: ["Enterprise UX", "Workflow design", "Design systems", "Mobile UX"],
    team: commonRoles.team,
    timeline: "8—12 months",
    platforms: "Web application + native mobile",
    outcomeNote:
      "This was a large, multi-squad platform build. The outcomes below are the ones I can verify from the engagement; client operational data remains confidential.",
    sections: [
      {
        id: "overview",
        label: "Overview",
        title: "Service management, rebuilt around the work",
        blocks: [
          {
            type: "text",
            paragraphs: [
              "ManovarConnect is an AI-powered IT service management platform designed to compete with ServiceNow. I led design for the core service management modules, establishing patterns that scaled across the wider platform while solving real workflows for IT teams on web and mobile.",
              "My squad owned incident, problem, change, service catalogue, knowledge and asset workflows. Other squads handled admin, CMDB and infrastructure. The design constraint was integration: every module had to work alone for its users, and feel like one product to platform administrators.",
            ],
          },
          {
            type: "stats",
            items: [
              { value: "6+", label: "Core service modules designed end-to-end" },
              { value: "4", label: "Redundant handoff screens removed from the ticket flow" },
              { value: "80+", label: "Shared system components across the product suite" },
            ],
          },
        ],
      },
      {
        id: "context",
        label: "Context",
        title: "A platform built from zero",
        blocks: [
          {
            type: "text",
            paragraphs: [
              "Banks and enterprise IT teams were running service operations across fragmented tools and manual processes. Tickets moved through email, spreadsheets and legacy systems. The result was predictable: lost context, slow approvals, unreliable reporting and no audit trail.",
              "The product was a 0→1 build inside a multi-squad programme. That meant designing patterns before the platform had settled, then defending consistency as other squads adopted them.",
            ],
          },
        ],
      },
      {
        id: "problem",
        label: "Problem",
        title: "The cost of context switching",
        blocks: [
          {
            type: "text",
            paragraphs: [
              "The core problem was not a missing feature. It was the tax of moving between modules to complete one task. Technicians needed asset history inside a ticket, approvers needed change context inside an approval, and managers needed SLA status without opening three reports.",
            ],
            note:
              "Problem statement: How might we design a modular ITSM platform that gives each role a fast, focused workflow without losing the cross-module context that makes enterprise service work safe?",
          },
        ],
      },
      {
        id: "role",
        label: "Role",
        title: "What I owned",
        blocks: [
          {
            type: "text",
            paragraphs: [
              "I led design for more than half of the core modules and set the interaction patterns the rest of the platform reused. I worked with product managers and six-plus engineers, mapped workflows with IT stakeholders and designed both the web control centre and the field-ready mobile experience.",
            ],
            bullets: [
              "Incident, problem and change management",
              "Service catalogue and self-service requests",
              "Knowledge base and article experience",
              "Asset and CMDB detail views",
              "SLA dashboards and reporting",
              "Mobile incident capture, approvals and asset requests",
            ],
          },
        ],
      },
      {
        id: "research",
        label: "Research",
        title: "Shadowing the work, not the demo",
        blocks: [
          {
            type: "text",
            paragraphs: [
              "I observed IT teams in their actual work environments, interviewed service desk leads and IT managers, and audited ServiceNow and FreshService. The most useful findings came from watching where people left the system: to check an asset, to ask a colleague, to find an approval in email.",
              "That pushed the design toward contextual rails, inline history and task-first dashboards instead of deeper navigation trees.",
            ],
          },
          {
            type: "gallery",
            images: [
              {
                src: "/case-images/service-catalogue-DrIsns3g.webp",
                alt: "IT self-service catalogue",
                caption: "Service catalogue — quick actions and announcements",
                span: "full",
              },
              {
                src: "/case-images/knowledge-center-CvQ52nj3.webp",
                alt: "Knowledge centre with articles and AI summaries",
                caption: "Knowledge centre with search and recommended articles",
              },
              {
                src: "/case-images/asset-detail-DE82M7Q6.webp",
                alt: "CMDB asset detail with dependencies",
                caption: "Asset detail with dependency context",
              },
            ],
            columns: 2,
          },
        ],
      },
      {
        id: "decisions",
        label: "Decisions",
        title: "Patterns that scaled across modules",
        blocks: [
          {
            type: "decisions",
            items: [
              {
                title: "Task-first dashboards",
                body: "The home screen surfaces what needs attention — assigned incidents, pending approvals, SLA risk — instead of a feature menu. Navigation exists, but it is not the first answer.",
              },
              {
                title: "Progressive disclosure for complexity",
                body: "Enterprise forms can carry 40 fields. The default view shows the 8–12 that matter, with advanced controls in collapsible panels. One primary action per screen; depth on demand.",
              },
              {
                title: "Context travels with the ticket",
                body: "Asset history, related changes and requester context live inside the ticket view. This removed the need to jump between modules and reduced the handoff screens in the ticket lifecycle by four.",
              },
              {
                title: "Explainable AI, always overridable",
                body: "AI suggestions for categorisation and routing show a confidence level and require explicit acceptance. Trust was the adoption strategy, not automation for its own sake.",
              },
            ],
          },
        ],
      },
      {
        id: "flows",
        label: "Flows",
        title: "One system, two contexts",
        blocks: [
          {
            type: "text",
            paragraphs: [
              "Web is the control centre: complex configuration, bulk operations, relationship mapping and reporting. Mobile is field execution: fast capture, one-handed use, offline resilience and approvals in the moment.",
              "The same ticket-status component powers both. A field technician can capture an incident with voice or a scan, queue it offline and sync when connected; the service desk sees the same record with the same state model.",
            ],
          },
          {
            type: "gallery",
            images: [
              {
                src: "/case-images/problem-management-DVh6Pmgc.webp",
                alt: "Problem management templates and analytics",
                caption: "Problem management — templates, logs and root-cause analysis",
                span: "full",
              },
              {
                src: "/case-images/workflow-manager-BZBDj88r.webp",
                alt: "Visual workflow builder for IT approvals",
                caption: "Workflow manager for asset allocation and approvals",
                span: "full",
              },
              {
                src: "/case-images/mobile-dashboard-Io-zg1VT.webp",
                alt: "Mobile ITSM dashboard with tickets",
                caption: "Mobile workspace — ticket overview and quick actions",
                span: "tall",
              },
              {
                src: "/case-images/mobile-asset-request-CFMIJ1Uv.webp",
                alt: "Mobile asset request catalogue",
                caption: "Mobile asset requests for field teams",
                span: "tall",
              },
              {
                src: "/case-images/license-analytics-DFWuKsP9.webp",
                alt: "Software license analytics dashboard",
                caption: "License analytics — cost and compliance visibility",
              },
              {
                src: "/case-images/forms-manager-Byk0_uH2.webp",
                alt: "Custom form builder for service requests",
                caption: "Forms manager for request templates",
              },
            ],
            columns: 2,
          },
        ],
      },
      {
        id: "system",
        label: "Design system",
        title: "Components that became platform standards",
        blocks: [
          {
            type: "text",
            paragraphs: [
              "The ticket-status flow component my squad created was adopted by other modules as the platform standard. The cross-module navigation rail gave users a way to trace relationships without leaving their task. These were small system decisions with large organisational effects.",
              "Working inside the 80+ component design system meant these patterns could be shared across web and mobile rather than redrawn per module.",
            ],
          },
        ],
      },
      {
        id: "outcomes",
        label: "Outcomes",
        title: "What changed",
        blocks: [
          {
            type: "text",
            paragraphs: [
              "The ticket-status workflow was restructured to remove four redundant handoff screens. The role-based audit and permission tooling passed internal compliance review without revision. Components created by the squad were adopted across the wider platform.",
            ],
          },
          {
            type: "stats",
            items: [
              { value: "4", label: "Redundant handoff screens removed" },
              { value: "0", label: "Revisions needed for compliance review" },
              { value: "15+", label: "Platform modules the patterns reached" },
            ],
          },
        ],
      },
      {
        id: "learnings",
        label: "Learnings",
        title: "What I'd carry forward",
        blocks: [
          {
            type: "text",
            paragraphs: [
              "Designing workflows is as important as designing UI. In a platform this large, the reusable decision is often a state model, not a component.",
              "Clarity beats creativity in enterprise UX. The best screen is the one that lets someone finish the task and get back to the work that actually needs them.",
            ],
          },
        ],
      },
    ],
  },
  {
    slug: "gazelle-digital-loan",
    title: "Gazelle — Digital Loan Product",
    shortTitle: "Gazelle — Digital Lending",
    subtitle: "End-to-end digital lending for Sterling Bank customers and loan officers",
    company: "Sterling Bank",
    year: "2024",
    industry: "Fintech · Lending",
    role: "Product Designer",
    type: "Responsive web + mobile",
    status: "Shipped",
    featured: true,
    index: 3,
    summary:
      "A self-serve loan application that moved eligibility, credit scoring, document upload and offer acceptance out of the branch and onto web and mobile.",
    problem:
      "Loan applications were branch-dependent and opaque. Customers had to visit a branch, submit physical documents and wait without visibility. Loan officers worked across fragmented systems.",
    cover: "/case-images/business-evaluation-CujaXX81.webp",
    coverAlt: "Gazelle business evaluation screen",
    coverRatio: "wide",
    tags: ["Fintech", "Lending", "Mobile"],
    skills: ["Product design", "Loan flows", "Compliance", "Admin dashboards"],
    team: "Design team, product managers, engineers, QA, compliance and Sterling Bank stakeholders",
    timeline: "2024",
    platforms: "Responsive web (customer + admin) + mobile",
    outcomeNote:
      "Gazelle went through compliance and UAT sign-off without a single design revision. Customer and portfolio data remain confidential.",
    sections: [
      {
        id: "overview",
        label: "Overview",
        title: "From branch paperwork to a self-serve application",
        blocks: [
          {
            type: "text",
            paragraphs: [
              "Gazelle is Sterling Bank's digital loan product. I contributed to the end-to-end customer application and the loan officer experience: eligibility screening, credit scoring, document upload, collateral and ESG assessment, offer acceptance and repayment visibility.",
              "The design challenge was translation. Underwriting logic is complex by necessity; the customer experience cannot be. The interface had to explain enough to earn trust without pretending the decision is simpler than it is.",
            ],
          },
          {
            type: "stats",
            items: [
              { value: "0", label: "Design revisions required for compliance and UAT sign-off" },
              { value: "2", label: "Connected experiences: customer application + loan officer admin" },
              { value: "1", label: "Loan lifecycle, from eligibility to repayment" },
            ],
          },
        ],
      },
      {
        id: "context",
        label: "Context",
        title: "Why the branch was the bottleneck",
        blocks: [
          {
            type: "text",
            paragraphs: [
              "A customer's loan journey began with a visit and ended with uncertainty. Forms were completed in person, documents were collected physically, and status updates depended on a phone call. For the bank, the same work was spread across disconnected review tools.",
              "The product needed to preserve underwriting rigour while giving customers a clear, mobile-first path through it. Every screen had to answer three questions: where am I, what do you need from me, and what happens next?",
            ],
          },
        ],
      },
      {
        id: "problem",
        label: "Problem",
        title: "Complexity on both sides of the application",
        blocks: [
          {
            type: "text",
            paragraphs: [
              "Customers needed a process they could understand and complete without help. Loan officers needed enough structured information to assess risk and make a decision without chasing missing documents.",
            ],
            note:
              "Problem statement: How might we turn a branch-dependent lending process into a self-serve experience that customers trust and loan officers can operate confidently?",
          },
        ],
      },
      {
        id: "role",
        label: "Role",
        title: "What I owned",
        blocks: [
          {
            type: "text",
            paragraphs: [
              "I was part of the design team, working closely with developers, product and bank stakeholders. I contributed to the customer application flow, the eligibility and credit-scoring screens, the document and collateral steps, and the loan dashboard. I also supported UAT and compliance sign-off.",
            ],
            bullets: [
              "Eligibility screening and credit information",
              "Loan purpose, amount, duration and repayment frequency",
              "Document upload and verification states",
              "Collateral evaluation and ESG risk questionnaire",
              "Offer letter, acceptance and renegotiation",
              "Customer loan dashboard and admin review experience",
            ],
          },
        ],
      },
      {
        id: "research",
        label: "Research",
        title: "Listening to applicants and loan officers",
        blocks: [
          {
            type: "text",
            paragraphs: [
              "The team interviewed existing loan applicants, tested the legacy forms and benchmarked digital lenders including Carbon and Renmoney. The pattern was consistent: people abandoned when the process asked for information without explaining why, or when the next step disappeared.",
              "We designed around explanation and momentum. Each step states what is needed, why it matters and what happens after submission. Long forms were broken into guided sections with progress and save states.",
            ],
          },
          {
            type: "gallery",
            images: [
              {
                src: "/case-images/purpose-questions-BjQqxCT6.webp",
                alt: "Guided loan purpose questionnaire",
                caption: "Guided purpose questions — amount, duration and repayment frequency",
                span: "tall",
              },
              {
                src: "/case-images/document-management-D2Qjyrng.webp",
                alt: "Loan document upload and validation",
                caption: "Document upload with clear validation states",
                span: "full",
              },
            ],
            columns: 2,
          },
        ],
      },
      {
        id: "decisions",
        label: "Decisions",
        title: "Making an underwriting journey feel human",
        blocks: [
          {
            type: "decisions",
            items: [
              {
                title: "Plain language over policy language",
                body: "Eligibility and credit screens translate underwriting criteria into direct, actionable language. When the answer is no, the interface explains what would change it rather than hiding behind a status.",
              },
              {
                title: "One decision per step",
                body: "The application is structured as a sequence of small decisions, not one enormous form. Progress is visible, and the customer can leave and return without losing their place.",
              },
              {
                title: "Verification is a state, not an error",
                body: "Document uploads show pending, verified and rejected states with a clear next action. This reduced the ambiguity that usually turns a validation issue into a support call.",
              },
              {
                title: "Give loan officers the whole case",
                body: "The admin experience brings the customer profile, credit history, collateral, ESG assessment and facility request into one review surface, so a decision does not require switching tools.",
              },
            ],
          },
        ],
      },
      {
        id: "solution",
        label: "Solution",
        title: "The shipped lending experience",
        blocks: [
          {
            type: "text",
            paragraphs: [
              "The final product supports the full loan lifecycle: a customer applies and uploads documents, the system records eligibility and credit information, the loan officer reviews collateral and risk, and the customer receives and accepts an offer. The dashboard keeps repayment visible after disbursement.",
            ],
          },
          {
            type: "gallery",
            images: [
              {
                src: "/case-images/credit-history-Ct5qHTwe.webp",
                alt: "Customer credit history and loan accounts",
                caption: "Credit history — loan accounts, balances and repayment status",
                span: "full",
              },
              {
                src: "/case-images/collateral-evaluation-SzCC7cOO.webp",
                alt: "Collateral evaluation workflow",
                caption: "Collateral assessment with location and valuation details",
                span: "tall",
              },
              {
                src: "/case-images/admin-collaterals-dwBXIrNO.webp",
                alt: "Admin collateral dashboard",
                caption: "Admin collateral dashboard with validation and approval states",
                span: "full",
              },
              {
                src: "/case-images/esg-reports-KWdl0-xE.webp",
                alt: "ESG risk assessment questionnaire",
                caption: "ESG assessment integrated into the loan evaluation",
              },
              {
                src: "/case-images/offer-letter-Bl2YVqWN.webp",
                alt: "Digital loan offer letter",
                caption: "Digital offer letter with facility details and acceptance",
              },
            ],
            columns: 2,
          },
        ],
      },
      {
        id: "outcomes",
        label: "Outcomes",
        title: "What changed",
        blocks: [
          {
            type: "text",
            paragraphs: [
              "Gazelle supported compliance and UAT sign-off without a single design revision. The customer experience moved the first stages of a loan application out of the branch, and the admin experience gave loan officers a single review surface for risk, collateral and facilities.",
            ],
          },
          {
            type: "stats",
            items: [
              { value: "0", label: "Design revisions during compliance and UAT sign-off" },
              { value: "End-to-end", label: "Application, review, offer and repayment journey" },
              { value: "Web + mobile", label: "One product across customer and officer contexts" },
            ],
          },
        ],
      },
      {
        id: "learnings",
        label: "Learnings",
        title: "What I'd carry forward",
        blocks: [
          {
            type: "text",
            paragraphs: [
              "In regulated products, trust is built in the details: what you call a step, how you explain a rejection, what happens when an upload fails. Design is the interface between policy and a person trying to get something done.",
              "Working closely with UAT and compliance made the design stronger. The earlier those constraints enter the room, the fewer revisions you need later.",
            ],
          },
        ],
      },
    ],
  },
  {
    slug: "seabass-core-banking",
    title: "Seabass — Sterling Bank Core Application",
    shortTitle: "Seabass — Core Banking",
    subtitle: "A modern core banking platform powering branch operations",
    company: "Sterling Bank / Bazara Tech",
    year: "2024 — 2025",
    industry: "Core Banking · Enterprise",
    role: "Design & delivery contributor · Product Manager & Technical Analyst",
    type: "Enterprise web application",
    status: "Shipped",
    featured: false,
    index: 4,
    summary:
      "A modular core banking platform covering configuration, user and role management, product factory, customer management, loans, branches and transactions.",
    problem:
      "Branch operations ran on fragmented legacy systems that were slow to maintain, hard to audit and not designed around the people using them.",
    cover: "/case-images/home-modules-B0fq-n47.webp",
    coverAlt: "Seabass core banking module home screen",
    coverRatio: "wide",
    tags: ["Core Banking", "Enterprise", "Fintech"],
    skills: ["Enterprise UX", "RBAC", "UAT", "Workflow design"],
    team: "Product managers, engineers, QA, banking stakeholders and KPMG consultants",
    timeline: "12+ months",
    platforms: "Web application",
    outcomeNote:
      "The platform's production transaction volume and pre-launch validation figures are verified in my CV. Other operational data is client-confidential.",
    sections: [
      {
        id: "overview",
        label: "Overview",
        title: "The system behind the branch",
        blocks: [
          {
            type: "text",
            paragraphs: [
              "Seabass is Sterling Bank's core banking web application. I contributed to the design of core modules — user and role management, product factory, customer management, loans, branch management, configuration and transaction processing — and later supported the client engagement as a product manager and technical analyst.",
              "Core banking is where a bank's rules become software: who can do what, which products exist, how a customer is created and how money moves. The design work is less about screens and more about making a rule system understandable.",
            ],
          },
          {
            type: "stats",
            items: [
              { value: "200+", label: "Internal operators supported by RBAC dashboards" },
              { value: "17", label: "Usability and functional issues resolved pre-launch" },
              { value: "0", label: "Post-launch rollbacks required after go-live" },
            ],
          },
        ],
      },
      {
        id: "context",
        label: "Context",
        title: "Replacing a legacy operating model",
        blocks: [
          {
            type: "text",
            paragraphs: [
              "Banks relied on fragmented legacy systems that were slow, difficult to maintain and not customer-centric. Each operation had its own screen, its own permission model and its own way of representing the same customer.",
              "The programme brought multiple banking operations into one modular platform with role-based access. It required alignment across product, engineering, bank stakeholders and KPMG consultants — and a design language that could survive a long, complex delivery.",
            ],
          },
        ],
      },
      {
        id: "problem",
        label: "Problem",
        title: "Complex permissions, high-consequence actions",
        blocks: [
          {
            type: "text",
            paragraphs: [
              "The platform had to be powerful enough for bank operations and clear enough that staff could use it without lengthy training. Every module carried its own permission rules, approval limits and audit requirements.",
            ],
            note:
              "Problem statement: How might we make a large, regulated core banking system feel navigable and trustworthy for operators with different roles and limits?",
          },
        ],
      },
      {
        id: "role",
        label: "Role",
        title: "What I owned",
        blocks: [
          {
            type: "text",
            paragraphs: [
              "I contributed across design and delivery. On the design side, I worked on module navigation, user and role management, product factory, branch management, configuration and transaction limits. On the client engagement, I validated RBAC dashboards, supported UAT and integration checks, and helped resolve issues before launch.",
            ],
            bullets: [
              "Module-based home and navigation",
              "User, role and permission management",
              "Product factory and customer accounts",
              "Branch creation, review and approval",
              "Security configuration and transaction limits",
              "RBAC validation, UAT and integration checks",
            ],
          },
        ],
      },
      {
        id: "discovery",
        label: "Design decisions",
        title: "Making a rule system legible",
        blocks: [
          {
            type: "decisions",
            items: [
              {
                title: "Modules with a point of view",
                body: "The home screen presents modules as clear operational areas, each with a short description and role-based visibility. Staff see the bank's structure, not an undifferentiated list of features.",
              },
              {
                title: "Permissions made visible",
                body: "Role management combines role creation, user assignment and transaction limits in one view. The goal was to let administrators answer 'who can do this, and up to what amount?' without cross-referencing a policy document.",
              },
              {
                title: "Bulk operations with a review step",
                body: "Branch creation uses a bulk workflow with review, activity log and approval. High-volume operations still need a human checkpoint before commit.",
              },
              {
                title: "Security as a configuration surface",
                body: "Force-password policies and transaction limits support exceptions by user, branch and department, with scheduling and pending-submission states.",
              },
            ],
          },
        ],
      },
      {
        id: "solution",
        label: "Solution",
        title: "The shipped platform",
        blocks: [
          {
            type: "text",
            paragraphs: [
              "The final platform unifies configuration, customer, product, branch and transaction workflows under a role-aware interface. It was one of the first modern core banking platforms at a Nigerian commercial bank, and it went live without a rollback.",
            ],
          },
          {
            type: "gallery",
            images: [
              {
                src: "/case-images/product-factory-DGIG-aLH.webp",
                alt: "Core banking product factory",
                caption: "Product factory — customer account management",
                span: "full",
              },
              {
                src: "/case-images/role-management-ZKRwgeNc.webp",
                alt: "User and role management",
                caption: "User and role management with permission controls",
                span: "full",
              },
              {
                src: "/case-images/branch-management-BPc33bou.webp",
                alt: "Branch management and bulk creation",
                caption: "Branch creation with review and approval",
              },
              {
                src: "/case-images/transaction-limits-BnfiIeWp.webp",
                alt: "Transaction limits configuration",
                caption: "Transaction limits by role and operation",
              },
              {
                src: "/case-images/overview-B5lvfelw.webp",
                alt: "Core banking system overview",
                caption: "System overview and quick access",
              },
              {
                src: "/case-images/force-password-99dqVWgd.webp",
                alt: "Force password change configuration",
                caption: "Security configuration with exceptions",
              },
            ],
            columns: 2,
          },
        ],
      },
      {
        id: "engineering",
        label: "Engineering",
        title: "Validation is part of the design",
        blocks: [
          {
            type: "text",
            paragraphs: [
              "Working as a technical analyst changed how I designed. I sat in integration validation, checked role-based access against real operator scenarios, and traced usability issues through to the underlying workflow. Seventeen issues were identified and resolved before launch, eliminating the need for a post-launch rollback.",
              "The experience reinforced that in financial systems, the interface is only as trustworthy as the rules underneath it. Design has to understand the integration, not just the screen.",
            ],
          },
        ],
      },
      {
        id: "outcomes",
        label: "Outcomes",
        title: "What changed",
        blocks: [
          {
            type: "text",
            paragraphs: [
              "The platform launched with RBAC dashboards validated for 200+ internal operators, passed compliance and audit approval, and went live without a rollback.",
            ],
          },
          {
            type: "stats",
            items: [
              { value: "200+", label: "Operators supported by validated RBAC dashboards" },
              { value: "17", label: "Pre-launch issues identified and resolved" },
              { value: "0", label: "Post-launch rollbacks required" },
            ],
          },
        ],
      },
      {
        id: "learnings",
        label: "Learnings",
        title: "What I'd carry forward",
        blocks: [
          {
            type: "text",
            paragraphs: [
              "Large systems are designed twice: once as an interface, and once as a set of rules. The best work happens when the same person can see both.",
              "UAT is a design tool. Watching a real operator use a permission screen tells you more than a prototype review ever will.",
            ],
          },
        ],
      },
    ],
  },
  {
    slug: "talent-management",
    title: "Manovar Talent — Talent Management",
    shortTitle: "Manovar Talent",
    subtitle: "End-to-end HR technology for the employee lifecycle",
    company: "Bazara Tech",
    year: "2024 — 2025",
    industry: "HR Tech · Enterprise SaaS",
    role: "Product Designer",
    type: "Web application",
    status: "Shipped",
    featured: false,
    index: 5,
    summary:
      "A talent management platform covering onboarding, recruitment pipelines, performance tracking and employee development, deployed to two banking clients.",
    problem:
      "HR teams were managing recruitment, onboarding and performance across disconnected tools and spreadsheets, making it hard to see the employee lifecycle as one system.",
    cover: "/case-images/role-selector-CcXhUp1i.webp",
    coverAlt: "Manovar Talent role selection screen",
    coverRatio: "wide",
    tags: ["HR Tech", "Enterprise", "SaaS"],
    skills: ["Product design", "Design systems", "HR workflows", "Dashboards"],
    team: "Product manager, engineers, HR stakeholders and QA",
    timeline: "5—7 months",
    platforms: "Web application",
    live: "https://manovar-talent-hr-ui.vercel.app/",
    outcomeNote:
      "Deployment details are verified in my CV. Employee and client data remain confidential.",
    sections: [
      {
        id: "overview",
        label: "Overview",
        title: "One platform for the employee lifecycle",
        blocks: [
          {
            type: "text",
            paragraphs: [
              "Manovar Talent is an enterprise HR platform covering recruitment pipelines, onboarding, performance tracking and employee development. I designed the core experiences across admin and employee roles, and contributed design references and AI-generated application code as part of the build.",
              "HR software is a coordination product. Its job is to make handoffs visible: candidate to hire, hire to onboarding, onboarding to performance, performance to development.",
            ],
          },
          {
            type: "stats",
            items: [
              { value: "2", label: "Banking clients deployed on the platform" },
              { value: "End-to-end", label: "Recruitment, onboarding, performance and development" },
              { value: "1", label: "Shared design system across the enterprise suite" },
            ],
          },
        ],
      },
      {
        id: "context",
        label: "Context",
        title: "The spreadsheet ceiling",
        blocks: [
          {
            type: "text",
            paragraphs: [
              "HR teams were using multiple disconnected tools for recruiting, performance management and employee development. Data moved by export, email and memory. Managers could not see a consistent view of their teams, and HR could not track a process end to end.",
              "The platform needed to replace the spreadsheet without making the work feel like data entry. The design focused on pipelines, dashboards and clear next actions.",
            ],
          },
        ],
      },
      {
        id: "problem",
        label: "Problem",
        title: "Coordination without a shared source of truth",
        blocks: [
          {
            type: "text",
            paragraphs: [
              "Recruiters needed pipeline visibility. New hires needed a clear onboarding path. Managers needed performance context. HR needed oversight without chasing updates.",
            ],
            note:
              "Problem statement: How might we give HR teams and managers one reliable view of the employee lifecycle, without adding more administrative work?",
          },
        ],
      },
      {
        id: "role",
        label: "Role",
        title: "What I owned",
        blocks: [
          {
            type: "text",
            paragraphs: [
              "I designed the recruitment, onboarding and performance experiences, created reusable UI patterns, and worked with HR stakeholders to align the workflows. I also contributed application code generated with Claude, aligning new interfaces with the existing product patterns.",
            ],
            bullets: [
              "Recruitment pipeline with drag-and-drop candidate management",
              "Onboarding checklists and document workflows",
              "Performance dashboards and evaluation cycles",
              "Role-based dashboards for HR, managers and employees",
              "Competency blueprints and assessment cycles",
            ],
          },
        ],
      },
      {
        id: "decisions",
        label: "Decisions",
        title: "Designing for three audiences at once",
        blocks: [
          {
            type: "decisions",
            items: [
              {
                title: "Pipelines, not lists",
                body: "Candidates move through a visual pipeline with colour-coded stages and quick actions for interviews, offers and rejections. The state of the process is visible at a glance.",
              },
              {
                title: "Onboarding as a sequence",
                body: "New hires get a step-by-step checklist with documents, approvals and notifications. HR can see where someone is stuck without asking.",
              },
              {
                title: "Dashboards that answer a question",
                body: "Each dashboard is built around a role's actual question: who is in the pipeline, who is due for review, which team needs attention. Metrics are paired with the action they imply.",
              },
              {
                title: "One visual language across modules",
                body: "Recruitment, performance and onboarding use the same tables, cards and status patterns so users can move between them without relearning the interface.",
              },
            ],
          },
        ],
      },
      {
        id: "solution",
        label: "Solution",
        title: "The shipped platform",
        blocks: [
          {
            type: "text",
            paragraphs: [
              "The final platform unifies recruitment, onboarding, performance and development in a single role-aware product. It was deployed to two banking clients, and the live interface remains available for review.",
            ],
          },
          {
            type: "gallery",
            images: [
              {
                src: "/case-images/dashboard-DUCwKyVE.webp",
                alt: "Talent management dashboard",
                caption: "Talent dashboard — active programmes and key metrics",
                span: "full",
              },
              {
                src: "/case-images/evaluation-cycles-CBHjfM7y.webp",
                alt: "Evaluation cycles and cohorts",
                caption: "Assessment cycles with cohorts and competency tracking",
              },
              {
                src: "/case-images/blueprints-D2DcOJIq.webp",
                alt: "Competency blueprint library",
                caption: "Competency blueprints by industry and role",
              },
              {
                src: "/case-images/data-pipeline-CVR2rcX-.webp",
                alt: "Evidence provisioning data pipeline",
                caption: "Evidence provisioning and participant document tracking",
              },
              {
                src: "/case-images/settings-BGneQV6i.webp",
                alt: "Settings and support screen",
                caption: "Notification and display settings",
              },
              {
                src: "/shots/manovar-talent.webp",
                alt: "ManovarHR live sign-in screen",
                caption: "The live ManovarHR interface",
              },
            ],
            columns: 2,
          },
        ],
      },
      {
        id: "outcomes",
        label: "Outcomes",
        title: "What changed",
        blocks: [
          {
            type: "text",
            paragraphs: [
              "The platform shipped to two banking clients. It gave HR teams a shared system for hiring, onboarding and performance instead of a patchwork of tools.",
            ],
          },
          {
            type: "stats",
            items: [
              { value: "2", label: "Banking clients deployed" },
              { value: "3", label: "Core HR journeys unified" },
              { value: "Live", label: "Product available for review" },
            ],
          },
        ],
      },
      {
        id: "learnings",
        label: "Learnings",
        title: "What I'd carry forward",
        blocks: [
          {
            type: "text",
            paragraphs: [
              "HR products are about trust and momentum. People need to know what is expected of them and what happens next. The interface has to hold that continuity across roles.",
              "Working in the same system as the engineering team — including contributing AI-generated application code — made the design more realistic and the handoff shorter.",
            ],
          },
        ],
      },
    ],
  },
  {
    slug: "manovar-reporting",
    title: "Manovar Reporting",
    shortTitle: "Manovar Reporting",
    subtitle: "Empowering banks to build reports without engineering dependency",
    company: "Bazara Tech",
    year: "2024",
    industry: "Fintech · SaaS",
    role: "Lead Product Designer",
    type: "Web application (SaaS)",
    status: "Shipped",
    featured: false,
    index: 6,
    summary:
      "A visual reporting platform for financial institutions: drag-and-drop report building, reusable templates, data integrations and one-click exports.",
    problem:
      "Bank teams relied on engineering to produce operational and regulatory reports, slowing decisions and creating compliance risk.",
    cover: "/case-images/reports-management-GBmU8iAd.webp",
    coverAlt: "Manovar Reporting management dashboard",
    coverRatio: "wide",
    tags: ["Banking", "Fintech", "SaaS"],
    skills: ["Product design", "Data visualisation", "Design systems", "Enterprise UX"],
    team: "Product manager, four engineers, QA analyst and banking stakeholders",
    timeline: "6—8 months",
    platforms: "Web application",
    outcomeNote:
      "The time saving below is verified in my CV. Customer report data remains confidential.",
    sections: [
      {
        id: "overview",
        label: "Overview",
        title: "Reports without the engineering queue",
        blocks: [
          {
            type: "text",
            paragraphs: [
              "Manovar Reporting is a web-based reporting platform for financial institutions. It lets bank teams create, customise and generate operational and regulatory reports with a visual builder instead of a development request.",
              "The product replaces rigid legacy reporting with something closer to a canvas: drag in charts, tables and fields, preview the result, save it as a template and export it.",
            ],
          },
          {
            type: "stats",
            items: [
              { value: "3+ hrs", label: "Weekly manual finance work replaced by one-click reporting" },
              { value: "80+", label: "Design system components shared across products" },
              { value: "PDF · XLSX · CSV", label: "Export formats supported by the builder" },
            ],
          },
        ],
      },
      {
        id: "context",
        label: "Context",
        title: "The reporting bottleneck",
        blocks: [
          {
            type: "text",
            paragraphs: [
              "Bank teams needed reports for operations, finance and compliance. Each request went through engineering, even when the underlying data already existed. The queue delayed decisions and made routine compliance work feel fragile.",
              "The design goal was independence without loss of control: non-technical users should be able to build a report, while the platform preserves templates, permissions and data integrity.",
            ],
          },
        ],
      },
      {
        id: "problem",
        label: "Problem",
        title: "Powerful data, powerless users",
        blocks: [
          {
            type: "text",
            paragraphs: [
              "Existing tools were either too rigid or too technical. Users could not customise formats without help, data visualisation was poor, and every new report created another dependency on IT.",
            ],
            note:
              "Problem statement: How might we let non-technical banking teams build accurate, reusable reports without waiting on engineering?",
          },
        ],
      },
      {
        id: "role",
        label: "Role",
        title: "What I owned",
        blocks: [
          {
            type: "text",
            paragraphs: [
              "I led end-to-end product design: stakeholder interviews, workflow analysis, the report builder, template system, data integration views and the reporting dashboard. I worked closely with the product manager, four engineers, QA and banking stakeholders.",
            ],
            bullets: [
              "Report builder and canvas interaction",
              "Template creation, duplication and permissions",
              "Data source connection and status views",
              "KPI and metric configuration",
              "Report management, scheduling and export",
              "Design system components for data-heavy interfaces",
            ],
          },
        ],
      },
      {
        id: "decisions",
        label: "Decisions",
        title: "Making a builder feel safe",
        blocks: [
          {
            type: "decisions",
            items: [
              {
                title: "Drag-and-drop, with structure underneath",
                body: "The canvas feels free, but every element snaps to a grid. Users get creative control without producing reports that break when data changes.",
              },
              {
                title: "Templates as the starting point",
                body: "Most reports are variations of a known report. Predefined regulatory templates and one-click duplication remove the blank-page problem.",
              },
              {
                title: "Preview is part of the build",
                body: "A real-time preview panel sits beside the builder so users can see the output while they work, not after they export.",
              },
              {
                title: "Status is visible at the data layer",
                body: "Data source connections show their state and errors inline. When something is stale or disconnected, the report says so before a user presents it.",
              },
            ],
          },
        ],
      },
      {
        id: "solution",
        label: "Solution",
        title: "The shipped experience",
        blocks: [
          {
            type: "text",
            paragraphs: [
              "The final platform combines a visual report builder, template library, data integration dashboard and reporting management surface. Teams can build a report, schedule it, export it and reuse it without opening a ticket.",
            ],
          },
          {
            type: "gallery",
            images: [
              {
                src: "/case-images/report-builder-D13oTKdJ.webp",
                alt: "Drag-and-drop financial report builder",
                caption: "Visual report builder with live preview",
                span: "full",
              },
              {
                src: "/case-images/kpi-builder-BPyDiqCG.webp",
                alt: "KPI and metric builder",
                caption: "KPI builder with formula configuration and thresholds",
              },
              {
                src: "/case-images/close-calendar-Cqbq-hcx.webp",
                alt: "Financial close calendar",
                caption: "Close calendar and reconciliation tracking",
              },
              {
                src: "/case-images/entity-management-Dmj2UOKp.webp",
                alt: "Entity management and consolidation",
                caption: "Entity hierarchy for consolidated reporting",
              },
            ],
            columns: 2,
          },
        ],
      },
      {
        id: "outcomes",
        label: "Outcomes",
        title: "What changed",
        blocks: [
          {
            type: "text",
            paragraphs: [
              "One-click reporting replaced a manual process that consumed more than three hours of finance-team time each week. Non-technical users could build and schedule their own reports, reducing dependence on engineering.",
            ],
          },
          {
            type: "stats",
            items: [
              { value: "3+ hrs", label: "Finance team time saved weekly" },
              { value: "1-click", label: "Report generation and export" },
              { value: "4", label: "Products sharing the same design system" },
            ],
          },
        ],
      },
      {
        id: "learnings",
        label: "Learnings",
        title: "What I'd carry forward",
        blocks: [
          {
            type: "text",
            paragraphs: [
              "Data products live or die on trust. If users cannot see where a number came from or whether a source is current, they will go back to the spreadsheet.",
              "The most useful design decision was not the drag-and-drop canvas. It was making the state of the data visible.",
            ],
          },
        ],
      },
    ],
  },
  {
    slug: "edulight",
    title: "EDULight",
    shortTitle: "EDULight",
    subtitle: "A digital home for an education nonprofit",
    company: "Independent",
    year: "2026",
    industry: "Nonprofit · Education",
    role: "Product Designer & Product Engineer",
    type: "Website · Design + build",
    status: "Live",
    featured: false,
    index: 7,
    summary:
      "Independently designed, built and deployed a responsive website for an education-focused nonprofit working across Nigeria and Africa.",
    problem:
      "EDULight needed a credible digital home that could explain its programmes, show real work and turn attention into involvement.",
    cover: "/shots/edulight.webp",
    coverAlt: "EDULight nonprofit website homepage",
    coverRatio: "wide",
    tags: ["Nonprofit", "Design + Build", "Next.js"],
    skills: ["Art direction", "Web design", "Next.js", "Accessibility"],
    team: "Solo — design, build and deployment",
    timeline: "2026",
    platforms: "Responsive website",
    live: "https://edulight-website.vercel.app/",
    outcomeNote:
      "This is a live, independently delivered project. There are no commercial performance claims attached to it.",
    sections: [
      {
        id: "overview",
        label: "Overview",
        title: "Design and engineering, end to end",
        blocks: [
          {
            type: "text",
            paragraphs: [
              "EDULight advocates for quality education and works to break educational barriers in underserved communities across Nigeria and Africa. I designed and built the organisation's website independently, from art direction and interface design through front-end implementation and deployment.",
              "The site had to do real work: explain the mission, surface programmes such as ILLUMINATE500 and the High Achievers Program, show authentic activity, and give people a clear path to get involved.",
            ],
          },
          {
            type: "stats",
            items: [
              { value: "Design + build", label: "One person, end to end" },
              { value: "Live", label: "Publicly deployed and accessible" },
              { value: "Responsive", label: "Mobile, tablet and desktop" },
            ],
          },
        ],
      },
      {
        id: "context",
        label: "Context",
        title: "A nonprofit needs proof, not a brochure",
        blocks: [
          {
            type: "text",
            paragraphs: [
              "Education nonprofits compete for attention with polished institutions. The website needed to feel credible to partners, donors and volunteers while staying warm and human for the students and communities it represents.",
              "The content strategy led with real activity: school outreach photography, programme detail, impact stories and clear ways to contribute. The visual system uses a deep navy, warm yellow and forest green — hopeful without becoming generic charity branding.",
            ],
          },
        ],
      },
      {
        id: "approach",
        label: "Approach",
        title: "Editorial clarity, engineered for the web",
        blocks: [
          {
            type: "decisions",
            items: [
              {
                title: "Lead with the mission, not the menu",
                body: "The hero states what EDULight does and who it serves, with a direct path to programmes and support. Navigation supports the story rather than competing with it.",
              },
              {
                title: "Real photography as evidence",
                body: "Programme imagery is treated as documentary evidence, not decoration. Captions and context explain what the viewer is seeing.",
              },
              {
                title: "Accessible by default",
                body: "Semantic structure, readable contrast, keyboard navigation and reduced-motion support were part of the build, not a later audit.",
              },
              {
                title: "A build that can be maintained",
                body: "The site uses Next.js, TypeScript and Tailwind CSS, with reusable sections and a content structure that can grow as the organisation does.",
              },
            ],
          },
        ],
      },
      {
        id: "build",
        label: "Build",
        title: "From file to deployed product",
        blocks: [
          {
            type: "text",
            paragraphs: [
              "I implemented the interface in Next.js with responsive layouts, optimised imagery, metadata, Open Graph support and a sitemap. The project was built with AI-assisted development and deployed on Vercel.",
              "This is the part of my practice that has changed most in the last two years: I no longer stop at a prototype. I can take a design through implementation, QA and launch.",
            ],
          },
          {
            type: "gallery",
            images: [
              {
                src: "/shots/edulight.webp",
                alt: "EDULight homepage hero",
                caption: "Homepage — mission, programmes and pathways to involvement",
                span: "full",
              },
              {
                src: "/case-images/edulight-photo.webp",
                alt: "EDULight school outreach photograph",
                caption: "Documentary photography from an EDULight school outreach",
                span: "full",
              },
            ],
            columns: 1,
          },
        ],
      },
      {
        id: "outcomes",
        label: "Outcomes",
        title: "What changed",
        blocks: [
          {
            type: "text",
            paragraphs: [
              "EDULight now has a live, responsive website that represents its work and gives partners, donors and volunteers a clear way in. The project also became a proof point for how I work: one person, one system, from design through deployment.",
            ],
          },
          {
            type: "stats",
            items: [
              { value: "Live", label: "Deployed public website" },
              { value: "Solo", label: "Design, engineering and launch" },
              { value: "0→1", label: "Brand expression to production build" },
            ],
          },
        ],
      },
      {
        id: "learnings",
        label: "Learnings",
        title: "What I'd carry forward",
        blocks: [
          {
            type: "text",
            paragraphs: [
              "Building the thing changes the design. Constraints that look abstract in Figma — responsive type, image weight, motion performance — become concrete decisions in code.",
              "I want to keep working this way: close enough to the build that the design is accountable for the experience, not just the mockup.",
            ],
          },
        ],
      },
    ],
  },
  {
    slug: "dove-beauty-house",
    title: "Dove Beauty House",
    shortTitle: "Dove Beauty House",
    subtitle: "A quietly luxurious digital home for a Milton Keynes salon",
    company: "Independent",
    year: "2026",
    industry: "Beauty · Hospitality",
    role: "Product Designer & Product Engineer",
    type: "Website · Design + build",
    status: "Live",
    featured: false,
    index: 8,
    summary:
      "A live brand website for a premium beauty salon, built around editorial typography, considered imagery and a direct booking path.",
    problem:
      "The salon needed an online presence that felt as considered as the in-person experience and made booking effortless.",
    cover: "/shots/dove.webp",
    coverAlt: "Dove Beauty House website homepage",
    coverRatio: "wide",
    tags: ["Beauty", "Brand", "Design + Build"],
    skills: ["Art direction", "Web design", "Front-end build", "Responsive design"],
    team: "Solo — design and build",
    timeline: "2026",
    platforms: "Responsive website",
    live: "https://dove-beauty-house.vercel.app/",
    outcomeNote:
      "This is a live client-style website. No commercial performance metrics are claimed.",
    sections: [
      {
        id: "overview",
        label: "Overview",
        title: "Beauty, made personal",
        blocks: [
          {
            type: "text",
            paragraphs: [
              "Dove Beauty House is a beauty salon in Milton Keynes. I designed and built a website that translates the salon's premium, personal service into an editorial digital experience.",
              "The design uses a warm ivory and deep brown palette, a high-contrast serif for the display type and restrained motion. The tone is calm and confident — closer to a fashion house than a generic booking template.",
            ],
          },
        ],
      },
      {
        id: "approach",
        label: "Approach",
        title: "Editorial restraint, commercial clarity",
        blocks: [
          {
            type: "decisions",
            items: [
              {
                title: "Typography carries the brand",
                body: "The serif display face and generous spacing do most of the emotional work. There are no decorative gradients or stock SaaS patterns competing for attention.",
              },
              {
                title: "Booking is never far away",
                body: "The primary action is visible in the navigation and repeated at natural decision points. The experience stays editorial without hiding the commercial path.",
              },
              {
                title: "Image-led, but fast",
                body: "Photography is cropped and sized deliberately, with responsive image handling and motion that respects reduced-motion settings.",
              },
            ],
          },
        ],
      },
      {
        id: "build",
        label: "Build",
        title: "A small site with a strong point of view",
        blocks: [
          {
            type: "text",
            paragraphs: [
              "I built the site as a responsive front-end experience with a single-page structure: about, services, the experience, gallery, contact and booking. The result is a live product that a salon owner can share as the front door to the business.",
            ],
          },
          {
            type: "gallery",
            images: [
              {
                src: "/shots/dove.webp",
                alt: "Dove Beauty House homepage hero",
                caption: "Homepage — editorial hero and booking path",
                span: "full",
              },
              {
                src: "/shots/dove-2.webp",
                alt: "Dove Beauty House scrolled section",
                caption: "The experience section further down the page",
                span: "full",
              },
            ],
            columns: 1,
          },
        ],
      },
      {
        id: "outcomes",
        label: "Outcomes",
        title: "What changed",
        blocks: [
          {
            type: "text",
            paragraphs: [
              "The salon now has a live website that matches the quality of its in-person experience, with a clear route to booking and a visual language that feels distinct from a template.",
            ],
          },
        ],
      },
    ],
  },
  {
    slug: "hideout-barber",
    title: "Hideout Barber",
    shortTitle: "Hideout Barber",
    subtitle: "A barbershop brand with a point of view",
    company: "Independent",
    year: "2026",
    industry: "Hospitality · Barbershop",
    role: "Product Designer & Product Engineer",
    type: "Brand website · Design + build",
    status: "Live",
    featured: false,
    index: 9,
    summary:
      "A responsive brand website for a barbershop, built around strong typography, atmosphere and a direct booking path.",
    problem:
      "A local barbershop needed a digital presence with the same confidence as the shop itself — not another generic booking template.",
    cover: "/shots/hideout-cover.webp",
    coverAlt: "Hideout Barber brand cover",
    coverRatio: "wide",
    tags: ["Hospitality", "Brand", "Design + Build"],
    skills: ["Art direction", "Web design", "Front-end build", "Responsive design"],
    team: "Solo — design and build",
    timeline: "2026",
    platforms: "Responsive website",
    live: "https://hideout-barber.vercel.app/",
    caveat:
      "The supplied URL currently serves a different deployment, so this page uses a brand cover rather than a product screenshot. The design and build work described here is my own.",
    outcomeNote:
      "The supplied deployment now serves a different client project, so no current product screenshots are presented here. The visual on this page is a brand cover, not a screenshot.",
    sections: [
      {
        id: "overview",
        label: "Overview",
        title: "A digital front door with attitude",
        blocks: [
          {
            type: "text",
            paragraphs: [
              "Hideout Barber is a barbershop brand website designed and built as a responsive, single-page experience. The direction favours confident typography, high-contrast imagery and a short path to booking.",
              "The project sits at the intersection of brand and product: the page has to communicate atmosphere in the first screen, then make the practical next step obvious.",
            ],
          },
          {
            type: "stats",
            items: [
              { value: "Design + build", label: "One person, end to end" },
              { value: "Responsive", label: "Mobile, tablet and desktop" },
              { value: "Live", label: "Publicly deployed" },
            ],
          },
        ],
      },
      {
        id: "approach",
        label: "Approach",
        title: "Atmosphere first, friction last",
        blocks: [
          {
            type: "decisions",
            items: [
              {
                title: "Type as the brand",
                body: "A compact, high-impact display treatment gives the site its character without relying on stock imagery or decorative UI.",
              },
              {
                title: "One clear action",
                body: "Booking is repeated at natural decision points rather than buried in a menu. The site stays atmospheric without making the visitor search for the practical path.",
              },
              {
                title: "Built to load",
                body: "Image handling, responsive layout and reduced-motion support were treated as part of the art direction, not an afterthought.",
              },
            ],
          },
        ],
      },
      {
        id: "build",
        label: "Build",
        title: "Designed and shipped",
        blocks: [
          {
            type: "text",
            paragraphs: [
              "I designed and built the responsive front end, including the mobile layout and booking links. The result is a small, focused site that a shop owner can use as the front door to the business.",
            ],
          },
        ],
      },
    ],
  },
];

export interface LabProject {
  slug: string;
  name: string;
  category: string;
  status: "Live" | "Prototype" | "In development" | "Experiment" | "Pre-launch";
  year: string;
  tagline: string;
  description: string;
  tags: string[];
  visual: "borrow" | "joseph" | "vow" | "whatsapp" | "recovera";
  image?: string;
  href?: string;
  featured?: boolean;
  disclaimer?: string;
}

export const labProjects: LabProject[] = [
  {
    slug: "borrow",
    name: "Borrow",
    category: "AI-assisted lending",
    status: "In development",
    year: "2026",
    tagline: "Borrowing should feel understandable, not adversarial.",
    description:
      "A digital lending platform for individuals and small businesses: eligibility, application progress, document upload, decisions, offers and repayment tracking, with an AI assistant for guidance.",
    tags: ["Fintech", "Next.js", "PostgreSQL", "AI assistant"],
    visual: "borrow",
    featured: true,
    disclaimer: "Product in development. No public demo yet.",
  },
  {
    slug: "joseph",
    name: "Joseph",
    category: "Personal AI companion",
    status: "Experiment",
    year: "2026",
    tagline: "Memory, voice and a little presence.",
    description:
      "An ongoing experiment in what a personal AI companion could feel like — less command line, more relationship. Exploring conversational memory, voice and ambient interaction.",
    tags: ["AI", "Conversation design", "Prototype"],
    visual: "joseph",
    disclaimer: "Self-initiated experiment. Interface concepts only.",
  },
  {
    slug: "recovera",
    name: "Recovera",
    category: "Accounts receivable recovery",
    status: "Pre-launch",
    year: "2026",
    tagline: "Get paid. Without the chasing.",
    description:
      "A pre-launch website and interactive product concept for intelligent accounts receivable recovery — customer context, follow-up states and a clear view of the cash that's coming.",
    tags: ["Fintech", "Next.js", "Product concept", "Supabase"],
    visual: "recovera",
    image: "/shots/recovera.webp",
    href: "https://recovera.vercel.app/",
    disclaimer:
      "Pre-launch concept. Interface data is fictional and no payment or accounting integrations are connected.",
  },
  {
    slug: "whatsapp-ai-agent",
    name: "WhatsApp AI Agent",
    category: "Customer service automation",
    status: "Prototype",
    year: "2026",
    tagline: "An AI teammate for conversations that can't wait.",
    description:
      "A multi-tenant platform for AI-assisted WhatsApp customer service: conversations, customers, knowledge base, agent configuration, handoffs and human takeover.",
    tags: ["AI", "Next.js", "Supabase", "OpenAI"],
    visual: "whatsapp",
    image: "/shots/whatsapp-home.png",
    disclaimer: "Working prototype. Not connected to a live WhatsApp Business number.",
  },
  {
    slug: "vow",
    name: "Vow",
    category: "Wedding platform",
    status: "Prototype",
    year: "2026",
    tagline: "The beginning deserves a better website.",
    description:
      "A wedding platform concept exploring how couples tell their story, share the day and manage guests without wrestling with a website builder.",
    tags: ["Product concept", "Editorial", "Web"],
    visual: "vow",
    disclaimer: "Early prototype. No public demo yet.",
  },
];

export const moreWork = [
  {
    slug: "manovar-talent-hr",
    title: "ManovarHR",
    subtitle: "Enterprise HR platform interface",
    company: "Manovar",
    year: "2025",
    industry: "HR Tech",
    role: "Product design",
    href: "https://manovar-talent-hr-ui.vercel.app/",
    image: "/shots/manovar-talent.webp",
  },
  {
    slug: "hideout-barber",
    title: "Hideout Barber",
    subtitle: "Barbershop brand website",
    company: "Independent",
    year: "2026",
    industry: "Hospitality",
    role: "Design + build",
    href: "https://hideout-barber.vercel.app/",
    image: null,
  },
  {
    slug: "needartisan",
    title: "NeedArtisan",
    subtitle: "Marketplace for skilled local artisans",
    company: "Platnovate",
    year: "2023",
    industry: "Marketplace",
    role: "Product design",
    href: null,
    image: null,
  },
  {
    slug: "syntrum-wallet",
    title: "Syntrum Wallet",
    subtitle: "Blockchain wallet and portfolio",
    company: "Syntrum",
    year: "2023",
    industry: "Web3",
    role: "Product design",
    href: null,
    image: null,
  },
] as const;

export const getProject = (slug: string) => projects.find((project) => project.slug === slug);
export const getNextProject = (slug: string) => {
  const index = projects.findIndex((project) => project.slug === slug);
  return projects[(index + 1) % projects.length];
};

export const projectSlugs = projects.map((project) => project.slug);
