import Link from "next/link";
import { ArrowDown, Clock, Sparkles } from "lucide-react";
import type { Project } from "@/lib/data";
import { hasProjectDemo } from "@/lib/demos";

function getStats(project: Project) {
  for (const section of project.sections) {
    for (const block of section.blocks) {
      if (block.type === "stats") return block.items;
    }
  }
  return [];
}

function getReadTime(project: Project) {
  const words = project.sections
    .flatMap((section) => section.blocks)
    .flatMap((block) => {
      if (block.type === "text") {
        return [...block.paragraphs, ...(block.bullets ?? []), block.note ?? ""];
      }
      if (block.type === "decisions") return block.items.flatMap((item) => [item.title, item.body]);
      return [];
    })
    .join(" ")
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(3, Math.ceil(words / 220));
}

export function ExecutiveSummary({ project }: { project: Project }) {
  const stats = getStats(project);
  const readTime = getReadTime(project);

  return (
    <section
      aria-label="Executive summary"
      className="relative mt-8 overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--bg-elev)]/70"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--line)] px-4 py-3 md:px-6">
        <p className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.14em] text-[var(--accent-ink)]">
          <Sparkles size={11} /> Executive summary · 60-second read
        </p>
        <div className="flex items-center gap-4 font-mono text-[8px] uppercase tracking-[0.1em] text-[var(--faint)]">
          <span className="flex items-center gap-1.5">
            <Clock size={10} /> {readTime} min case study
          </span>
          <span>{project.status}</span>
        </div>
      </div>

      <div className="grid gap-px bg-[var(--line)] md:grid-cols-3">
        <div className="bg-[var(--bg)] p-4 md:p-6">
          <p className="label mb-2">The problem</p>
          <p className="text-[12.5px] leading-relaxed text-[var(--ink-soft)]">{project.problem}</p>
        </div>
        <div className="bg-[var(--bg)] p-4 md:p-6">
          <p className="label mb-2">My role</p>
          <p className="text-[12.5px] leading-relaxed text-[var(--ink-soft)]">{project.role}</p>
          <p className="mt-2 font-mono text-[8px] uppercase tracking-[0.1em] text-[var(--faint)]">
            {project.type} · {project.year}
          </p>
        </div>
        <div className="bg-[var(--bg)] p-4 md:p-6">
          <p className="label mb-2">What I contributed</p>
          <p className="text-[12.5px] leading-relaxed text-[var(--ink-soft)]">{project.summary}</p>
        </div>
      </div>

      {(stats.length > 0 || hasProjectDemo(project.slug)) && (
        <div className="flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-[var(--line)] px-4 py-3 md:px-6">
          {stats.slice(0, 3).map((stat) => (
            <span
              key={`${stat.value}-${stat.label}`}
              className="inline-flex items-center gap-2 font-mono text-[8.5px] uppercase tracking-[0.08em] text-[var(--muted)]"
            >
              <span className="text-[11px] font-medium normal-case tracking-[-0.02em] text-[var(--ink)]">
                {stat.value}
              </span>
              {stat.label}
            </span>
          ))}
          {hasProjectDemo(project.slug) && (
            <Link
              href="#demo"
              className="ml-auto inline-flex items-center gap-1.5 text-[10px] font-medium text-[var(--ink)] transition-colors hover:text-[var(--accent)]"
            >
              Try the interaction <ArrowDown size={11} />
            </Link>
          )}
        </div>
      )}
    </section>
  );
}
