"use client";

import Image from "next/image";
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { useRef, useState } from "react";
import type { Project } from "@/lib/data";
import { cn } from "@/lib/utils";
import { TransitionLink } from "@/components/ui/transition-link";

export function ProjectIndex({
  projects,
  className,
}: {
  projects: Project[];
  className?: string;
}) {
  const reduce = useReducedMotion();
  const [active, setActive] = useState<number | null>(null);
  const [visible, setVisible] = useState(false);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 180, damping: 24, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 180, damping: 24, mass: 0.6 });
  const container = useRef<HTMLDivElement>(null);

  const onMove = (event: React.MouseEvent) => {
    if (reduce) return;
    x.set(event.clientX + 26);
    y.set(event.clientY - 110);
  };

  const activeProject = active === null ? null : projects[active];

  return (
    <div ref={container} className={cn("relative", className)} onMouseMove={onMove}>
      <div className="hidden grid-cols-[3rem_minmax(0,1.2fr)_minmax(0,.8fr)_auto] gap-6 border-b border-[var(--line)] pb-3 lg:grid">
        <span className="label">No.</span>
        <span className="label">Project</span>
        <span className="label">Industry</span>
        <span className="label">Year</span>
      </div>

      {projects.map((project, index) => (
        <TransitionLink
          key={project.slug}
          href={`/work/${project.slug}`}
          image={project.cover}
          title={project.shortTitle}
          className="work-row group"
          onMouseEnter={(event) => {
            onMove(event);
            setActive(index);
            setVisible(true);
          }}
          onMouseLeave={() => setVisible(false)}
        >
          <span className="sr-only">View case study. </span>
          <span className="index-label hidden lg:block">{String(index + 1).padStart(2, "0")}</span>
          <span className="min-w-0">
            <span className="block truncate text-[clamp(1rem,1.55vw,1.35rem)] font-medium tracking-[-0.03em] transition-colors group-hover:text-[var(--accent)]">
              {project.shortTitle}
            </span>
            <span className="mt-1 block truncate text-[11.5px] text-[var(--muted)] lg:hidden">
              {project.industry} · {project.year}
            </span>
          </span>
          <span className="hidden text-[12px] text-[var(--muted)] lg:block">{project.industry}</span>
          <span className="flex items-center gap-5">
            <span className="hidden font-mono text-[10px] tracking-[0.08em] text-[var(--faint)] sm:block">
              {project.year}
            </span>
            <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--line)] text-[var(--muted)] transition-all duration-500 group-hover:border-[var(--accent)] group-hover:bg-[var(--accent)] group-hover:text-white">
              <ArrowUpRight size={13} />
            </span>
          </span>
        </TransitionLink>
      ))}

      {!reduce && activeProject && (
        <motion.div
          className="preview-stack left-0 top-0 hidden lg:block"
          style={{ x: sx, y: sy }}
          animate={{ opacity: visible ? 1 : 0, scale: visible ? 1 : 0.96 }}
          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          aria-hidden
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={activeProject.slug}
              initial={{ opacity: 0, y: 10, rotate: -1.5 }}
              animate={{ opacity: 1, y: 0, rotate: -1.5 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.24 }}
              className="media-mask"
            >
              <Image
                src={activeProject.cover}
                alt=""
                fill
                sizes="360px"
                className="object-cover object-top"
              />
              <div className="absolute inset-x-3 bottom-3 z-10 flex items-center justify-between text-white">
                <span className="font-mono text-[9px] uppercase tracking-[0.14em]">
                  {activeProject.industry}
                </span>
                <span className="rounded-full bg-white/15 px-2 py-1 font-mono text-[8px] uppercase tracking-[0.12em] backdrop-blur">
                  View
                </span>
              </div>
            </motion.div>
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  );
}
