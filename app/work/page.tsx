import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { WorkArchive } from "@/components/sections/work-archive";
import { Reveal, WordsReveal } from "@/components/ui/reveal";
import { Action } from "@/components/ui/action";
import { moreWork, projects } from "@/lib/data";

export const metadata: Metadata = {
  title: "Work — Product design, fintech and enterprise platforms",
  description:
    "Selected product design and product engineering work by Oloyede Micheal: digital lending, corporate banking, ITSM, HR technology, reporting and live brand websites.",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  return (
    <div className="pb-20 pt-28 md:pt-36">
      <div className="container-x">
        <Reveal>
          <nav className="mb-8 flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.14em] text-[var(--faint)]">
            <Link href="/" className="transition-colors hover:text-[var(--ink)]">
              Home
            </Link>
            <span>/</span>
            <span className="text-[var(--ink-soft)]">Work</span>
          </nav>
        </Reveal>

        <div className="grid gap-10 border-b border-[var(--line)] pb-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <Reveal>
              <p className="kicker accent mb-6">Selected work — 2020 to now</p>
            </Reveal>
            <h1 className="editorial-title text-[clamp(3.2rem,8vw,8.5rem)]">
              <WordsReveal text="Work that had to" />
              <br />
              <span className="serif text-[var(--muted)]">ship.</span>
            </h1>
          </div>
          <div className="lg:col-span-4">
            <Reveal delay={0.1}>
              <p className="max-w-sm text-pretty text-[14px] leading-relaxed text-[var(--ink-soft)] lg:ml-auto">
                Digital lending, core banking, service management, HR platforms and live brand
                websites. Every project below is real work, with the role and status stated
                plainly.
              </p>
              <div className="mt-6 flex flex-wrap gap-2 lg:justify-end">
                <span className="rounded-full border border-[var(--line)] px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.1em] text-[var(--muted)]">
                  {projects.length} projects
                </span>
                <span className="rounded-full border border-[var(--line)] px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.1em] text-[var(--muted)]">
                  Design · Product · Build
                </span>
              </div>
            </Reveal>
          </div>
        </div>

        <div className="pt-12">
          <WorkArchive />
        </div>

        <Reveal className="mt-20 border-t border-[var(--line)] pt-8">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="label mb-2">Also in the archive</p>
              <h2 className="text-[clamp(1.4rem,2.4vw,2rem)] font-medium tracking-[-0.04em]">
                Earlier products and interfaces.
              </h2>
            </div>
            <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-[var(--faint)]">
              Additional selected work
            </span>
          </div>
          <div className="divide-y divide-[var(--line)] border-y border-[var(--line)]">
            {moreWork
              .filter((item) => item.slug !== "hideout-barber")
              .map((item) => (
                <div
                  key={item.slug}
                  className="grid gap-3 py-5 md:grid-cols-12 md:items-center"
                >
                  <div className="md:col-span-4">
                    <p className="text-[14px] font-medium tracking-[-0.02em]">{item.title}</p>
                    <p className="mt-1 text-[11px] text-[var(--muted)]">{item.subtitle}</p>
                  </div>
                  <div className="flex flex-wrap gap-x-6 gap-y-1 text-[11px] text-[var(--muted)] md:col-span-4">
                    <span>{item.industry}</span>
                    <span>{item.role}</span>
                  </div>
                  <div className="flex items-center justify-between gap-4 md:col-span-4 md:justify-end">
                    <span className="font-mono text-[9px] tracking-[0.1em] text-[var(--faint)]">
                      {item.year}
                    </span>
                    {item.href ? (
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[10.5px] font-medium transition-colors hover:text-[var(--accent)]"
                      >
                        Open live <ArrowUpRight size={11} />
                      </a>
                    ) : (
                      <span className="text-[10px] text-[var(--faint)]">Selected work</span>
                    )}
                  </div>
                </div>
              ))}
          </div>
        </Reveal>

        <Reveal className="mt-24 grid gap-8 rounded-3xl border border-[var(--line)] bg-[var(--bg-elev)] p-8 md:grid-cols-12 md:items-center md:p-12">
          <div className="md:col-span-8">
            <p className="label mb-3">Not everything lives on a case study page</p>
            <h2 className="editorial-title text-[clamp(2rem,4vw,3.6rem)]">
              The experiments are in <span className="serif text-[var(--muted)]">The Lab.</span>
            </h2>
            <p className="mt-3 max-w-lg text-[13px] leading-relaxed text-[var(--muted)]">
              AI agents, lending prototypes and products in progress. Honest status labels, working
              demos where they exist.
            </p>
          </div>
          <div className="flex flex-wrap gap-2 md:col-span-4 md:justify-end">
            <Action href="/lab" variant="primary" arrow="right">
              Enter The Lab
            </Action>
            <Link
              href="/#contact"
              className="btn btn-outline group"
            >
              Contact
              <ArrowUpRight size={14} />
            </Link>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
