"use client";

import { ArrowUpRight, Briefcase, Sparkles } from "lucide-react";
import { clientLogos } from "@/lib/data";
import { proofAchievements } from "@/lib/verified";
import { useUI } from "@/components/providers/ui-provider";
import { Marquee } from "@/components/ui/marquee";
import { cn } from "@/lib/utils";

export function ProofStrip() {
  const { setRecruiterOpen, setAssistantOpen } = useUI();

  return (
    <section
      aria-label="Verified professional proof"
      className="relative overflow-hidden border-y border-[var(--line)] bg-[var(--bg-elev)]/55"
    >
      <div className="container-x">
        <div className="grid grid-cols-2 border-b border-[var(--line)] lg:grid-cols-4">
          {proofAchievements.map((item, index) => (
            <div
              key={item.label}
              className={cn(
                "px-3 py-5 sm:px-5",
                index % 2 === 1 && "border-l border-[var(--line)]",
                index >= 2 && "border-t border-[var(--line)] lg:border-t-0",
                index === 2 && "lg:border-l",
              )}
            >
              <p className="text-[clamp(1.8rem,3.1vw,3rem)] font-medium tracking-[-0.055em]">
                {item.value}
              </p>
              <p className="mt-1 max-w-[17rem] text-[11px] leading-relaxed text-[var(--ink-soft)]">
                {item.label}
              </p>
              {item.detail && (
                <p className="mt-1 max-w-[17rem] text-[10px] leading-relaxed text-[var(--faint)]">
                  {item.detail}
                </p>
              )}
              <p className="mt-2.5 font-mono text-[7.5px] uppercase tracking-[0.12em] text-[var(--faint)]">
                {item.source}
              </p>
            </div>
          ))}
        </div>

        <div className="flex flex-col gap-4 py-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex min-w-0 flex-1 items-center gap-4">
            <p className="label flex shrink-0 items-center gap-2">
              <span className="h-1 w-1 rounded-full bg-[var(--accent)]" />
              Experience across
            </p>
            <div className="min-w-0 flex-1">
              <Marquee items={clientLogos} compact />
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 lg:shrink-0">
            <button
              type="button"
              onClick={() => setRecruiterOpen(true)}
              className="btn btn-primary group !px-3.5 !py-2.5 text-[10.5px]"
            >
              <Briefcase size={12} />
              Recruiter mode · 60s
              <ArrowUpRight
                size={12}
                className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </button>
            <button
              type="button"
              onClick={() => setAssistantOpen(true)}
              className="btn btn-glass !px-3.5 !py-2.5 text-[10.5px]"
            >
              <Sparkles size={12} className="text-[var(--accent)]" />
              Ask my portfolio
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

