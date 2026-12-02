import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, ExternalLink, FlaskConical } from "lucide-react";
import { LabSection } from "@/components/sections/lab";
import { labProjects } from "@/lib/data";
import { Reveal, WordsReveal } from "@/components/ui/reveal";
import { StatusPill } from "@/components/ui/status";

export const metadata: Metadata = {
  title: "The Lab — AI experiments, prototypes and products in progress",
  description:
    "The Lab is where Oloyede Micheal tests AI agents, lending tools, companion experiments and startup ideas. Honest status labels and working demos where they exist.",
  alternates: { canonical: "/lab" },
};

export default function LabPage() {
  return (
    <div className="pt-28 md:pt-36">
      <div className="container-x">
        <Reveal>
          <nav className="mb-8 flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.14em] text-[var(--faint)]">
            <Link href="/" className="transition-colors hover:text-[var(--ink)]">
              Home
            </Link>
            <span>/</span>
            <span className="text-[var(--ink-soft)]">The Lab</span>
          </nav>
        </Reveal>

        <div className="grid gap-10 border-b border-[var(--line)] pb-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <Reveal>
              <p className="kicker accent mb-6">The Lab — experiments and products in progress</p>
            </Reveal>
            <h1 className="editorial-title text-[clamp(3.2rem,8vw,8.5rem)]">
              <WordsReveal text="Curiosity," />
              <br />
              <span className="serif text-[var(--muted)]">with a build.</span>
            </h1>
          </div>
          <div className="lg:col-span-4">
            <Reveal delay={0.1}>
              <p className="max-w-sm text-pretty text-[14px] leading-relaxed text-[var(--ink-soft)] lg:ml-auto">
                Some of these are live. Some are prototypes. Some are a question I could not leave
                alone. The status is part of the work — nothing here is dressed up as a finished
                product.
              </p>
            </Reveal>
          </div>
        </div>
      </div>

      <LabSection full />

      <div className="container-x pb-24">
        <div className="border-t border-[var(--line)] pt-10">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="kicker accent mb-3">Field notes</p>
              <h2 className="editorial-title text-[clamp(2rem,3.6vw,3.4rem)]">
                What each experiment is asking.
              </h2>
            </div>
            <p className="max-w-sm text-[12px] leading-relaxed text-[var(--muted)]">
              Prototypes remain prototypes until they earn the word product. Where a working demo
              exists, it is linked.
            </p>
          </div>

          <div className="divide-y divide-[var(--line)] border-y border-[var(--line)]">
            {labProjects.map((project, index) => (
              <Reveal key={project.slug}>
                <div className="grid gap-5 py-7 md:grid-cols-12 md:gap-8">
                  <div className="flex items-baseline gap-4 md:col-span-3">
                    <span className="font-mono text-[9px] tracking-[0.12em] text-[var(--faint)]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="text-[clamp(1.25rem,2vw,1.7rem)] font-medium tracking-[-0.04em]">
                        {project.name}
                      </h3>
                      <p className="mt-1 text-[11px] text-[var(--muted)]">{project.category}</p>
                    </div>
                  </div>
                  <div className="md:col-span-6">
                    <p className="max-w-xl text-[13px] leading-relaxed text-[var(--ink-soft)]">
                      {project.description}
                    </p>
                    <p className="mt-2 text-[10.5px] italic leading-relaxed text-[var(--faint)]">
                      {project.disclaimer}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-start gap-3 md:col-span-3 md:justify-end">
                    <StatusPill status={project.status} />
                    {project.href ? (
                      <a
                        href={project.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[10.5px] font-medium text-[var(--muted)] transition-colors hover:text-[var(--accent)]"
                      >
                        Open <ExternalLink size={10} />
                      </a>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-[10.5px] text-[var(--faint)]">
                        No public demo <ArrowUpRight size={10} />
                      </span>
                    )}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-10 flex flex-wrap items-center justify-between gap-5 rounded-2xl border border-[var(--line)] bg-[var(--bg-elev)] p-6">
            <div className="flex items-start gap-3">
              <span className="mt-0.5 flex h-8 w-8 items-center justify-center rounded-full bg-[var(--accent-wash)] text-[var(--accent)]">
                <FlaskConical size={15} />
              </span>
              <div>
                <p className="text-[12.5px] font-medium">Have an experiment worth building?</p>
                <p className="mt-1 max-w-md text-[11.5px] leading-relaxed text-[var(--muted)]">
                  I&apos;m always interested in a hard problem, an odd idea or a prototype that
                  needs to become a product.
                </p>
              </div>
            </div>
            <Link href="/#contact" className="btn btn-primary group">
              Get in touch
              <ArrowUpRight size={14} />
            </Link>
          </Reveal>
        </div>
      </div>
    </div>
  );
}
