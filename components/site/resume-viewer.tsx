"use client";

import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ChevronLeft,
  ChevronRight,
  Download,
  ExternalLink,
  Maximize2,
  Minus,
  Plus,
  RotateCcw,
  X,
} from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { profile } from "@/lib/data";
import { cn } from "@/lib/utils";
import { useFocusTrap } from "@/lib/use-focus-trap";

export function ResumeViewer() {
  const pages = profile.cvPages;
  const [index, setIndex] = useState(0);
  const [zoom, setZoom] = useState(1);
  const [maximized, setMaximized] = useState(false);
  const reduce = useReducedMotion();
  const fullscreenRef = useRef<HTMLDivElement>(null);
  const closeFullscreenRef = useRef<HTMLButtonElement>(null);
  useFocusTrap(maximized, fullscreenRef, closeFullscreenRef);

  const next = useCallback(
    () => setIndex((current) => (current + 1) % pages.length),
    [pages.length],
  );
  const previous = useCallback(
    () => setIndex((current) => (current - 1 + pages.length) % pages.length),
    [pages.length],
  );

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") next();
      if (event.key === "ArrowLeft") previous();
      if (event.key === "Escape") setMaximized(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [next, previous]);

  useEffect(() => {
    if (!maximized) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [maximized]);

  return (
    <div className="space-y-4">
      <div className="overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--bg-deep)]">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--line)] bg-[var(--bg)]/60 px-4 py-3 backdrop-blur-xl">
          <div className="flex items-center gap-2.5">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[var(--ink)] font-mono text-[9px] tracking-[-0.04em] text-[var(--bg)]">
              CV
            </span>
            <div>
              <p className="text-[11px] font-medium leading-tight">Oloyede_Micheal_CV_2026.pdf</p>
              <p className="font-mono text-[8px] uppercase tracking-[0.12em] text-[var(--faint)]">
                {pages.length} pages · PDF
              </p>
            </div>
          </div>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setMaximized(true)}
              className="icon-btn h-8 w-8"
              aria-label="Open full-screen preview"
            >
              <Maximize2 size={13} />
            </button>
            <a
              href={profile.cv}
              target="_blank"
              rel="noopener noreferrer"
              className="icon-btn h-8 w-8"
              aria-label="Open PDF in a new tab"
            >
              <ExternalLink size={13} />
            </a>
            <a
              href={profile.cv}
              download
              className="inline-flex items-center gap-1.5 rounded-full bg-[var(--ink)] px-3 py-1.5 text-[10px] font-medium text-[var(--bg)] transition-colors hover:bg-[var(--accent)] hover:text-white"
            >
              <Download size={11} /> Download
            </a>
          </div>
        </div>

        <div className="resume-stage relative flex min-h-[560px] items-center justify-center overflow-auto p-5 md:min-h-[720px] md:p-8">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-50"
            style={{
              backgroundImage:
                "linear-gradient(rgba(0,0,0,.06) 1px,transparent 1px),linear-gradient(90deg,rgba(0,0,0,.06) 1px,transparent 1px)",
              backgroundSize: "32px 32px",
            }}
          />
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={index}
              initial={reduce ? false : { opacity: 0, x: 18, rotateY: -2 }}
              animate={{ opacity: 1, x: 0, rotateY: 0 }}
              exit={reduce ? undefined : { opacity: 0, x: -18 }}
              transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
              className={cn("relative z-10 w-full", maximized && "max-w-[900px]")}
              style={{ maxWidth: `${Math.min(1080, 820 * zoom)}px` }}
            >
              <div className="resume-page-shadow overflow-hidden bg-white">
                <Image
                  src={pages[index]}
                  alt={`Oloyede Micheal CV — page ${index + 1}`}
                  width={1400}
                  height={1811}
                  sizes="(max-width: 1024px) 92vw, 55vw"
                  className="h-auto w-full"
                  priority={index === 0}
                  loading={index === 0 ? "eager" : "lazy"}
                />
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="resume-control absolute inset-x-0 bottom-4 z-20 mx-auto flex w-fit max-w-[calc(100%-2rem)] items-center gap-1 rounded-full p-1.5">
            <button
              type="button"
              onClick={previous}
              className="flex h-8 w-8 items-center justify-center rounded-full text-[var(--ink)] transition-colors hover:bg-[var(--ink)]/[0.08]"
              aria-label="Previous page"
            >
              <ChevronLeft size={15} />
            </button>
            <span className="min-w-[4.5rem] text-center font-mono text-[9px] uppercase tracking-[0.1em] text-[var(--muted)]">
              Page {index + 1} / {pages.length}
            </span>
            <button
              type="button"
              onClick={next}
              className="flex h-8 w-8 items-center justify-center rounded-full text-[var(--ink)] transition-colors hover:bg-[var(--ink)]/[0.08]"
              aria-label="Next page"
            >
              <ChevronRight size={15} />
            </button>
            <span className="mx-1 h-5 w-px bg-[var(--line)]" />
            <button
              type="button"
              onClick={() => setZoom((z) => Math.max(0.7, z - 0.1))}
              className="flex h-8 w-8 items-center justify-center rounded-full text-[var(--ink)] transition-colors hover:bg-[var(--ink)]/[0.08]"
              aria-label="Zoom out"
            >
              <Minus size={13} />
            </button>
            <span className="w-9 text-center font-mono text-[9px] text-[var(--muted)]">
              {Math.round(zoom * 100)}%
            </span>
            <button
              type="button"
              onClick={() => setZoom((z) => Math.min(1.3, z + 0.1))}
              className="flex h-8 w-8 items-center justify-center rounded-full text-[var(--ink)] transition-colors hover:bg-[var(--ink)]/[0.08]"
              aria-label="Zoom in"
            >
              <Plus size={13} />
            </button>
            <button
              type="button"
              onClick={() => setZoom(1)}
              className="flex h-8 w-8 items-center justify-center rounded-full text-[var(--ink)] transition-colors hover:bg-[var(--ink)]/[0.08]"
              aria-label="Reset zoom"
            >
              <RotateCcw size={12} />
            </button>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex gap-2">
          {pages.map((page, pageIndex) => (
            <button
              key={page}
              type="button"
              onClick={() => setIndex(pageIndex)}
              className={cn(
                "relative w-16 overflow-hidden rounded-md border bg-white transition-all duration-300",
                index === pageIndex
                  ? "border-[var(--accent)] ring-2 ring-[var(--accent)]/20"
                  : "border-[var(--line)] opacity-65 hover:opacity-100",
              )}
              aria-label={`View page ${pageIndex + 1}`}
              aria-current={index === pageIndex ? "page" : undefined}
            >
              <Image
                src={page}
                alt={`CV page ${pageIndex + 1} thumbnail`}
                width={1400}
                height={1811}
                className="h-auto w-full"
                sizes="64px"
              />
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <a
            href={profile.cv}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-glass group"
          >
            <ExternalLink size={12} /> View PDF
          </a>
          <a href={profile.cv} download className="btn btn-primary group">
            <Download size={13} /> Download CV
          </a>
        </div>
      </div>

      <AnimatePresence>
        {maximized && (
          <motion.div
            ref={fullscreenRef}
            className="fixed inset-0 z-[300] flex flex-col bg-[#08090a] p-4 md:p-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-label="Full-screen résumé preview"
          >
            <div className="mb-3 flex items-center justify-between text-white">
              <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-white/60">
                Résumé preview · Page {index + 1} / {pages.length}
              </p>
              <button
                ref={closeFullscreenRef}
                type="button"
                onClick={() => setMaximized(false)}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-white/80 transition-colors hover:bg-white hover:text-black"
                aria-label="Close full-screen preview"
              >
                <X size={16} />
              </button>
            </div>
            <div className="flex flex-1 items-center justify-center overflow-auto">
              <Image
                src={pages[index]}
                alt={`Oloyede Micheal CV — page ${index + 1}`}
                width={1400}
                height={1811}
                className="h-auto max-h-full w-auto max-w-full"
                sizes="100vw"
              />
            </div>
            <div className="mt-3 flex items-center justify-center gap-2">
              <button
                type="button"
                onClick={previous}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-white/80 hover:bg-white hover:text-black"
                aria-label="Previous page"
              >
                <ChevronLeft size={15} />
              </button>
              <span className="font-mono text-[9px] text-white/50">
                {index + 1} / {pages.length}
              </span>
              <button
                type="button"
                onClick={next}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-white/80 hover:bg-white hover:text-black"
                aria-label="Next page"
              >
                <ChevronRight size={15} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
