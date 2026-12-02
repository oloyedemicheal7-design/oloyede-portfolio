import type { Metadata } from "next";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, Download, FileText, Mail, MapPin } from "lucide-react";
import { ResumeViewer } from "@/components/site/resume-viewer";
import { Reveal, WordsReveal } from "@/components/ui/reveal";
import { profile, education, certifications } from "@/lib/data";
import { Action } from "@/components/ui/action";

export const metadata: Metadata = {
  title: "Résumé — Product Designer & AI Product Engineer",
  description:
    "View or download the professional CV of Oloyede Micheal: product design, product management and product engineering experience across fintech, banking and enterprise software.",
  alternates: { canonical: "/resume" },
};

export default function ResumePage() {
  return (
    <div className="pb-20 pt-28 md:pt-36">
      <div className="container-x">
        <Reveal>
          <nav className="mb-8 flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.14em] text-[var(--faint)]">
            <Link href="/" className="transition-colors hover:text-[var(--ink)]">
              Home
            </Link>
            <span>/</span>
            <span className="text-[var(--ink-soft)]">Résumé</span>
          </nav>
        </Reveal>

        <div className="grid gap-10 border-b border-[var(--line)] pb-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Reveal>
              <p className="kicker accent mb-6">The professional record — 2026</p>
            </Reveal>
            <h1 className="editorial-title text-[clamp(3.4rem,8vw,8.4rem)]">
              <WordsReveal text="Résumé." />
            </h1>
            <Reveal delay={0.1}>
              <p className="mt-5 max-w-xl text-pretty text-[14.5px] leading-relaxed text-[var(--ink-soft)]">
                Six years across product and brand design, with hands-on product management and
                AI-assisted engineering. The full record, without the embellishment.
              </p>
            </Reveal>
          </div>
          <div className="flex flex-wrap gap-2 lg:col-span-5 lg:justify-end">
            <Action href="#preview" variant="primary" arrow="right">
              View Résumé
            </Action>
            <Action href={profile.cv} variant="glass" download arrow="download">
              Download CV
            </Action>
          </div>
        </div>

        <div id="preview" className="scroll-mt-28 grid gap-12 pt-12 lg:grid-cols-12 lg:gap-14">
          <div className="order-2 lg:order-1 lg:col-span-3">
            <div className="lg:sticky lg:top-28">
              <Reveal>
                <p className="label mb-4">Contact</p>
                <div className="space-y-3">
                  <a
                    href={`mailto:${profile.email}`}
                    className="flex items-center gap-2 text-[12px] text-[var(--ink-soft)] transition-colors hover:text-[var(--accent)]"
                  >
                    <Mail size={12} className="text-[var(--muted)]" /> {profile.email}
                  </a>
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-[12px] text-[var(--ink-soft)] transition-colors hover:text-[var(--accent)]"
                  >
                    <ArrowUpRight size={12} className="text-[var(--muted)]" /> LinkedIn
                  </a>
                  <p className="flex items-center gap-2 text-[12px] text-[var(--muted)]">
                    <MapPin size={12} /> Lagos, Nigeria
                  </p>
                </div>

                <p className="label mb-4 mt-8">Education</p>
                <div className="space-y-3">
                  {education.map((item) => (
                    <div key={item.title}>
                      <p className="text-[11.5px] leading-snug text-[var(--ink-soft)]">{item.title}</p>
                      <p className="mt-0.5 font-mono text-[8px] uppercase tracking-[0.12em] text-[var(--faint)]">
                        {item.year}
                      </p>
                    </div>
                  ))}
                </div>

                <p className="label mb-4 mt-8">Development</p>
                <ul className="space-y-2">
                  {certifications.map((cert) => (
                    <li key={cert} className="flex items-start gap-2 text-[10.5px] leading-relaxed text-[var(--muted)]">
                      <span className="mt-[0.4rem] h-1 w-1 shrink-0 rounded-full bg-[var(--accent)]" />
                      {cert}
                    </li>
                  ))}
                </ul>

                <div className="mt-8 flex items-center gap-2 border-t border-[var(--line)] pt-5 text-[10.5px] leading-relaxed text-[var(--muted)]">
                  <FileText size={13} className="shrink-0 text-[var(--accent)]" />
                  The PDF is the source of truth. This preview mirrors it page for page.
                </div>

                <a
                  href={profile.cv}
                  download
                  className="group mt-5 inline-flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.12em] text-[var(--ink)] transition-colors hover:text-[var(--accent)]"
                >
                  <Download size={11} />
                  Download PDF
                </a>
              </Reveal>
            </div>
          </div>

          <div className="order-1 lg:order-2 lg:col-span-9">
            <Reveal>
              <ResumeViewer />
            </Reveal>
            <Reveal className="mt-8 flex items-center justify-between gap-4 border-t border-[var(--line)] pt-5">
              <p className="font-mono text-[9px] uppercase tracking-[0.12em] text-[var(--faint)]">
                Oloyede Micheal Oluwasegun · Professional CV
              </p>
              <a
                href="#preview"
                className="flex items-center gap-2 text-[10px] text-[var(--muted)] transition-colors hover:text-[var(--ink)]"
              >
                Back to preview <ArrowDown size={11} className="rotate-180" />
              </a>
            </Reveal>
          </div>
        </div>
      </div>
    </div>
  );
}
