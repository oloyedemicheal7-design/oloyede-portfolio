"use client";

import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { useMemo, useState } from "react";
import { projects, type Project } from "@/lib/data";
import { StatusPill } from "@/components/ui/status";
import { TransitionLink } from "@/components/ui/transition-link";
import { ImageReveal } from "@/components/ui/image-reveal";
import { Tilt } from "@/components/ui/tilt";
import { hasProjectDemo } from "@/lib/demos";
import { cn } from "@/lib/utils";

const filters = [
  { label: "All", match: () => true },
  {
    label: "Fintech",
    match: (p: Project) => /fintech|lending|banking|payments/i.test(`${p.industry} ${p.tags.join(" ")}`),
  },
  {
    label: "Enterprise",
    match: (p: Project) => /enterprise|saas|itsm|hr tech/i.test(`${p.industry} ${p.tags.join(" ")}`),
  },
  {
    label: "Brand & web",
    match: (p: Project) => /beauty|hospitality|nonprofit|education|brand|website/i.test(`${p.industry} ${p.tags.join(" ")}`),
  },
];

function ArchiveCard({ project, index }: { project: Project; index: number }) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 12 }}
      transition={{ duration: 0.45, delay: index * 0.03, ease: [0.16, 1, 0.3, 1] }}
      className={cn(
        "group relative flex flex-col",
        index % 3 === 1 && "lg:mt-20",
        index % 3 === 2 && "lg:mt-8",
      )}
      data-transition-card
    >
      <TransitionLink
        href={`/work/${project.slug}`}
        image={project.cover}
        title={project.shortTitle}
        className="absolute inset-0 z-10"
        aria-label={`${project.title} — view case study`}
        data-cursor="View case"
      >
        <span className="sr-only">View {project.title}</span>
      </TransitionLink>
      <Tilt max={2.2} innerClassName="h-full">
      <ImageReveal
        direction={index % 2 === 0 ? "down" : "up"}
        className="media-mask aspect-[4/3] border border-[var(--line)]"
      >
        <Image
          src={project.cover}
          alt={project.coverAlt}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover object-top"
        />
        <div className="absolute inset-x-4 top-4 z-[2] flex items-center justify-between">
          <span className="glass rounded-full px-2.5 py-1.5 font-mono text-[8px] uppercase tracking-[0.13em] text-[var(--ink)]">
            {String(index + 1).padStart(2, "0")} / {project.year}
          </span>
          <StatusPill status={project.status} />
        </div>
      </ImageReveal>
      </Tilt>

      <div className="flex flex-1 flex-col pt-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="label mb-1.5">{project.industry}</p>
            <h2 className="text-[clamp(1.35rem,2.2vw,2rem)] font-medium tracking-[-0.04em] transition-colors group-hover:text-[var(--accent)]">
              {project.shortTitle}
            </h2>
          </div>
          <span className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[var(--line)] text-[var(--muted)] transition-all duration-500 group-hover:border-[var(--accent)] group-hover:bg-[var(--accent)] group-hover:text-white">
            <ArrowUpRight size={14} />
          </span>
        </div>
        <p className="mt-2 max-w-md text-[12px] leading-relaxed text-[var(--muted)]">
          {project.summary}
        </p>
        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.skills.slice(0, 3).map((skill) => (
            <span
              key={skill}
              className="rounded-full border border-[var(--line)] px-2 py-0.5 font-mono text-[8.5px] uppercase tracking-[0.08em] text-[var(--muted)]"
            >
              {skill}
            </span>
          ))}
          {hasProjectDemo(project.slug) && (
            <span className="rounded-full border border-[var(--accent)]/30 bg-[var(--accent-wash)] px-2 py-0.5 font-mono text-[8.5px] uppercase tracking-[0.08em] text-[var(--accent-ink)]">
              Interactive demo
            </span>
          )}
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-[var(--line)] pt-3">
          <span className="text-[10.5px] text-[var(--muted)]">{project.role}</span>
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="relative z-20 inline-flex items-center gap-1 text-[10.5px] font-medium text-[var(--muted)] transition-colors hover:text-[var(--accent)]"
            >
              <ExternalLink size={10} /> Live
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}

export function WorkArchive() {
  const [filter, setFilter] = useState(0);
  const reduce = useReducedMotion();
  const visible = useMemo(
    () => projects.filter((project) => filters[filter].match(project)),
    [filter],
  );

  return (
    <div>
      <div className="mb-10 flex flex-wrap items-center gap-2 border-b border-[var(--line)] pb-4 md:mb-14">
        <span className="label mr-2">Filter</span>
        {filters.map((item, index) => (
          <button
            key={item.label}
            type="button"
            onClick={() => setFilter(index)}
            className={cn(
              "rounded-full border px-3.5 py-1.5 text-[11.5px] transition-all duration-300",
              filter === index
                ? "border-[var(--ink)] bg-[var(--ink)] text-[var(--bg)]"
                : "border-[var(--line)] text-[var(--muted)] hover:border-[var(--line-strong)] hover:text-[var(--ink)]",
            )}
            aria-pressed={filter === index}
          >
            {item.label}
          </button>
        ))}
        <span className="ml-auto font-mono text-[9px] uppercase tracking-[0.12em] text-[var(--faint)]">
          {String(visible.length).padStart(2, "0")} projects
        </span>
      </div>

      <motion.div layout className="grid gap-x-6 gap-y-14 md:grid-cols-2 md:gap-y-20">
        <AnimatePresence mode={reduce ? "sync" : "popLayout"} initial={false}>
          {visible.map((project, index) => (
            <ArchiveCard key={project.slug} project={project} index={index} />
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
