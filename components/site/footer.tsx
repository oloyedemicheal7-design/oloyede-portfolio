"use client";

import Link from "next/link";
import { ArrowUp, ArrowUpRight, Copy } from "lucide-react";
import { useEffect, useState } from "react";
import { nav, profile } from "@/lib/data";
import { formatTime } from "@/lib/utils";
import { useUI } from "@/components/providers/ui-provider";
import { useSmoothScroll } from "@/components/providers/smooth-scroll";

export function Footer() {
  const [time, setTime] = useState("");
  const { copyEmail } = useUI();
  const { scrollTo } = useSmoothScroll();

  useEffect(() => {
    const update = () => setTime(formatTime(new Date(), profile.timeZone));
    update();
    const interval = window.setInterval(update, 30_000);
    return () => window.clearInterval(interval);
  }, []);

  return (
    <footer className="relative overflow-hidden border-t border-[var(--line)] bg-[var(--bg-elev)]">
      <div className="container-x relative z-10 pb-8 pt-14 md:pt-20">
        <div className="flex flex-col justify-between gap-10 border-b border-[var(--line)] pb-12 md:flex-row md:items-end">
          <div>
            <p className="label mb-4">End of page, start of something</p>
            <p className="display max-w-2xl text-[clamp(2rem,4.4vw,4.2rem)]">
              Design what matters.
              <br />
              <span className="serif text-[var(--accent)]">Build what works.</span>
            </p>
          </div>
          <button
            type="button"
            onClick={() => scrollTo(0)}
            className="group flex items-center gap-3 self-start rounded-full border border-[var(--line)] py-2 pl-5 pr-2 transition-colors hover:border-[var(--line-strong)] md:self-auto"
            data-cursor="Top"
          >
            <span className="label text-[var(--ink)]">Back to top</span>
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--ink)] text-[var(--bg)] transition-transform duration-500 group-hover:-translate-y-1">
              <ArrowUp size={15} />
            </span>
          </button>
        </div>

        <div className="grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link href="/" className="display inline-block text-[34px] tracking-[-0.08em]">
              OM<span className="text-[var(--accent)]">.</span>
            </Link>
            <p className="mt-3 max-w-[230px] text-[13px] leading-relaxed text-[var(--muted)]">
              Product Designer & AI Product Engineer. Lagos, Nigeria — working everywhere.
            </p>
          </div>

          <div>
            <p className="label mb-4">Navigate</p>
            <ul className="space-y-2.5">
              {nav.map((item) => (
                <li key={item.id}>
                  <Link
                    href={item.href}
                    className="text-[13px] text-[var(--ink-soft)] transition-colors hover:text-[var(--accent)]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/work"
                  className="text-[13px] text-[var(--ink-soft)] transition-colors hover:text-[var(--accent)]"
                >
                  All work
                </Link>
              </li>
              <li>
                <Link
                  href="/resume"
                  className="text-[13px] text-[var(--ink-soft)] transition-colors hover:text-[var(--accent)]"
                >
                  Résumé
                </Link>
              </li>
              <li>
                <Link
                  href="/recruiter"
                  className="text-[13px] text-[var(--ink-soft)] transition-colors hover:text-[var(--accent)]"
                >
                  Recruiter mode
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="label mb-4">Contact</p>
            <ul className="space-y-2.5">
              <li>
                <button
                  type="button"
                  onClick={() => void copyEmail()}
                  className="group inline-flex items-center gap-2 text-[13px] text-[var(--ink-soft)] transition-colors hover:text-[var(--accent)]"
                >
                  {profile.email}
                  <Copy size={11} className="opacity-0 transition-opacity group-hover:opacity-100" />
                </button>
              </li>
              <li>
                <a
                  href={profile.phoneHref}
                  className="text-[13px] text-[var(--ink-soft)] transition-colors hover:text-[var(--accent)]"
                >
                  {profile.phone}
                </a>
              </li>
              <li>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[13px] text-[var(--ink-soft)] transition-colors hover:text-[var(--accent)]"
                >
                  LinkedIn <ArrowUpRight size={11} />
                </a>
              </li>
              <li>
                <a
                  href={profile.x}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[13px] text-[var(--ink-soft)] transition-colors hover:text-[var(--accent)]"
                >
                  X / Twitter <ArrowUpRight size={11} />
                </a>
              </li>
              <li>
                <a
                  href={profile.cv}
                  download
                  className="inline-flex items-center gap-1 text-[13px] text-[var(--ink-soft)] transition-colors hover:text-[var(--accent)]"
                >
                  Download CV <ArrowUpRight size={11} />
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className="label mb-4">Local time</p>
            <p className="font-mono text-[26px] tracking-[-0.04em]">
              {time || "—:—"}
              <span className="ml-2 text-[10px] tracking-[0.14em] text-[var(--muted)]">WAT</span>
            </p>
            <p className="mt-3 flex items-center gap-2 text-[12px] text-[var(--muted)]">
              <span className="accent-dot" />
              Available for select projects
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-[var(--line)] pt-6 text-[11px] text-[var(--faint)] sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Oloyede Micheal. All rights reserved.</p>
          <p className="flex items-center gap-2">
            Designed &amp; built by Oloyede Micheal
            <span className="hidden h-3 w-px bg-[var(--line-strong)] sm:block" />
            <span className="hidden font-mono uppercase tracking-[0.12em] sm:block">Next.js · Motion</span>
          </p>
        </div>
      </div>

      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-[18vw] right-[-4vw] select-none font-medium tracking-[-0.09em] text-[var(--ink)] opacity-[0.035]"
        style={{ fontSize: "30vw", lineHeight: 0.7 }}
      >
        OM
      </div>
    </footer>
  );
}
