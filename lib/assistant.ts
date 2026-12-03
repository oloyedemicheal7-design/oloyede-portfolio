import {
  certifications,
  education,
  experience,
  labProjects,
  profile,
  projects,
  skillGroups,
  tools,
  type Project,
} from "@/lib/data";
import {
  recruiterProjects,
  verifiedAchievements,
} from "@/lib/verified";

export interface AssistantLink {
  label: string;
  href: string;
  external?: boolean;
}

export interface AssistantAnswer {
  text: string;
  source: string;
  links?: AssistantLink[];
  followUps?: string[];
}

const aliases: Record<string, string[]> = {
  "corporate-banking": [
    "corporate banking",
    "manovar engage",
    "corporate bank",
    "payments platform",
    "approvals",
  ],
  "gazelle-digital-loan": [
    "gazelle",
    "sterling loan",
    "loan application",
    "lending",
    "credit scoring",
  ],
  "itsm-platform": [
    "itsm",
    "servicenow",
    "service management",
    "incident",
    "ticketing",
  ],
  "seabass-core-banking": ["seabass", "core banking", "rbac", "branch operations"],
  "talent-management": ["manovar talent", "hr platform", "recruitment", "onboarding"],
  "manovar-reporting": ["manovar reporting", "reporting", "report builder", "analytics"],
  edulight: ["edulight", "education nonprofit", "ngo"],
  "dove-beauty-house": ["dove", "beauty house", "salon"],
  "hideout-barber": ["hideout", "barber", "barbershop"],
};

function normalise(value: string) {
  return value.toLowerCase().replace(/[’']/g, "'").replace(/\s+/g, " ").trim();
}

function findProject(question: string): Project | undefined {
  const q = normalise(question);
  for (const project of projects) {
    const terms = [
      normalise(project.slug.replace(/-/g, " ")),
      normalise(project.shortTitle),
      normalise(project.title),
      ...(aliases[project.slug] ?? []),
    ];
    if (terms.some((term) => term.length > 2 && q.includes(term))) return project;
  }
  return undefined;
}

function findExperience(question: string) {
  const q = normalise(question);
  return experience.find((item) => {
    const company = normalise(item.company);
    const first = company.split("/")[0].trim();
    return q.includes(company) || (first.length > 3 && q.includes(first));
  });
}

function findLabProject(question: string) {
  const q = normalise(question);
  const labAliases: Record<string, string[]> = {
    borrow: ["borrow", "lending platform"],
    joseph: ["joseph", "companion"],
    recovera: ["recovera", "accounts receivable"],
    "whatsapp-ai-agent": ["whatsapp", "customer service agent"],
    vow: ["vow", "wedding"],
  };
  return labProjects.find((project) =>
    [project.slug.replace(/-/g, " "), project.name, ...(labAliases[project.slug] ?? [])].some(
      (term) => term.length > 2 && q.includes(normalise(term)),
    ),
  );
}

function experienceAnswer(item: (typeof experience)[number]): AssistantAnswer {
  const highlight = item.highlights.slice(0, 2).join(" ");
  return {
    text: `${item.role} at ${item.company} (${item.period}). ${item.summary} ${highlight}`,
    source: "CV 2026",
    links: [
      { label: "Full experience", href: "/#experience" },
      { label: "Résumé", href: "/resume" },
    ],
    followUps: ["What are your strongest projects?", "What are your verified achievements?", "What AI work have you built?"],
  };
}

function projectAnswer(project: Project): AssistantAnswer {
  const stats = project.sections
    .flatMap((section) => section.blocks)
    .find((block) => block.type === "stats");
  const statText =
    stats && stats.type === "stats"
      ? ` Verified signals: ${stats.items
          .slice(0, 2)
          .map((item) => `${item.value} ${item.label.toLowerCase()}`)
          .join("; ")}.`
      : "";
  const liveNote = project.live
    ? " A live version is linked below."
    : project.status === "Live"
      ? ""
      : ` Status: ${project.status}.`;

  return {
    text: `${project.title} is a ${project.status.toLowerCase()} project from ${project.year}. ${project.summary} My role: ${project.role}.${statText}${liveNote}`,
    source: `${project.shortTitle} case study`,
    links: [
      { label: "Open case study", href: `/work/${project.slug}` },
      ...(project.live
        ? [{ label: "Live project", href: project.live, external: true }]
        : []),
    ],
    followUps: ["What was the problem?", "What did you ship?", "Show me the strongest work"],
  };
}

function topProjectsAnswer(): AssistantAnswer {
  const lines = recruiterProjects.map((project, index) => {
    const stats = project.sections
      .flatMap((section) => section.blocks)
      .find((block) => block.type === "stats");
    const proof =
      stats && stats.type === "stats"
        ? stats.items
            .slice(0, 2)
            .map((item) => `${item.value} ${item.label.toLowerCase()}`)
            .join("; ")
        : project.status;
    return `${index + 1}. ${project.shortTitle} — ${project.role}. ${proof}.`;
  });

  return {
    text: `The strongest verified bodies of work are:\n${lines.join("\n")}\nEach case study states the role, status and evidence plainly.`,
    source: "CV 2026 + case studies",
    links: recruiterProjects.map((project) => ({
      label: project.shortTitle,
      href: `/work/${project.slug}`,
    })),
    followUps: ["What are the verified achievements?", "Open recruiter mode", "Can I see the CV?"],
  };
}

function experienceSummary(): AssistantAnswer {
  return {
    text: "Oloyede has 6+ years across product and brand design, with hands-on product management and AI-assisted engineering. Current: Senior Product Designer at Gozade (contract, Jun 2026–present). Previous: Product Designer at Bazara Tech (Jul 2024–Apr 2026), Sterling Bank (Feb–Dec 2024), Platnovate, Syntrum, Hackcity Tech and Exclusive Graphics. The work spans fintech, banking, enterprise SaaS, HR technology and client websites.",
    source: "CV 2026",
    links: [
      { label: "Full experience", href: "/#experience" },
      { label: "Résumé", href: "/resume" },
      { label: "Recruiter mode", href: "/recruiter" },
    ],
    followUps: ["What did you do at Bazara Tech?", "What are your verified achievements?", "What AI work have you built?"],
  };
}

function currentRoleAnswer(): AssistantAnswer {
  return {
    text: "Currently a Senior Product Designer at Gozade in the United Kingdom on contract, since June 2026. The work covers two client platforms: Nest My Pets, a two-sided pet-sitting and boarding marketplace, and Albion, a virtual address, nominee and registered-office services platform with buyer and admin portals.",
    source: "CV 2026",
    links: [
      { label: "Experience", href: "/#experience" },
      { label: "Résumé", href: "/resume" },
    ],
    followUps: ["What is your availability?", "What are your strongest projects?", "What is your design process?"],
  };
}

function achievementsAnswer(): AssistantAnswer {
  const lines = verifiedAchievements.map(
    (item) => `${item.value} — ${item.label}${item.detail ? ` (${item.detail})` : ""}`,
  );
  return {
    text: `Verified achievements from the CV and case studies:\n${lines
      .map((line) => `• ${line}`)
      .join("\n")}`,
    source: "CV 2026 + case studies",
    links: [
      { label: "Recruiter mode", href: "/recruiter" },
      { label: "Selected work", href: "/work" },
    ],
    followUps: ["Tell me about the corporate banking platform", "What was the lending project?", "Can I see the CV?"],
  };
}

function skillsAnswer(): AssistantAnswer {
  const groups = skillGroups
    .map((group) => `${group.title}: ${group.items.slice(0, 5).join(", ")}`)
    .join(". ");
  return {
    text: `${groups}. Tools include ${tools.slice(0, 10).join(", ")}.`,
    source: "CV 2026",
    links: [{ label: "Résumé", href: "/resume" }],
    followUps: ["What AI work have you built?", "What is your design process?", "What are your strongest projects?"],
  };
}

function educationAnswer(): AssistantAnswer {
  return {
    text: `${education[0]?.title ?? "Higher National Diploma, Mechanical Engineering"} (${education[0]?.year ?? "2021"}) and ${education[1]?.title ?? "National Diploma, Mechanical Engineering"} (${education[1]?.year ?? "2017"}). Additional training includes ${certifications.join("; ")}.`,
    source: "CV 2026",
    links: [{ label: "Résumé", href: "/resume" }],
    followUps: ["What are your skills?", "What are your verified achievements?", "What is your availability?"],
  };
}

function contactAnswer(): AssistantAnswer {
  return {
    text: `Email ${profile.email}. Phone ${profile.phone}. LinkedIn: ${profile.linkedin}. Based in Lagos, Nigeria (WAT / GMT+1). Available for senior product design and AI product roles, plus select collaborations.`,
    source: "Portfolio contact details + CV 2026",
    links: [
      { label: "Email Oloyede", href: `mailto:${profile.email}`, external: true },
      { label: "LinkedIn", href: profile.linkedin, external: true },
      { label: "Call", href: profile.phoneHref, external: true },
      { label: "Contact section", href: "/#contact" },
    ],
    followUps: ["What is your availability?", "Open recruiter mode", "Can I see the CV?"],
  };
}

function availabilityAnswer(): AssistantAnswer {
  return {
    text: `${profile.available}. The strongest fit is senior product design, fintech and enterprise product teams, AI product engineering, or a product design / product management hybrid. Based in Lagos; the CV includes roles with Gozade in the UK, Syntrum in Dubai and Hackcity Tech in California.`,
    source: "Portfolio + CV 2026",
    links: [
      { label: "Recruiter mode", href: "/recruiter" },
      { label: "Contact", href: "/#contact" },
    ],
    followUps: ["What are your strongest projects?", "What are your verified achievements?", "Can I see the CV?"],
  };
}

function cvAnswer(): AssistantAnswer {
  return {
    text: "The current CV covers 6+ years across product and brand design, product management and AI-assisted engineering, with roles from Gozade, Bazara Tech, Sterling Bank, Platnovate, Syntrum, Hackcity Tech and Exclusive Graphics. You can preview it page by page or download the PDF.",
    source: "CV 2026",
    links: [
      { label: "View résumé", href: "/resume" },
      { label: "Download CV", href: profile.cv, external: true },
      { label: "Recruiter mode", href: "/recruiter" },
    ],
    followUps: ["What are your verified achievements?", "What are your strongest projects?", "What is your availability?"],
  };
}

function aiAnswer(): AssistantAnswer {
  const lab = labProjects
    .map((project) => `${project.name} (${project.status})`)
    .join(", ");
  return {
    text: `AI and product engineering work includes ${lab}. The practice covers AI-assisted development with Next.js, React, TypeScript, Tailwind CSS and Supabase, plus product work on AI-assisted lending and customer-service agents. Prototypes are labelled honestly and are not presented as launched commercial products.`,
    source: "CV 2026 + The Lab",
    links: [
      { label: "Enter The Lab", href: "/lab" },
      { label: "Résumé", href: "/resume" },
    ],
    followUps: ["Tell me about Borrow", "Tell me about the WhatsApp AI Agent", "What are your engineering skills?"],
  };
}

function processAnswer(): AssistantAnswer {
  return {
    text: "The practice is Think / Design / Build. Think covers requirements, PRDs, prioritisation, discovery and UAT. Design covers end-to-end product design, interaction design, design systems and prototyping. Build covers functional prototypes and shipped interfaces with Next.js, React, TypeScript, Tailwind CSS and Supabase. The point is fewer gaps between the problem, the interface and the shipped product.",
    source: "Portfolio practice + CV 2026",
    links: [
      { label: "The practice", href: "/#practice" },
      { label: "Selected work", href: "/work" },
    ],
    followUps: ["What are your strongest projects?", "What AI work have you built?", "What are your verified achievements?"],
  };
}

export function answerQuestion(question: string): AssistantAnswer {
  const q = normalise(question);

  if (!q) {
    return {
      text: "Ask me about Oloyede's experience, strongest projects, verified outcomes, skills, education, AI work or contact details. I answer only from the CV and case studies on this site.",
      source: "Portfolio assistant",
      followUps: ["What are your strongest projects?", "What are your verified achievements?", "Can I see the CV?"],
    };
  }

  if (/(hi|hello|hey|help|what can you)/.test(q)) {
    return {
      text: "I can answer from Oloyede's CV and case studies only. Try asking about the strongest projects, fintech experience, verified outcomes, AI work, skills, education or availability. I will say when I do not have a verified answer.",
      source: "Portfolio assistant",
      followUps: ["What are your strongest projects?", "Do you have fintech experience?", "What AI work have you built?"],
    };
  }

  if (/(contact|email|hire|reach|linkedin|phone)/.test(q)) return contactAnswer();
  if (/(available|availability|open to|notice|start date|relocat)/.test(q)) return availabilityAnswer();
  if (/(cv|resume|résumé|download)/.test(q)) return cvAnswer();
  if (/(education|degree|diploma|school|university|certif)/.test(q)) return educationAnswer();
  if (/(skill|tool|stack|technology|technologies|figma|next\.js|react|typescript|supabase)/.test(q)) {
    return skillsAnswer();
  }
  const labProject = findLabProject(q);
  if (labProject) {
    return {
      text: `${labProject.name} is currently ${labProject.status.toLowerCase()} (${labProject.category}). ${labProject.description}${labProject.disclaimer ? ` ${labProject.disclaimer}` : ""}`,
      source: "The Lab + portfolio content",
      links: [
        { label: "Open The Lab", href: "/lab" },
        ...(labProject.href
          ? [{ label: "Live demo", href: labProject.href, external: true }]
          : []),
      ],
      followUps: ["What AI work have you built?", "What are your strongest projects?", "Can I see your CV?"],
    };
  }
  if (/(ai|artificial|agent|automation|llm|prototype)/.test(q) && !findProject(q)) {
    return aiAnswer();
  }
  if (/(process|think|design system|approach|how do you work|practice)/.test(q)) {
    return processAnswer();
  }
  if (/(achievement|impact|metric|result|outcome|proof)/.test(q)) {
    if (findProject(q)) return projectAnswer(findProject(q)!);
    return achievementsAnswer();
  }
  if (/(strongest|best work|proud)/.test(q)) {
    if (findProject(q)) return projectAnswer(findProject(q)!);
    return topProjectsAnswer();
  }
  if (/(current|now|gozade|present)/.test(q)) return currentRoleAnswer();
  if (/(experience|background|career|years|worked|work history)/.test(q)) {
    const specific = findExperience(q);
    if (specific) return experienceAnswer(specific);
    return experienceSummary();
  }

  const project = findProject(q);
  if (project) return projectAnswer(project);

  const specificExperience = findExperience(q);
  if (specificExperience) return experienceAnswer(specificExperience);

  if (/(fintech|lending|banking|enterprise|hr|reporting|itsm)/.test(q)) {
    return {
      text: "The fintech and enterprise work includes the corporate banking platform at Bazara Tech, Gazelle digital lending at Sterling Bank, the ManovarConnect ITSM platform, Manovar Reporting and Manovar Talent, plus Seabass core banking. Each case study states the role, status and verified outcomes. Strongest verified signals include the 80+ component design system across four products, three client banks adopting the corporate banking platform, and 200+ operators on validated RBAC dashboards.",
      source: "CV 2026 + case studies",
      links: [
        { label: "Corporate Banking", href: "/work/corporate-banking" },
        { label: "Gazelle digital lending", href: "/work/gazelle-digital-loan" },
        { label: "ITSM platform", href: "/work/itsm-platform" },
      ],
      followUps: ["What are the verified achievements?", "What was the lending project?", "Open recruiter mode"],
    };
  }

  if (/(lab|experiment|borrow|joseph|vow|recovera|whatsapp)/.test(q)) return aiAnswer();

  if (/(design|ux|ui)/.test(q)) return processAnswer();

  return {
    text: "I don't have a verified answer for that in the portfolio. I can answer about Oloyede's experience, projects, skills, education, verified outcomes, AI work, availability or contact details. If you need something specific, the CV and case studies are the source of truth.",
    source: "No verified source found",
    links: [
      { label: "Browse work", href: "/work" },
      { label: "Résumé", href: "/resume" },
      { label: "Contact", href: "/#contact" },
    ],
    followUps: ["What are your strongest projects?", "What are your verified achievements?", "Can I see the CV?"],
  };
}
