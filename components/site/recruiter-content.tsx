"use client";

import Link from "next/link";
import {
  ArrowUpRight,
  Briefcase,
  Check,
  Copy,
  FileText,
  MapPin,
  Sparkles,
} from "lucide-react";
import { profile } from "@/lib/data";
import {
  recruiterProfile,
  recruiterProjects,
  verifiedAchievements,
} from "@/lib/verified";
import { useUI } from "@/components/providers/ui-provider";
import { Action } from "@/components/ui/action";

function ProjectProof({ slug }: { slug: string }) {
  const project = recruiterProjects.find((item) => item.slug === slug);
  if (!project) return null;
  const stats = project.sections
    .flatMap((section) => section.blocks)
    .find((block) => block.type === "stats");

  return (
    <Link
      href={`/work/${project.slug}`}
      className="group relative flex flex-col gap-3 border-t border-[var(--line)] py-5 first:border-t-0 first:pt-0"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="label mb-1">{project.industry}</p>
          <h3 className="text-[clamp(1.1rem,1.7vw,1.45rem)] font-medium tracking-[-0.035em] transition-colors group-hover:text-[var(--accent)]">
            {project.shortTitle}
          </h3>
          <p className="mt-1 text-[11px] text-[var(--muted)]">
            {project.role} · {project.year}
          </p>
        </div>
        <span className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[var(--line)] text-[var(--muted)] transition-all duration-500 group-hover:border-[var(--accent)] group-hover:bg-[var(--accent)] group-hover:text-white">
          <ArrowUpRight size={13} />
        </span>
      </div>
      <p className="max-w-xl text-[12px] leading-relaxed text-[var(--ink-soft)]">
        {project.summary}
      </p>
      {stats?.type === "stats" && (
        <div className="flex flex-wrap gap-1.5">
          {stats.items.slice(0, 3).map((item) => (
            <span
              key={`${item.value}-${item.label}`}
              className="rounded-full border border-[var(--line)] bg-[var(--bg-elev)]/70 px-2.5 py-1 font-mono text-[8.5px] uppercase tracking-[0.08em] text-[var(--muted)]"
            >
              {item.value} · {item.label}
            </span>
          ))}
        </div>
      )}
    </Link>
  );
}

export function RecruiterContent({ compact = false }: { compact?: boolean }) {
  const { copyEmail, setRecruiterOpen } = useUI();

  return (
    <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
      <aside className="lg:col-span-4">
        <div className="lg:sticky lg:top-6">
          <p className="kicker accent mb-4">60-second recruiter view</p>
          <h2 className="editorial-title text-[clamp(2rem,3.4vw,3.2rem)]">
            {recruiterProfile.name}
          </h2>
          <p className="mt-2 text-[13px] font-medium text-[var(--ink-soft)]">
            {recruiterProfile.role}
          </p>
          <p className="mt-4 flex items-center gap-2 text-[11px] text-[var(--muted)]">
            <MapPin size={11} /> {recruiterProfile.location}
            <span className="h-3 w-px bg-[var(--line-strong)]" />
            <span className="flex items-center gap-1.5">
              <span className="h-1 w-1 rounded-full bg-[var(--success)]" />
              {profile.available}
            </span>
          </p>

          <dl className="mt-6 grid grid-cols-2 gap-x-4 gap-y-4 border-t border-[var(--line)] pt-5">
            <div>
              <dt className="label mb-1">Experience</dt>
              <dd className="text-[12px] text-[var(--ink-soft)]">{recruiterProfile.experience}</dd>
            </div>
            <div>
              <dt className="label mb-1">Currently</dt>
              <dd className="text-[12px] text-[var(--ink-soft)]">{recruiterProfile.current}</dd>
            </div>
            <div className="col-span-2">
              <dt className="label mb-1">Focus</dt>
              <dd className="text-[12px] text-[var(--ink-soft)]">{recruiterProfile.focus}</dd>
            </div>
          </dl>

          <div className="mt-6 flex flex-wrap gap-2">
            <Action href="/resume" variant="primary" arrow="right" onClick={() => setRecruiterOpen(false)}>
              View Résumé
            </Action>
            <Action href={profile.cv} variant="glass" download arrow="download">
              Download CV
            </Action>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => void copyEmail()}
              className="inline-flex items-center gap-1.5 text-[10.5px] text-[var(--muted)] transition-colors hover:text-[var(--ink)]"
            >
              <Copy size={11} /> Copy email
            </button>
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-1.5 text-[10.5px] text-[var(--muted)] transition-colors hover:text-[var(--ink)]"
            >
              <FileText size={11} /> {profile.email}
            </a>
          </div>

          {compact && (
            <Link
              href="/recruiter"
              onClick={() => setRecruiterOpen(false)}
              className="mt-5 inline-flex items-center gap-1.5 text-[10.5px] font-medium text-[var(--ink)] transition-colors hover:text-[var(--accent)]"
            >
              Open full recruiter page <ArrowUpRight size={12} />
            </Link>
          )}
        </div>
      </aside>

      <div className="lg:col-span-8">
        <div className="rounded-2xl border border-[var(--line)] bg-[var(--bg-elev)]/60 p-5 md:p-6">
          <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="label mb-1">Strongest verified work</p>
              <h3 className="text-[13px] font-medium">Three projects that show the range.</h3>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--success)]/25 bg-[var(--success)]/8 px-2.5 py-1 font-mono text-[8px] uppercase tracking-[0.1em] text-[var(--success)]"><Check size={9} /> Verified</span>
          </div>
          <div className="space-y-0">
            {recruiterProjects.map((project) => (
              <ProjectProof key={project.slug} slug={project.slug} />
            ))}
          </div>
        </div>

        <div className="mt-5 grid gap-5 md:grid-cols-2">
          <div className="rounded-2xl border border-[var(--line)] p-5">
            <div className="mb-4 flex items-center gap-2">
              <Sparkles size={13} className="text-[var(--accent)]" />
              <p className="label">Verified achievements</p>
            </div>
            <ul className="space-y-3">
              {verifiedAchievements.slice(0, 4).map((item) => (
                <li key={item.label} className="flex items-start gap-2.5">
                  <Check size={12} className="mt-0.5 shrink-0 text-[var(--success)]" />
                  <div>
                    <p className="text-[11.5px] leading-relaxed text-[var(--ink-soft)]">
                      <span className="font-medium text-[var(--ink)]">{item.value}</span>{" "}
                      {item.label}
                      {item.detail ? ` — ${item.detail}` : ""}.
                    </p>
                    <p className="mt-0.5 font-mono text-[8px] uppercase tracking-[0.08em] text-[var(--faint)]">
                      {item.source}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-[var(--line)] p-5">
            <div className="mb-4 flex items-center gap-2">
              <Briefcase size={13} className="text-[var(--accent)]" />
              <p className="label">Best fit</p>
            </div>
            <ul className="space-y-2.5">
              {recruiterProfile.bestFit.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2 text-[11.5px] text-[var(--ink-soft)]"
                >
                  <span className="h-1 w-1 rounded-full bg-[var(--accent)]" />
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-5 border-t border-[var(--line)] pt-4">
              <p className="label mb-2">Next step</p>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/#contact"
                  onClick={() => setRecruiterOpen(false)}
                  className="inline-flex items-center gap-1.5 text-[10.5px] font-medium transition-colors hover:text-[var(--accent)]"
                >
                  Start a conversation <ArrowUpRight size={11} />
                </Link>
                <Link
                  href="/work"
                  onClick={() => setRecruiterOpen(false)}
                  className="inline-flex items-center gap-1.5 text-[10.5px] font-medium transition-colors hover:text-[var(--accent)]"
                >
                  Browse all work <ArrowUpRight size={11} />
                </Link>
              </div>
            </div>
          </div>
        </div>

        <p className="mt-4 text-[10px] leading-relaxed text-[var(--faint)]">
          Every item above is sourced from the 2026 CV or a case study on this site. No invented
          clients, testimonials or business outcomes.
        </p>
      </div>
    </div>
  );
}
