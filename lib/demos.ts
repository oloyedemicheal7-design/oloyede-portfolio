export const demoProjectSlugs = [
  "corporate-banking",
  "gazelle-digital-loan",
  "itsm-platform",
] as const;

export function hasProjectDemo(slug: string) {
  return (demoProjectSlugs as readonly string[]).includes(slug);
}
