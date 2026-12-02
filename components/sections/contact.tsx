"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Copy, Download, Mail } from "lucide-react";
import { profile } from "@/lib/data";
import { useUI } from "@/components/providers/ui-provider";
import { Reveal, WordsReveal } from "@/components/ui/reveal";
import { Magnetic } from "@/components/ui/magnetic";
import { formatTime } from "@/lib/utils";

export function ContactSection() {
  const { copyEmail } = useUI();
  const [time, setTime] = useState("");

  useEffect(() => {
    const update = () => setTime(formatTime(new Date(), profile.timeZone));
    update();
    const interval = window.setInterval(update, 30_000);
    return () => window.clearInterval(interval);
  }, []);

  return (
    <section
      id="contact"
      className="relative scroll-mt-24 overflow-hidden border-t border-[var(--line)] bg-[var(--bg-deep)]"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-70"
        style={{
          backgroundImage:
            "linear-gradient(var(--line-soft) 1px, transparent 1px), linear-gradient(90deg, var(--line-soft) 1px, transparent 1px)",
          backgroundSize: "12.5% 120px",
          maskImage: "radial-gradient(80% 80% at 50% 25%, #000 10%, transparent 100%)",
        }}
      />
      <div className="container-x relative pb-16 pt-20 md:pb-24 md:pt-28">
        <div className="flex flex-wrap items-center justify-between gap-5 border-b border-[var(--line)] pb-6">
          <Reveal>
            <p className="kicker accent">06 — Contact</p>
          </Reveal>
          <Reveal delay={0.06}>
            <p className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.14em] text-[var(--muted)]">
              <span className="accent-dot" />
              {profile.available}
            </p>
          </Reveal>
        </div>

        <div className="grid gap-12 pt-12 lg:grid-cols-12 lg:gap-10 lg:pt-16">
          <div className="lg:col-span-8">
            <h2 className="display text-[clamp(3.2rem,7.4vw,8.2rem)]">
              <WordsReveal text="Have something" />
              <br />
              <span className="serif text-[var(--muted)]">ambitious</span> in mind?
            </h2>
            <Reveal delay={0.12}>
              <p className="mt-8 max-w-xl text-pretty text-[15px] leading-[1.75] text-[var(--ink-soft)]">
                I&apos;m open to senior product design roles, AI product work and collaborations
                with teams building ambitious things across fintech, enterprise and beyond. If
                the problem is complex and the standard is high, I&apos;d like to hear about it.
              </p>
            </Reveal>

            <Reveal delay={0.18} className="mt-10 flex flex-wrap items-center gap-3">
              <Magnetic>
                <a
                  href={`mailto:${profile.email}?subject=Let%27s%20build%20something`}
                  className="btn btn-primary btn-lg group"
                  data-cursor="Email"
                >
                  Start a conversation
                  <ArrowUpRight
                    size={16}
                    className="transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </a>
              </Magnetic>
              <button
                type="button"
                onClick={() => void copyEmail()}
                className="btn btn-glass btn-lg group"
                data-cursor="Copy"
              >
                <Copy size={14} className="text-[var(--muted)]" />
                Copy email
              </button>
              <a
                href={profile.cv}
                download
                className="group inline-flex items-center gap-2 px-2 py-3 text-[12px] font-medium text-[var(--muted)] transition-colors hover:text-[var(--accent)]"
              >
                <Download size={13} /> Download CV
              </a>
            </Reveal>

            <Reveal delay={0.22} className="mt-12 grid gap-6 border-t border-[var(--line)] pt-6 sm:grid-cols-3">
              <div>
                <p className="label mb-2">Email</p>
                <a
                  href={`mailto:${profile.email}`}
                  className="link-underline text-[12.5px] text-[var(--ink-soft)]"
                >
                  {profile.email}
                </a>
              </div>
              <div>
                <p className="label mb-2">LinkedIn</p>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-underline inline-flex items-center gap-1 text-[12.5px] text-[var(--ink-soft)]"
                >
                  Oloyede Micheal <ArrowUpRight size={11} />
                </a>
              </div>
              <div>
                <p className="label mb-2">Local time</p>
                <p className="font-mono text-[12.5px] text-[var(--ink-soft)]">
                  {time || "—:—"} <span className="text-[var(--muted)]">WAT</span>
                </p>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-4">
            <Reveal delay={0.18}>
              <div className="relative mx-auto aspect-square w-full max-w-[380px] lg:ml-auto">
                <div
                  aria-hidden
                  className="absolute inset-[8%] animate-[float-slow_9s_ease-in-out_infinite] rounded-full"
                  style={{
                    background:
                      "radial-gradient(circle at 32% 28%, rgba(255,255,255,.95), transparent 22%), radial-gradient(circle at 68% 70%, var(--accent-soft), transparent 40%), radial-gradient(circle at 30% 78%, #11151c, transparent 58%), linear-gradient(145deg,#f2efe6,#7c8a9d 50%,#101216)",
                    boxShadow:
                      "inset -20px -26px 70px rgba(0,0,0,.5), inset 20px 24px 60px rgba(255,255,255,.35), 0 50px 120px rgba(0,0,0,.35)",
                  }}
                />
                <div className="absolute inset-[2%] animate-[spin_28s_linear_infinite] rounded-full border border-[var(--line)]" />
                <div className="absolute inset-[-1%] animate-[spin_44s_linear_infinite_reverse] rounded-full border border-dashed border-[var(--line)]" />
                <div className="glass absolute bottom-4 left-0 rounded-full px-4 py-2.5">
                  <p className="font-mono text-[8px] uppercase tracking-[0.15em] text-[var(--muted)]">
                    Lagos, Nigeria
                  </p>
                  <p className="text-[11px] font-medium">{time || "—:—"} WAT</p>
                </div>
                <div className="glass absolute right-0 top-6 rounded-full px-3.5 py-2">
                  <p className="flex items-center gap-1.5 font-mono text-[8px] uppercase tracking-[0.12em] text-[var(--ink-soft)]">
                    <Mail size={10} className="text-[var(--accent)]" /> Open inbox
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.24}>
              <div className="mt-8 border-t border-[var(--line)] pt-5 text-[11px] leading-relaxed text-[var(--muted)]">
                <p>
                  Prefer a quick read? The résumé has the full professional record, education and
                  toolset.
                </p>
                <a
                  href="/resume"
                  className="mt-3 inline-flex items-center gap-1.5 font-medium text-[var(--ink)] transition-colors hover:text-[var(--accent)]"
                >
                  Open résumé <ArrowUpRight size={12} />
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
