import { projects } from "@/lib/data";

export interface VerifiedAchievement {
  value: string;
  label: string;
  detail?: string;
  source: string;
}

export const verifiedAchievements: VerifiedAchievement[] = [
  {
    value: "6+",
    label: "Years across product and brand design",
    source: "CV 2026",
  },
  {
    value: "80+",
    label: "Design system components across four enterprise products",
    detail: "Roughly 40% less new-screen design time",
    source: "CV 2026",
  },
  {
    value: "3",
    label: "Client banks adopted the corporate banking platform",
    detail: "Across corporate banking, ITSM, reporting and HR products",
    source: "CV 2026",
  },
  {
    value: "200+",
    label: "Internal operators supported by validated RBAC dashboards",
    detail: "17 pre-launch issues resolved; zero post-launch rollbacks",
    source: "CV 2026 + core banking case study",
  },
  {
    value: "10,000+",
    label: "Wallet users at mainnet launch",
    source: "CV 2026",
  },
  {
    value: "30%",
    label: "Faster task completion after usability testing",
    detail: "Click depth to key actions reduced from five to three",
    source: "CV 2026",
  },
];

export const proofAchievements = verifiedAchievements.slice(0, 4);

export const recruiterProjectSlugs = [
  "corporate-banking",
  "gazelle-digital-loan",
  "itsm-platform",
] as const;

export const recruiterProjects = recruiterProjectSlugs
  .map((slug) => projects.find((project) => project.slug === slug))
  .filter((project): project is NonNullable<typeof project> => Boolean(project));

export const recruiterProfile = {
  name: "Oloyede Micheal",
  role: "Product Designer & AI Product Engineer",
  location: "Lagos, Nigeria",
  experience: "6+ years",
  current: "Senior Product Designer, Gozade (contract)",
  focus: "Fintech · Enterprise SaaS · AI products",
  bestFit: [
    "Senior product design",
    "Fintech and enterprise product teams",
    "AI product engineering",
    "Product management hybrid roles",
  ],
  summary:
    "Product Designer and AI Product Engineer with 6+ years across fintech, enterprise software, product management and AI-powered applications. I think like a product manager, design like a product designer and build like a product engineer.",
} as const;

export function getProjectStats(slug: string) {
  const project = projects.find((item) => item.slug === slug);
  if (!project) return [];
  for (const section of project.sections) {
    for (const block of section.blocks) {
      if (block.type === "stats") return block.items;
    }
  }
  return [];
}
