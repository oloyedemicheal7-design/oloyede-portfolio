import Image from "next/image";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { projects, type Project } from "@/lib/data";
import { Action } from "@/components/ui/action";
import { SectionHead } from "@/components/ui/section-head";
import { Reveal } from "@/components/ui/reveal";
import { ProjectIndex } from "@/components/ui/project-index";
import { StatusPill } from "@/components/ui/status";
import { TransitionLink } from "@/components/ui/transition-link";
import { ImageReveal } from "@/components/ui/image-reveal";
import { hasProjectDemo } from "@/lib/demos";
import { cn } from "@/lib/utils";

function CaseLink({ project, className }: { project: Project; className?: string }) {
  return (
    <TransitionLink
      href={`/work/${project.slug}`}
      image={project.cover}
      title={project.shortTitle}
      className={cn("absolute inset-0 z-10", className)}
      aria-label={`${project.title} — view case study`}
      data-cursor="View case"
    >
      <span className="sr-only">View {project.title}</span>
    </TransitionLink>
  );
}

function LiveLink({ project, className }: { project: Project; className?: string }) {
  if (!project.live) return null;
  return (
    <a
      href={project.live}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "relative z-20 inline-flex items-center gap-1.5 text-[11px] font-medium text-[var(--muted)] transition-colors hover:text-[var(--accent)]",
        className,
      )}
    >
      <ExternalLink size={11} /> Live project
    </a>
  );
}

function Meta({ project }: { project: Project }) {
  return (
    <div className="feature-meta">
      <div>
        <span className="label">Role</span>
        <span className="text-[12.5px] leading-snug text-[var(--ink-soft)]">{project.role}</span>
      </div>
      <div>
        <span className="label">Type</span>
        <span className="text-[12.5px] leading-snug text-[var(--ink-soft)]">{project.type}</span>
      </div>
      <div>
        <span className="label">Industry</span>
        <span className="text-[12.5px] leading-snug text-[var(--ink-soft)]">{project.industry}</span>
      </div>
      <div>
        <span className="label">Year</span>
        <span className="text-[12.5px] leading-snug text-[var(--ink-soft)]">{project.year}</span>
      </div>
    </div>
  );
}

function Skills({ project }: { project: Project }) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {project.skills.slice(0, 3).map((skill) => (
        <span
          key={skill}
          className="rounded-full border border-[var(--line)] bg-[var(--bg-elev)]/60 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.1em] text-[var(--muted)]"
        >
          {skill}
        </span>
      ))}
      {hasProjectDemo(project.slug) && (
        <span className="rounded-full border border-[var(--accent)]/30 bg-[var(--accent-wash)] px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.1em] text-[var(--accent-ink)]">
          Interactive demo
        </span>
      )}
    </div>
  );
}

function Feature({
  project,
  index,
  reverse,
  wide,
}: {
  project: Project;
  index: number;
  reverse?: boolean;
  wide?: boolean;
}) {
  return (
    <Reveal y={36}>
      <article className="feature-project group relative" data-transition-card>
        <CaseLink project={project} />
        <div
          className={cn(
            "grid items-start gap-6 lg:gap-10",
            wide ? "lg:grid-cols-12" : "lg:grid-cols-12",
          )}
        >
          <ImageReveal
            direction={reverse ? "up" : "down"}
            className={cn(
              "feature-media relative overflow-hidden border border-[var(--line)]",
              wide ? "lg:col-span-12" : "lg:col-span-7",
              reverse && !wide && "lg:order-2",
              wide ? "aspect-[16/8.6]" : "aspect-[16/11]",
            )}
          >
            <Image
              src={project.cover}
              alt={project.coverAlt}
              fill
              sizes={wide ? "100vw" : "(max-width: 1024px) 100vw, 58vw"}
              className="object-cover object-top"
              priority={index === 0}
              loading={index === 0 ? "eager" : "lazy"}
            />
            <div className="absolute inset-x-0 top-0 flex items-start justify-between p-4 md:p-5">
              <span className="glass inline-flex items-center gap-2 rounded-full px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.14em] text-[var(--ink)]">
                <span className="text-[var(--accent)]">●</span> Case {String(index + 1).padStart(2, "0")}
              </span>
              <StatusPill status={project.status} />
            </div>
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-4 text-white md:p-6">
              <p className="max-w-md text-[12px] leading-relaxed text-white/80">{project.subtitle}</p>
              <span className="hidden shrink-0 items-center gap-2 rounded-full border border-white/25 bg-black/20 px-3.5 py-2 font-mono text-[9px] uppercase tracking-[0.14em] backdrop-blur-md md:flex">
                View case <ArrowUpRight size={12} />
              </span>
            </div>
          </ImageReveal>

          <div
            className={cn(
              "flex flex-col gap-5",
              wide ? "lg:col-span-12 lg:grid lg:grid-cols-12 lg:items-start lg:gap-10" : "lg:col-span-5",
              reverse && !wide && "lg:order-1",
              wide && "pt-2",
            )}
          >
            <div className={cn(wide && "lg:col-span-7")}>
              <div className="mb-3 flex items-center gap-3">
                <span className="index-label">{String(index + 1).padStart(2, "0")}</span>
                <span className="h-px w-8 bg-[var(--line-strong)]" />
                <span className="label">{project.tags[0]}</span>
              </div>
              <h3 className="editorial-title text-[clamp(2rem,3.6vw,4rem)]">
                {project.title.split(" — ")[0]}
                {project.title.includes(" — ") && (
                  <span className="serif ml-2 text-[var(--muted)]">
                    {project.title.split(" — ")[1]}
                  </span>
                )}
              </h3>
              <p className="mt-4 line-clamp-2 max-w-xl text-pretty text-[14px] leading-relaxed text-[var(--ink-soft)] md:text-[15px]">
                {project.summary}
              </p>
            </div>

            <div className={cn("flex flex-col gap-5", wide && "lg:col-span-5")}>
              <Meta project={project} />
              <Skills project={project} />
              <div className="flex items-center justify-between gap-3 border-t border-[var(--line)] pt-4">
                <span className="inline-flex items-center gap-2 text-[12px] font-medium text-[var(--ink)]">
                  Read the case
                  <ArrowUpRight size={14} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </span>
                <LiveLink project={project} />
              </div>
            </div>
          </div>
        </div>
      </article>
    </Reveal>
  );
}

export function WorkSection() {
  const featured = projects.filter((project) => project.featured);
  const archive = projects.filter((project) => !project.featured);

  return (
    <section id="work" className="section-pad relative scroll-mt-24">
      <div className="container-x">
        <SectionHead
          index="01"
          label="Selected work"
          title={
            <>
              Products that had to <span className="serif text-[var(--muted)]">work</span> in the real world.
            </>
          }
          description="Six years of fintech, enterprise and AI product work. Real systems, shipped."
          action={
            <Action href="/work" variant="outline" arrow="right" magnetic={false} className="mt-1">
              All projects
            </Action>
          }
        />

        <div className="mt-12 flex flex-col gap-16 md:mt-20 md:gap-28">
          {featured.slice(0, 2).map((project, index) => (
            <Feature
              key={project.slug}
              project={project}
              index={index}
              reverse={index % 2 === 1}
            />
          ))}
          {featured[2] && <Feature project={featured[2]} index={2} wide />}
        </div>

        <div className="mt-20 md:mt-28">
          <div className="mb-6 flex items-end justify-between gap-6">
            <div>
              <p className="label mb-2">The archive</p>
              <h3 className="editorial-title text-[clamp(1.7rem,3vw,2.8rem)]">
                More products, systems and shipped interfaces.
              </h3>
            </div>
            <span className="hidden font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--faint)] sm:block">
              {String(archive.length).padStart(2, "0")} projects
            </span>
          </div>
          <ProjectIndex projects={archive} />
        </div>
      </div>
    </section>
  );
}
