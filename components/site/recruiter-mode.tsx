"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { FileCheck2, X } from "lucide-react";
import { useEffect, useRef } from "react";
import { useUI } from "@/components/providers/ui-provider";
import { RecruiterContent } from "@/components/site/recruiter-content";
import { useFocusTrap } from "@/lib/use-focus-trap";

export function RecruiterMode() {
  const { recruiterOpen, setRecruiterOpen } = useUI();
  const reduce = useReducedMotion();
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  useFocusTrap(recruiterOpen, panelRef, closeRef);

  useEffect(() => {
    if (!recruiterOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setRecruiterOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [recruiterOpen, setRecruiterOpen]);

  return (
    <AnimatePresence>
      {recruiterOpen && (
        <motion.div
          className="fixed inset-0 z-[310] flex items-start justify-center p-3 pt-[6vh] md:p-6 md:pt-[8vh]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          role="presentation"
        >
          <button
            type="button"
            className="absolute inset-0 bg-[#050506]/55 backdrop-blur-[7px]"
            onClick={() => setRecruiterOpen(false)}
            aria-label="Close recruiter mode"
            tabIndex={-1}
          />

          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label="Recruiter mode"
            data-lenis-prevent
            className="glass-panel relative max-h-[90vh] w-full max-w-[1120px] overflow-y-auto overscroll-contain rounded-[1.6rem] p-5 md:max-h-[86vh] md:p-8"
            initial={reduce ? false : { opacity: 0, y: 24, scale: 0.98, filter: "blur(8px)" }}
            animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0)" }}
            exit={reduce ? undefined : { opacity: 0, y: 16, scale: 0.99, filter: "blur(6px)" }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
          >
            <div className="sticky top-0 z-20 -mx-5 -mt-5 mb-6 flex items-start justify-between gap-4 border-b border-[var(--line)] bg-[var(--bg)]/85 px-5 pb-4 pt-5 backdrop-blur-xl md:-mx-8 md:-mt-8 md:px-8 md:pt-8">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--ink)] text-[var(--bg)]">
                  <FileCheck2 size={16} />
                </span>
                <div>
                  <p className="font-mono text-[8px] uppercase tracking-[0.16em] text-[var(--muted)]">
                    Recruiter mode
                  </p>
                  <p className="text-[13px] font-medium">The 60-second summary</p>
                </div>
              </div>
              <button
                ref={closeRef}
                type="button"
                onClick={() => setRecruiterOpen(false)}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--line)] text-[var(--muted)] transition-colors hover:bg-[var(--ink)] hover:text-[var(--bg)]"
                aria-label="Close recruiter mode"
              >
                <X size={16} />
              </button>
            </div>

            <RecruiterContent compact />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
