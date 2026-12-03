import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Download, FileText } from "lucide-react";
import { RecruiterContent } from "@/components/site/recruiter-content";
import { Reveal, WordsReveal } from "@/components/ui/reveal";
import { profile } from "@/lib/data";

export const metadata: Metadata = {
  title: "Recruiter Mode — 60-second summary",
  description:
    "A 60-second recruiter summary of Oloyede Micheal: verified experience, strongest projects, achievements, skills and CV for product design and AI product roles.",
  alternates: { canonical: "/recruiter" },
};

export default function RecruiterPage() {
  return (
    <div className="pb-20 pt-28 md:pt-36">
      <div className="container-x">
        <Reveal>
          <nav className="mb-8 flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.14em] text-[var(--faint)]">
            <Link href="/" className="transition-colors hover:text-[var(--ink)]">
              Home
            </Link>
            <span>/</span>
            <span className="text-[var(--ink-soft)]">Recruiter mode</span>
          </nav>
        </Reveal>

        <div className="grid gap-8 border-b border-[var(--line)] pb-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <Reveal>
              <p className="kicker accent mb-5">For hiring teams · 60 seconds</p>
            </Reveal>
            <h1 className="editorial-title text-[clamp(3rem,7vw,7rem)]">
              <WordsReveal text="The short version." />
            </h1>
            <Reveal delay={0.08}>
              <p className="mt-5 max-w-xl text-pretty text-[14px] leading-relaxed text-[var(--ink-soft)]">
                Experience, strongest verified work, achievements and the CV — without the scroll.
                Every claim is sourced from the 2026 CV or a case study on this site.
              </p>
            </Reveal>
          </div>
          <div className="flex flex-wrap gap-2 lg:col-span-4 lg:justify-end">
            <a href={profile.cv} download className="btn btn-primary">
              <Download size={13} /> Download CV
            </a>
            <Link href="/resume" className="btn btn-glass">
              <FileText size={13} /> View résumé
            </Link>
          </div>
        </div>

        <div className="mt-10 rounded-3xl border border-[var(--line)] bg-[var(--bg-elev)]/55 p-5 md:p-8">
          <RecruiterContent />
        </div>

        <Reveal className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--line)] pt-5">
          <p className="text-[11px] text-[var(--muted)]">
            Prefer the full record? The résumé has every role, date, education line and tool.
          </p>
          <Link
            href="/resume"
            className="inline-flex items-center gap-2 text-[11px] font-medium transition-colors hover:text-[var(--accent)]"
          >
            Open the full résumé <ArrowUpRight size={12} />
          </Link>
        </Reveal>
      </div>
    </div>
  );
}
