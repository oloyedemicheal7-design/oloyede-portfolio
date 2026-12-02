"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Minus, Plus } from "lucide-react";
import { useState } from "react";
import { experience, type Capability } from "@/lib/data";
import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";

const capabilityStyles: Record<Capability, string> = {
  Design: "border-[var(--accent)]/25 bg-[var(--accent-wash)] text-[var(--accent-ink)]",
  Product: "border-[var(--steel)]/30 bg-[var(--steel)]/10 text-[var(--steel)]",
  Engineering: "border-[var(--success)]/25 bg-[var(--success)]/10 text-[var(--success)]",
};

export function ExperienceSection() {
  const [open, setOpen] = useState<string | null>(experience[0]?.company ?? null);
  const reduce = useReducedMotion();

  return (
    <section id="experience" className="section-pad relative scroll-mt-24 border-t border-[var(--line)]">
      <div className="container-x">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <Reveal>
                <p className="kicker accent mb-7">05 — Experience</p>
                <h2 className="editorial-title text-[clamp(2.4rem,4.2vw,4.1rem)]">
                  Six years of
                  <br />
                  <span className="serif text-[var(--muted)]">shipping.</span>
                </h2>
                <p className="mt-6 max-w-sm text-[13.5px] leading-relaxed text-[var(--ink-soft)]">
                  Design, product management and engineering contributions across fintech,
                  banking, enterprise SaaS, HR technology and client websites.
                </p>
                <div className="mt-8 flex flex-wrap gap-2">
                  {(["Product", "Design", "Engineering"] as Capability[]).map((capability) => (
                    <span
                      key={capability}
                      className={cn(
                        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.1em]",
                        capabilityStyles[capability],
                      )}
                    >
                      <span className="h-1 w-1 rounded-full bg-current" />
                      {capability === "Product" ? "Think" : capability === "Design" ? "Design" : "Build"}
                    </span>
                  ))}
                </div>
                <p className="mt-8 border-t border-[var(--line)] pt-5 font-mono text-[9px] uppercase tracking-[0.14em] text-[var(--faint)]">
                  {experience.length} roles · 2020 — present
                </p>
              </Reveal>
            </div>
          </div>

          <div className="lg:col-span-8">
            <div className="timeline">
              {experience.map((item, index) => {
                const isOpen = open === item.company;
                return (
                  <Reveal key={`${item.company}-${item.role}`} delay={index * 0.03}>
                    <div
                      className="timeline-item border-b border-[var(--line)] pb-1"
                      data-open={isOpen}
                      data-current={item.current}
                    >
                      <span className="timeline-node" aria-hidden />
                      <button
                        type="button"
                        onClick={() => setOpen(isOpen ? null : item.company)}
                        className="acc-trigger group py-5 text-left"
                        aria-expanded={isOpen}
                        aria-controls={`experience-panel-${index}`}
                      >
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
                            <span className="font-mono text-[9.5px] uppercase tracking-[0.12em] text-[var(--faint)]">
                              {item.period}
                            </span>
                            {item.current && (
                              <span className="inline-flex items-center gap-1 rounded-full bg-[var(--success)]/10 px-2 py-0.5 font-mono text-[8px] uppercase tracking-[0.1em] text-[var(--success)]">
                                <span className="h-1 w-1 rounded-full bg-[var(--success)]" />
                                Current
                              </span>
                            )}
                          </div>
                          <h3 className="mt-1.5 text-[clamp(1.2rem,2vw,1.6rem)] font-medium tracking-[-0.035em] transition-colors group-hover:text-[var(--accent)]">
                            {item.role}
                          </h3>
                          <p className="mt-1 text-[12px] text-[var(--muted)]">
                            {item.company} · {item.location}
                          </p>
                        </div>
                        <span
                          className={cn(
                            "flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-500",
                            isOpen
                              ? "rotate-180 border-[var(--ink)] bg-[var(--ink)] text-[var(--bg)]"
                              : "border-[var(--line-strong)] text-[var(--muted)] group-hover:border-[var(--ink)] group-hover:text-[var(--ink)]",
                          )}
                        >
                          {isOpen ? <Minus size={13} /> : <Plus size={13} />}
                        </span>
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            id={`experience-panel-${index}`}
                            className="acc-panel"
                            initial={reduce ? false : { height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={reduce ? undefined : { height: 0, opacity: 0 }}
                            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                          >
                            <div className="pb-7 pr-1">
                              <div className="mb-5 flex flex-wrap gap-1.5">
                                {item.capabilities.map((capability) => (
                                  <span
                                    key={capability}
                                    className={cn(
                                      "rounded-full border px-2 py-0.5 font-mono text-[8px] uppercase tracking-[0.1em]",
                                      capabilityStyles[capability],
                                    )}
                                  >
                                    {capability}
                                  </span>
                                ))}
                                <span className="rounded-full border border-[var(--line)] px-2 py-0.5 font-mono text-[8px] uppercase tracking-[0.1em] text-[var(--muted)]">
                                  {item.type}
                                </span>
                              </div>
                              <p className="max-w-2xl text-[13px] leading-relaxed text-[var(--ink-soft)]">
                                {item.summary}
                              </p>
                              <ul className="mt-4 space-y-2.5">
                                {item.highlights.map((highlight) => (
                                  <li
                                    key={highlight}
                                    className="flex max-w-2xl items-start gap-3 text-[12.5px] leading-relaxed text-[var(--ink-soft)]"
                                  >
                                    <span className="mt-[0.5rem] h-1 w-1 shrink-0 rounded-full bg-[var(--accent)]" />
                                    {highlight}
                                  </li>
                                ))}
                              </ul>
                              <div className="mt-6 grid gap-4 border-t border-[var(--line)] pt-4 sm:grid-cols-2">
                                <div>
                                  <p className="label mb-1.5">Projects</p>
                                  <p className="text-[11.5px] leading-relaxed text-[var(--muted)]">
                                    {item.projects.join(" · ")}
                                  </p>
                                </div>
                                {item.stack && (
                                  <div>
                                    <p className="label mb-1.5">Tools & methods</p>
                                    <p className="text-[11.5px] leading-relaxed text-[var(--muted)]">
                                      {item.stack.join(" · ")}
                                    </p>
                                  </div>
                                )}
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </Reveal>
                );
              })}
            </div>
            <Reveal className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="/Oloyede_Micheal_CV_2026.pdf"
                download
                className="inline-flex items-center gap-2 text-[11.5px] font-medium text-[var(--ink-soft)] underline decoration-[var(--line-strong)] underline-offset-4 transition-colors hover:text-[var(--accent)]"
              >
                Download the full CV
              </a>
              <span className="h-3 w-px bg-[var(--line-strong)]" />
              <a
                href="/resume"
                className="inline-flex items-center gap-2 text-[11.5px] font-medium text-[var(--ink-soft)] underline decoration-[var(--line-strong)] underline-offset-4 transition-colors hover:text-[var(--accent)]"
              >
                View the résumé
              </a>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
