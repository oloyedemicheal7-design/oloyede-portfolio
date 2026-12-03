import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import {
  getNextProject,
  getProject,
  projectSlugs,
  projects,
  type CaseBlock,
  type Project,
} from "@/lib/data";
import {
  BackLink,
  CaseTOC,
  MobileTOC,
  NextProjectLink,
  ProjectGallery,
  ReadingProgress,
} from "@/components/sections/case-study";
import { Reveal, WordsReveal } from "@/components/ui/reveal";
import { StatusPill } from "@/components/ui/status";
import { Action } from "@/components/ui/action";
import { ImageReveal } from "@/components/ui/image-reveal";
import { ExecutiveSummary } from "@/components/sections/executive-summary";
import { ProjectDemo } from "@/components/demo/project-demos";
import { hasProjectDemo } from "@/lib/demos";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://oloyede-portfolio.vercel.app";

export function generateStaticParams() {
  return projectSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: `${project.shortTitle} — ${project.industry}`,
    description: project.summary,
    alternates: { canonical: `/work/${project.slug}` },
    openGraph: {
      type: "article",
      title: `${project.title} · Oloyede Micheal`,
      description: project.summary,
      url: `${siteUrl}/work/${project.slug}`,
      images: [{ url: project.cover, width: 1600, height: 1000, alt: project.coverAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.title} · Oloyede Micheal`,
      description: project.summary,
      images: [project.cover],
    },
  };
}

function SectionHeading({ index, label }: { index: number; label: string }) {
  return (
    <div className="mb-5 flex items-center gap-3 border-b border-[var(--line)] pb-3">
      <span className="font-mono text-[9px] tracking-[0.12em] text-[var(--accent)]">
        {String(index + 1).padStart(2, "0")}
      </span>
      <span className="label">{label}</span>
    </div>
  );
}

function Block({ block }: { block: CaseBlock }) {
  if (block.type === "text") {
    return (
      <div>
        {block.title && (
          <h3 className="mb-3 text-[clamp(1.2rem,1.8vw,1.55rem)] font-medium tracking-[-0.03em]">
            {block.title}
          </h3>
        )}
        <div className="case-prose">
          {block.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        {block.bullets && (
          <ul className="mt-5 grid gap-2 sm:grid-cols-2">
            {block.bullets.map((bullet) => (
              <li
                key={bullet}
                className="flex items-start gap-2.5 text-[12.5px] leading-relaxed text-[var(--ink-soft)]"
              >
                <span className="mt-[0.45rem] h-1 w-1 shrink-0 rounded-full bg-[var(--accent)]" />
                {bullet}
              </li>
            ))}
          </ul>
        )}
        {block.note && <div className="case-note mt-7">{block.note}</div>}
      </div>
    );
  }

  if (block.type === "stats") {
    return (
      <div className="stats-grid">
        {block.items.map((item) => (
          <div key={item.label}>
            <p className="text-[clamp(1.7rem,2.6vw,2.5rem)] font-medium tracking-[-0.05em]">
              {item.value}
            </p>
            <p className="mt-1 text-[11px] leading-relaxed text-[var(--muted)]">{item.label}</p>
          </div>
        ))}
      </div>
    );
  }

  if (block.type === "decisions") {
    return (
      <div className="divide-y divide-[var(--line)] border-y border-[var(--line)]">
        {block.items.map((item, index) => (
          <div key={item.title} className="grid gap-3 py-6 md:grid-cols-[2.2rem_minmax(0,0.8fr)_minmax(0,1.4fr)] md:gap-6">
            <span className="font-mono text-[9px] tracking-[0.12em] text-[var(--accent)]">
              {String(index + 1).padStart(2, "0")}
            </span>
            <h3 className="text-[14px] font-medium leading-snug tracking-[-0.02em]">{item.title}</h3>
            <p className="text-[12.5px] leading-relaxed text-[var(--ink-soft)]">{item.body}</p>
          </div>
        ))}
      </div>
    );
  }

  if (block.type === "gallery") {
    return <ProjectGallery images={block.images} columns={block.columns} />;
  }

  return (
    <blockquote className="border-l-2 border-[var(--accent)] pl-5">
      <p className="serif text-[clamp(1.4rem,2.4vw,2rem)] leading-snug text-[var(--ink)]">
        “{block.text}”
      </p>
      <footer className="mt-3 font-mono text-[9px] uppercase tracking-[0.12em] text-[var(--muted)]">
        {block.source}
      </footer>
    </blockquote>
  );
}

function ProjectHero({ project, index }: { project: Project; index: number }) {
  const [base, ...rest] = project.title.split(" — ");
  const meta = [
    { label: "Role", value: project.role },
    { label: "Company", value: project.company },
    { label: "Timeline", value: project.timeline ?? project.year },
    { label: "Platform", value: project.platforms ?? project.type },
  ];

  return (
    <div className="container-x pt-28 md:pt-36">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <BackLink />
        <div className="flex items-center gap-3">
          <StatusPill status={project.status} />
          <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-[var(--faint)]">
            Case {String((project.index ?? index + 1)).padStart(2, "0")}
          </span>
        </div>
      </div>

      <div className="border-b border-[var(--line)] pb-10">
        <Reveal>
          <p className="kicker accent mb-6">{project.industry}</p>
        </Reveal>
        <h1 className="case-hero-title">
          <WordsReveal text={base} />
          {rest.length > 0 && (
            <>
              <br />
              <span className="serif text-[var(--muted)]">{rest.join(" — ")}</span>
            </>
          )}
        </h1>
        <div className="mt-7 grid gap-8 lg:grid-cols-12 lg:items-end">
          <Reveal delay={0.1} className="lg:col-span-7">
            <p className="max-w-2xl text-pretty text-[clamp(1.05rem,1.5vw,1.35rem)] leading-relaxed text-[var(--ink-soft)]">
              {project.subtitle}
            </p>
            {project.caveat && (
              <p className="mt-4 max-w-xl border-l border-[var(--accent)] pl-3 text-[11px] leading-relaxed text-[var(--muted)]">
                {project.caveat}
              </p>
            )}
          </Reveal>
          <Reveal delay={0.16} className="lg:col-span-5">
            <div className="flex flex-wrap gap-2 lg:justify-end">
              {project.live && (
                <Action href={project.live} external variant="primary" arrow="up">
                  View live project
                </Action>
              )}
              <Link
                href="#overview"
                className="btn btn-outline group"
              >
                Read the case
                <ArrowUpRight size={14} />
              </Link>
            </div>
          </Reveal>
        </div>
      </div>

      <ImageReveal transitionCover className="relative mt-8 aspect-[16/9] overflow-hidden border border-[var(--line)] bg-[var(--bg-deep)] md:aspect-[16/8.4]">
        <Image
          src={project.cover}
          alt={project.coverAlt}
          fill
          priority
          loading="eager"
          sizes="100vw"
          className="object-cover object-top"
        />
        <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-4 md:inset-x-6 md:bottom-6">
          <span className="glass rounded-full px-3 py-1.5 font-mono text-[8px] uppercase tracking-[0.14em] text-[var(--ink)]">
            {project.year} · {project.type}
          </span>
          <span className="glass hidden rounded-full px-3 py-1.5 font-mono text-[8px] uppercase tracking-[0.14em] text-[var(--ink)] sm:block">
            {project.industry}
          </span>
        </div>
      </ImageReveal>

      <div className="mt-10 grid grid-cols-2 gap-5 border-b border-[var(--line)] pb-8 md:grid-cols-4">
        {meta.map((item) => (
          <div key={item.label}>
            <p className="label mb-1.5">{item.label}</p>
            <p className="text-[12px] leading-relaxed text-[var(--ink-soft)]">{item.value}</p>
          </div>
        ))}
      </div>

    </div>
  );
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const index = projects.findIndex((item) => item.slug === project.slug);
  const next = getNextProject(project.slug);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    headline: project.title,
    description: project.summary,
    dateCreated: project.year,
    creator: {
      "@type": "Person",
      name: "Oloyede Micheal",
      url: siteUrl,
    },
    about: project.industry,
    keywords: project.skills.join(", "),
    image: `${siteUrl}${project.cover}`,
    url: `${siteUrl}/work/${project.slug}`,
  };

  return (
    <article>
      <ReadingProgress />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <ProjectHero project={project} index={index} />

      <div className="container-x">
        <ExecutiveSummary project={project} />
        {hasProjectDemo(project.slug) && <ProjectDemo slug={project.slug} />}
        <MobileTOC
          sections={project.sections.map((section) => ({ id: section.id, label: section.label }))}
        />
        <div className="grid gap-12 py-16 lg:grid-cols-12 lg:gap-16 lg:py-24">
          <div className="lg:col-span-3">
            <CaseTOC
              sections={project.sections.map((section) => ({ id: section.id, label: section.label }))}
              title={project.title}
            />
          </div>

          <div className="lg:col-span-9">
            <Reveal className="mb-14 max-w-3xl">
              <div className="case-prose">
                <p className="lead">{project.summary}</p>
              </div>
              <div className="mt-6 flex flex-wrap gap-1.5">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-[var(--line)] px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.1em] text-[var(--muted)]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </Reveal>

            {project.sections.map((section, sectionIndex) => (
              <section key={section.id} id={section.id} className="scroll-mt-28 border-t border-[var(--line)] py-12 first:border-t-0 first:pt-0 md:py-16">
                <SectionHeading index={sectionIndex} label={section.label} />
                <h2 className="editorial-title mb-7 max-w-3xl text-[clamp(1.8rem,3.4vw,3.1rem)]">
                  {section.title}
                </h2>
                <div className="space-y-8">
                  {section.blocks.map((block, blockIndex) => (
                    <Block key={blockIndex} block={block} />
                  ))}
                </div>
              </section>
            ))}

            {project.outcomeNote && (
              <Reveal className="mt-4 rounded-2xl border border-[var(--line)] bg-[var(--bg-elev)] p-5">
                <p className="label mb-2">A note on evidence</p>
                <p className="max-w-2xl text-[11.5px] leading-relaxed text-[var(--muted)]">
                  {project.outcomeNote}
                </p>
              </Reveal>
            )}

            <div className="mt-12 flex flex-wrap items-center justify-between gap-5 border-t border-[var(--line)] pt-8">
              <div>
                <p className="label mb-1.5">Project links</p>
                <div className="flex flex-wrap items-center gap-4">
                  <Link
                    href="/work"
                    className="text-[12px] font-medium transition-colors hover:text-[var(--accent)]"
                  >
                    All work
                  </Link>
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[12px] font-medium transition-colors hover:text-[var(--accent)]"
                    >
                      Live project <ExternalLink size={11} />
                    </a>
                  )}
                  <Link
                    href="/#contact"
                    className="text-[12px] font-medium transition-colors hover:text-[var(--accent)]"
                  >
                    Discuss a project
                  </Link>
                </div>
              </div>
              <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-[var(--faint)]">
                {project.year} · {project.company}
              </p>
            </div>
          </div>
        </div>
      </div>

      <NextProjectLink
        href={`/work/${next.slug}`}
        title={next.shortTitle}
        image={next.cover}
        industry={`${next.industry} · ${next.year}`}
      />
    </article>
  );
}
