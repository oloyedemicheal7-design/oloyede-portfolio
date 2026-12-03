import Image from "next/image";
import Link from "next/link";
import { ArrowDownRight, ArrowUpRight, MapPin } from "lucide-react";
import {
  certifications,
  education,
  profile,
  skillGroups,
  tools,
} from "@/lib/data";
import { Action } from "@/components/ui/action";
import { Reveal } from "@/components/ui/reveal";
import { Parallax } from "@/components/ui/parallax";

export function AboutSection() {
  return (
    <section id="about" className="section-pad relative scroll-mt-24 overflow-hidden">
      <div className="container-x">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6 border-b border-[var(--line)] pb-6 md:mb-20">
          <Reveal>
            <p className="kicker accent">03 — About</p>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="max-w-md text-right text-[12px] leading-relaxed text-[var(--muted)]">
              A designer who learned to write requirements, run UAT and ship the interface.
            </p>
          </Reveal>
        </div>

        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <Reveal>
                <Parallax distance={12}>
                <div className="relative mx-auto max-w-[460px] lg:mx-0">
                  <div className="relative overflow-hidden rounded-[0.4rem_0.4rem_10rem_0.4rem] border border-[var(--line)] bg-[var(--bg-deep)]">
                    <div className="relative aspect-[4/5]">
                      <Image
                        src="/profile.jpg"
                        alt="Portrait of Oloyede Micheal"
                        fill
                        sizes="(max-width: 1024px) 92vw, 38vw"
                        className="object-cover object-[50%_18%] saturate-[0.94]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
                    </div>
                    <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-3">
                      <div className="glass rounded-xl px-3.5 py-2.5">
                        <p className="font-mono text-[8px] uppercase tracking-[0.16em] text-white/60">
                          Based in
                        </p>
                        <p className="flex items-center gap-1.5 text-[12px] font-medium text-white">
                          <MapPin size={11} /> Lagos, Nigeria
                        </p>
                      </div>
                      <span className="glass rounded-full px-3 py-2 font-mono text-[8px] uppercase tracking-[0.14em] text-white/80">
                        WAT / GMT+1
                      </span>
                    </div>
                  </div>

                  <div className="glass absolute -right-3 top-8 hidden rounded-2xl px-4 py-3 sm:block">
                    <p className="font-mono text-[8px] uppercase tracking-[0.14em] text-[var(--muted)]">
                      Currently
                    </p>
                    <p className="mt-1 text-[12px] font-medium">Senior Product Designer</p>
                    <p className="text-[10px] text-[var(--muted)]">Gozade · Contract</p>
                  </div>

                  <div className="absolute -bottom-5 -left-4 hidden rotate-[-3deg] items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--bg)] px-4 py-2 shadow-[var(--shadow-soft)] sm:flex">
                    <span className="accent-dot" />
                    <span className="text-[10.5px] text-[var(--ink-soft)]">
                      Available for ambitious work
                    </span>
                  </div>
                </div>
                </Parallax>
              </Reveal>

              <Reveal delay={0.12} className="mt-10 flex flex-wrap gap-2">
                <Action href="/resume" variant="primary" arrow="right" className="btn-lg">
                  View Résumé
                </Action>
                <Action
                  href={profile.cv}
                  variant="glass"
                  download
                  arrow="download"
                  className="btn-lg"
                  ariaLabel="Download Oloyede Micheal's CV as PDF"
                >
                  Download CV
                </Action>
              </Reveal>
            </div>
          </div>

          <div className="lg:col-span-7">
            <Reveal>
              <h2 className="editorial-title text-[clamp(2.4rem,4.6vw,4.6rem)]">
                I started in brand.
                <br />
                I learned to think in{" "}
                <span className="serif text-[var(--muted)]">systems.</span>
              </h2>
            </Reveal>

            <div className="mt-8 max-w-2xl">
              <Reveal delay={0.08}>
                <p className="text-[14.5px] leading-[1.75] text-[var(--ink-soft)]">
                  I began in brand and visual design, then moved into product because I became
                  more interested in why a screen exists than how it looks.
                </p>
                <p className="mt-4 text-[14.5px] leading-[1.75] text-[var(--ink-soft)]">
                  At Sterling Bank and Bazara Tech I worked across lending, corporate banking,
                  ITSM, reporting and HR platforms — regulated systems where clarity is
                  functional and a bad handoff has consequences.
                </p>
                <p className="mt-4 text-[14.5px] leading-[1.75] text-[var(--ink-soft)]">
                  That work pulled me into product management — PRDs, prioritisation, UAT — and
                  then into engineering: working prototypes and shipped interfaces with Next.js,
                  React and AI-assisted development. Today I do all three.
                </p>
              </Reveal>
            </div>

            <div className="mt-12 grid gap-10 border-t border-[var(--line)] pt-8 md:grid-cols-2">
              <div>
                <h3 className="label mb-4">Skills & practice</h3>
                <div className="space-y-4">
                  {skillGroups.map((group) => (
                    <div key={group.title}>
                      <p className="mb-2 text-[12px] font-medium">{group.title}</p>
                      <div className="flex flex-wrap gap-1.5">
                        {group.items.slice(0, 4).map((item) => (
                          <span
                            key={item}
                            className="rounded-full border border-[var(--line)] px-2.5 py-1 text-[10.5px] text-[var(--muted)]"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="label mb-4">Education & development</h3>
                <div className="space-y-4">
                  {education.map((item) => (
                    <div key={item.title} className="flex items-start justify-between gap-4">
                      <p className="text-[12px] leading-snug text-[var(--ink-soft)]">{item.title}</p>
                      <span className="font-mono text-[9px] text-[var(--faint)]">{item.year}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-6 flex flex-wrap gap-1.5">
                  {certifications.slice(0, 4).map((cert) => (
                    <span
                      key={cert}
                      className="rounded-full bg-[var(--accent-wash)] px-2.5 py-1 text-[10px] text-[var(--accent-ink)]"
                    >
                      {cert}
                    </span>
                  ))}
                </div>

                <h3 className="label mb-3 mt-8">Tools</h3>
                <p className="text-[11.5px] leading-[1.9] text-[var(--muted)]">
                  {tools.join(" · ")}
                </p>
              </div>
            </div>

            <Reveal className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--line)] pt-4">
              <p className="text-[11px] leading-relaxed text-[var(--muted)]">
                The Lab is where the same curiosity becomes prototypes.
              </p>
              <Link
                href="/lab"
                className="group inline-flex items-center gap-2 text-[11px] font-medium transition-colors hover:text-[var(--accent)]"
              >
                Visit the Lab
                <ArrowUpRight
                  size={12}
                  className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </Link>
            </Reveal>

            <Reveal className="mt-8">
              <Link
                href="#experience"
                className="group inline-flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--muted)] transition-colors hover:text-[var(--accent)]"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--line)] transition-colors group-hover:border-[var(--accent)]">
                  <ArrowDownRight size={13} />
                </span>
                The full experience
              </Link>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
