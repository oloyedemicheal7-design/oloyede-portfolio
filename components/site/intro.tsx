"use client";

import { useEffect, useState } from "react";

export function Intro() {
  const [mounted, setMounted] = useState(true);

  useEffect(() => {
    const root = document.documentElement;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || root.classList.contains("intro-seen")) {
      root.classList.remove("om-first");
      // eslint-disable-next-line react-hooks/set-state-in-effect -- session state is only available after mount
      setMounted(false);
      return;
    }
    root.style.overflow = "hidden";
    const timer = window.setTimeout(() => {
      root.classList.add("intro-seen");
      root.classList.remove("om-first");
      setMounted(false);
      root.style.overflow = "";
    }, 1880);

    return () => {
      window.clearTimeout(timer);
      root.style.overflow = "";
    };
  }, []);

  if (!mounted) return null;

  return (
    <div className="intro-root" aria-hidden="true">
      <div className="intro-grid" />
      <noscript>
        <style>{`.intro-root{display:none!important}`}</style>
      </noscript>

      <div className="absolute inset-x-0 top-0 flex items-center justify-between px-5 py-5 md:px-10 md:py-8">
        <span className="label">Portfolio / 2026</span>
        <span className="label hidden sm:block">Lagos, Nigeria</span>
      </div>

      <div className="relative flex flex-col items-center px-5 text-center">
        <div className="intro-mono glass flex h-20 w-20 items-center justify-center rounded-[1.4rem] md:h-24 md:w-24">
          <span className="display text-3xl tracking-[-0.08em] md:text-4xl">
            OM<span className="text-[var(--accent)]">.</span>
          </span>
        </div>

        <div className="mt-9 overflow-hidden pb-2">
          <div className="intro-name-line display text-[clamp(2.1rem,6.2vw,4.8rem)]">
            Oloyede Micheal
          </div>
        </div>

        <p className="intro-word label mt-2" style={{ animationDelay: "0.72s" }}>
          Product Designer · AI Product Engineer
        </p>

        <div className="mt-8 flex items-center gap-3 md:gap-4">
          {["Design", "Engineering", "Intelligence"].map((word, index) => (
            <div key={word} className="flex items-center gap-3 md:gap-4">
              {index > 0 && <span className="h-1 w-1 rounded-full bg-[var(--faint)]" />}
              <span
                className="intro-word font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--ink-soft)] md:text-[11px]"
                style={{ animationDelay: `${0.9 + index * 0.08}s` }}
              >
                {word}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="absolute inset-x-5 bottom-7 md:inset-x-10 md:bottom-9">
        <div className="mb-4 flex items-end justify-between">
          <span className="label">A portfolio in three capabilities</span>
          <span className="font-mono text-[10px] tracking-[0.16em] text-[var(--faint)]">01 — 03</span>
        </div>
        <div className="intro-progress h-px w-full overflow-hidden bg-[var(--line)]">
          <span />
        </div>
      </div>
    </div>
  );
}
