"use client";

import Image from "next/image";
import { motion, useMotionTemplate, useMotionValue, useReducedMotion } from "motion/react";
import { ArrowDown, ArrowUpRight, Sparkles } from "lucide-react";
import { useEffect, useState } from "react";
import { profile } from "@/lib/data";
import { Action } from "@/components/ui/action";
import { Availability } from "@/components/ui/status";
import { Magnetic } from "@/components/ui/magnetic";
import { Tilt } from "@/components/ui/tilt";
import { MagneticWord } from "@/components/ui/magnetic-word";
import { useSmoothScroll } from "@/components/providers/smooth-scroll";
import { formatTime } from "@/lib/utils";

function useIntroGate() {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timer = window.setTimeout(() => setReady(true), reduce ? 0 : 80);
    return () => window.clearTimeout(timer);
  }, []);
  return ready;
}

const lineVariants = {
  hidden: { y: "112%", opacity: 0 },
  show: {
    y: "0%",
    opacity: 1,
    transition: { duration: 0.78, ease: [0.16, 1, 0.3, 1] as const },
  },
};

export function Hero() {
  const ready = useIntroGate();
  const reduce = useReducedMotion();
  const { scrollTo } = useSmoothScroll();
  const [time, setTime] = useState("");
  const mx = useMotionValue(50);
  const my = useMotionValue(38);
  const ambient = useMotionTemplate`radial-gradient(720px circle at ${mx}% ${my}%, rgba(240,74,31,0.10), transparent 62%)`;

  useEffect(() => {
    const update = () => setTime(formatTime(new Date(), profile.timeZone));
    update();
    const interval = window.setInterval(update, 30_000);
    return () => window.clearInterval(interval);
  }, []);

  const onMove = (event: React.MouseEvent<HTMLElement>) => {
    if (reduce) return;
    const rect = event.currentTarget.getBoundingClientRect();
    mx.set(((event.clientX - rect.left) / rect.width) * 100);
    my.set(((event.clientY - rect.top) / rect.height) * 100);
  };

  const onPortraitMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (reduce) return;
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--glare-x", `${((event.clientX - rect.left) / rect.width) * 100}%`);
    event.currentTarget.style.setProperty("--glare-y", `${((event.clientY - rect.top) / rect.height) * 100}%`);
  };

  return (
    <section
      onMouseMove={onMove}
      className="relative isolate overflow-hidden pb-10 pt-[110px] md:pb-14 md:pt-[132px]"
      aria-labelledby="hero-title"
    >
      <motion.div className="pointer-events-none absolute inset-0 -z-10" style={{ background: ambient }} />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 opacity-60"
        style={{
          backgroundImage:
            "linear-gradient(var(--line-soft) 1px, transparent 1px), linear-gradient(90deg, var(--line-soft) 1px, transparent 1px)",
          backgroundSize: "8.333% 120px",
          maskImage: "radial-gradient(72% 72% at 50% 32%, #000 20%, transparent 100%)",
        }}
      />
      <div className="container-x">
        <motion.div
          className="mb-9 flex flex-wrap items-center justify-between gap-4 border-b border-[var(--line)] pb-5"
          initial={false}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <Availability />
          <div className="flex items-center gap-5">
            <span className="label hidden sm:block">Portfolio — 2026</span>
            <span className="hidden h-3 w-px bg-[var(--line-strong)] sm:block" />
            <span className="label flex items-center gap-2">
              <span className="h-1 w-1 rounded-full bg-[var(--accent)]" />
              Lagos, NG
            </span>
          </div>
        </motion.div>

        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-8 xl:col-span-8">
            <h1
              id="hero-title"
              aria-label={profile.hero}
              className="display text-[clamp(3.1rem,7.6vw,8.4rem)] leading-[0.87] tracking-[-0.065em]"
            >
              <motion.span
                aria-hidden
                className="block overflow-hidden pb-[0.03em]"
                initial="hidden"
                animate={ready ? "show" : "hidden"}
                variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08, delayChildren: 0.04 } } }}
              >
                <motion.span variants={lineVariants} className="block">
                  I design
                </motion.span>
              </motion.span>
              <motion.span
                aria-hidden
                className="block overflow-hidden pb-[0.06em]"
                initial="hidden"
                animate={ready ? "show" : "hidden"}
                variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } } }}
              >
                <motion.span variants={lineVariants} className="block">
                  what{" "}
                  <MagneticWord max={7}>
                    <em className="serif pr-[0.03em] text-[var(--ink-soft)]">matters</em>
                    <span className="text-[var(--accent)]">.</span>
                  </MagneticWord>
                </motion.span>
              </motion.span>
              <motion.span
                aria-hidden
                className="block overflow-hidden pb-[0.03em]"
                initial="hidden"
                animate={ready ? "show" : "hidden"}
                variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08, delayChildren: 0.16 } } }}
              >
                <motion.span variants={lineVariants} className="block">
                  I build
                </motion.span>
              </motion.span>
              <motion.span
                aria-hidden
                className="block overflow-hidden pb-[0.06em]"
                initial="hidden"
                animate={ready ? "show" : "hidden"}
                variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08, delayChildren: 0.22 } } }}
              >
                <motion.span variants={lineVariants} className="block">
                  what{" "}
                  <MagneticWord max={7}>
                    <em className="serif pr-[0.03em] text-[var(--ink-soft)]">works</em>
                    <span className="text-[var(--accent)]">.</span>
                  </MagneticWord>
                </motion.span>
              </motion.span>
            </h1>

            <div className="mt-8 grid max-w-3xl gap-7 sm:grid-cols-[1fr_auto] sm:items-end">
              <p className="text-pretty text-[15px] leading-[1.65] text-[var(--ink-soft)] md:text-[16.5px]">
                {profile.summary}
              </p>
              <div className="flex flex-wrap items-center gap-3 sm:flex-col sm:items-stretch">
                <Action href="/#work" variant="primary" className="w-full justify-between sm:w-auto">
                  View selected work
                </Action>
                <Action href="/#contact" variant="glass" arrow="right" className="w-full justify-between sm:w-auto">
                  Get in touch
                </Action>
              </div>
            </div>

            <div className="mt-12 grid max-w-3xl grid-cols-2 gap-x-6 gap-y-5 border-t border-[var(--line)] pt-5 sm:grid-cols-3">
              <div>
                <p className="label mb-1.5">Currently</p>
                <p className="text-[13px] text-[var(--ink-soft)]">Senior Product Designer, Gozade</p>
              </div>
              <div>
                <p className="label mb-1.5">Focus</p>
                <p className="text-[13px] text-[var(--ink-soft)]">Fintech · Enterprise · AI</p>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <p className="label mb-1.5">Practice</p>
                <p className="text-[13px] text-[var(--ink-soft)]">Think / Design / Build</p>
              </div>
            </div>
          </div>

          <motion.div
            className="relative lg:col-span-4"
            initial={false}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.8, delay: ready ? 0.16 : 0, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="relative mx-auto max-w-[420px] lg:ml-auto lg:mr-0">
              <div className="absolute -inset-6 -z-10 rounded-[50%] bg-[var(--accent-wash)] blur-3xl" aria-hidden />
              <Tilt max={3} innerClassName="relative">
                <div
                  className="portrait-frame edge-highlight relative aspect-[3/4] overflow-hidden rounded-t-[9rem] rounded-b-[1.4rem] border border-[var(--line)] bg-[var(--bg-deep)]"
                  onMouseMove={onPortraitMove}
                >
                  <Image
                    src="/profile.jpg"
                    alt="Portrait of Oloyede Micheal"
                    fill
                    priority
                    loading="eager"
                    sizes="(max-width: 1024px) 80vw, 32vw"
                    className="object-cover object-[50%_22%] saturate-[0.92]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />
                  <div className="portrait-glare pointer-events-none absolute inset-0" aria-hidden />
                  <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-3">
                    <div className="glass rounded-full px-3 py-2">
                      <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-white/70">Lagos, Nigeria</p>
                      <p className="font-mono text-[11px] tracking-[0.06em] text-white">
                        {time || "—:—"} <span className="text-white/55">WAT</span>
                      </p>
                    </div>
                    <span className="glass flex h-9 w-9 items-center justify-center rounded-full text-white">
                      <Sparkles size={14} />
                    </span>
                  </div>
                </div>

                <motion.div
                  className="glass absolute -right-3 top-[22%] hidden rounded-xl px-3.5 py-2.5 sm:block"
                  animate={{ y: [0, -7, 0] }}
                  transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                >
                  <p className="label text-[9px]">Product Designer</p>
                  <p className="text-[11px] font-medium">Interfaces & systems</p>
                </motion.div>

                <motion.div
                  className="glass absolute -left-5 bottom-[18%] hidden rounded-xl px-3.5 py-2.5 sm:block"
                  animate={{ y: [0, 6, 0] }}
                  transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
                >
                  <p className="label text-[9px]">AI Product Engineer</p>
                  <p className="text-[11px] font-medium">Prototype → product</p>
                </motion.div>

                <div className="absolute -left-8 top-1/2 hidden -translate-y-1/2 -rotate-90 items-center gap-2 xl:flex">
                  <span className="h-px w-8 bg-[var(--line-strong)]" />
                  <span className="font-mono text-[9px] uppercase tracking-[0.24em] text-[var(--faint)]">
                    Design × Engineering
                  </span>
                </div>
              </Tilt>
            </div>
          </motion.div>
        </div>

        <div className="mt-12 flex items-center justify-between border-t border-[var(--line)] pt-5 md:mt-16">
          <button
            type="button"
            onClick={() => scrollTo("#work")}
            className="group flex items-center gap-3"
            data-cursor="Scroll"
          >
            <span className="relative flex h-9 w-9 items-center justify-center rounded-full border border-[var(--line-strong)] transition-colors group-hover:border-[var(--accent)] group-hover:text-[var(--accent)]">
              <motion.span
                animate={reduce ? undefined : { y: [0, 4, 0] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
              >
                <ArrowDown size={14} />
              </motion.span>
            </span>
            <span className="label text-[var(--ink)]">Scroll to explore</span>
          </button>

          <Magnetic>
            <a
              href={`mailto:${profile.email}`}
              className="group flex items-center gap-2 text-[12px] text-[var(--muted)] transition-colors hover:text-[var(--accent)]"
              aria-label={`Email ${profile.email}`}
              data-cursor="Email"
            >
              <span className="hidden sm:block">{profile.email}</span>
              <ArrowUpRight size={14} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </Magnetic>
        </div>
      </div>
    </section>
  );
}
