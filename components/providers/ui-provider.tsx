"use client";

import { AnimatePresence, motion } from "motion/react";
import { Check, X } from "lucide-react";
import { useRouter } from "next/navigation";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { profile } from "@/lib/data";

interface TransitionRect {
  top: number;
  left: number;
  width: number;
  height: number;
}

interface UIContextValue {
  commandOpen: boolean;
  setCommandOpen: (open: boolean) => void;
  mobileOpen: boolean;
  setMobileOpen: (open: boolean) => void;
  recruiterOpen: boolean;
  setRecruiterOpen: (open: boolean) => void;
  assistantOpen: boolean;
  setAssistantOpen: (open: boolean) => void;
  showToast: (message: string) => void;
  copyEmail: () => Promise<void>;
  startProjectTransition: (
    href: string,
    image: string,
    title: string,
    rect: TransitionRect,
  ) => void;
}

const UIContext = createContext<UIContextValue | null>(null);

export function UIProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const [commandOpen, setCommandOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [recruiterOpen, setRecruiterOpenState] = useState(false);
  const [assistantOpen, setAssistantOpenState] = useState(false);
  const [toast, setToast] = useState<{ id: number; message: string } | null>(null);
  const [transition, setTransition] = useState<{
    image: string;
    title: string;
    href: string;
    rect: TransitionRect;
  } | null>(null);
  const [expanded, setExpanded] = useState(false);
  const [revealing, setRevealing] = useState(false);
  const [morphing, setMorphing] = useState(false);
  const [targetRect, setTargetRect] = useState<TransitionRect | null>(null);
  const timer = useRef<number | null>(null);
  const transitionTimers = useRef<number[]>([]);

  const setRecruiterOpen = useCallback((open: boolean) => {
    setRecruiterOpenState(open);
    if (open) {
      setCommandOpen(false);
      setMobileOpen(false);
      setAssistantOpenState(false);
    }
  }, []);

  const setAssistantOpen = useCallback((open: boolean) => {
    setAssistantOpenState(open);
    if (open) {
      setCommandOpen(false);
      setMobileOpen(false);
      setRecruiterOpenState(false);
    }
  }, []);

  const showToast = useCallback((message: string) => {
    if (timer.current) window.clearTimeout(timer.current);
    setToast({ id: Date.now(), message });
    timer.current = window.setTimeout(() => setToast(null), 2800);
  }, []);

  const copyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      showToast("Email copied to clipboard");
    } catch {
      const area = document.createElement("textarea");
      area.value = profile.email;
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      try {
        document.execCommand("copy");
        showToast("Email copied to clipboard");
      } catch {
        showToast("Could not copy — email is in the footer");
      }
      document.body.removeChild(area);
    }
  }, [showToast]);

  const startProjectTransition = useCallback(
    (href: string, image: string, title: string, rect: TransitionRect) => {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduce || !image) {
        router.push(href);
        return;
      }

      transitionTimers.current.forEach((id) => window.clearTimeout(id));
      setTransition({ href, image, title, rect });
      setExpanded(false);
      setRevealing(false);
      setMorphing(false);
      setTargetRect(null);
      document.body.style.overflow = "hidden";

      requestAnimationFrame(() => {
        requestAnimationFrame(() => setExpanded(true));
      });

      const cleanup = () => {
        setTransition(null);
        setExpanded(false);
        setRevealing(false);
        setMorphing(false);
        setTargetRect(null);
        document.body.style.overflow = "";
      };

      transitionTimers.current = [
        window.setTimeout(() => router.push(href), 260),
        window.setTimeout(() => window.scrollTo(0, 0), 460),
        window.setTimeout(() => {
          const target = document.querySelector<HTMLElement>("[data-transition-cover]");
          if (target) {
            const targetBox = target.getBoundingClientRect();
            if (targetBox.width > 0 && targetBox.height > 0) {
              setTargetRect({
                top: targetBox.top,
                left: targetBox.left,
                width: targetBox.width,
                height: targetBox.height,
              });
              setMorphing(true);
              transitionTimers.current.push(
                window.setTimeout(() => setRevealing(true), 720),
              );
              return;
            }
          }
          setRevealing(true);
        }, 900),
        window.setTimeout(cleanup, 2250),
      ];
    },
    [router],
  );

  useEffect(() => {
    const ids = transitionTimers.current;
    return () => {
      ids.forEach((id) => window.clearTimeout(id));
      document.body.style.overflow = "";
    };
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <UIContext.Provider
      value={{
        commandOpen,
        setCommandOpen,
        mobileOpen,
        setMobileOpen,
        recruiterOpen,
        setRecruiterOpen,
        assistantOpen,
        setAssistantOpen,
        showToast,
        copyEmail,
        startProjectTransition,
      }}
    >
      {children}

      <AnimatePresence>
        {transition && (
          <motion.div
            className="pointer-events-none fixed inset-0 z-[300]"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            aria-hidden
          >
            <motion.div
              data-route-veil
              className="fixed overflow-hidden bg-[var(--bg-deep)]"
              initial={false}
              animate={{
                ...(morphing && targetRect
                  ? targetRect
                  : expanded
                    ? { top: 0, left: 0, width: "100vw", height: "100vh" }
                    : transition.rect),
                borderRadius: morphing || expanded ? 0 : 12,
                opacity: revealing ? 0 : 1,
              }}
              transition={{
                duration: revealing ? 0.4 : morphing ? 0.66 : 0.58,
                ease: [0.76, 0, 0.24, 1],
              }}
              style={{ position: "fixed" }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={transition.image}
                alt=""
                className="h-full w-full object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/10" />
              <motion.div
                className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 text-white md:p-10"
                animate={{ opacity: morphing || revealing ? 0 : 1 }}
                transition={{ duration: 0.25 }}
              >
                <div>
                  <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-white/55">
                    Opening case study
                  </p>
                  <p className="mt-1 text-[clamp(1.3rem,2.4vw,2rem)] font-medium tracking-[-0.04em]">
                    {transition.title}
                  </p>
                </div>
                <span className="hidden font-mono text-[9px] uppercase tracking-[0.14em] text-white/55 sm:block">
                  OM / Portfolio
                </span>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ type: "spring", stiffness: 380, damping: 30 }}
            className="glass fixed bottom-6 left-1/2 z-[250] flex -translate-x-1/2 items-center gap-2.5 rounded-full px-4 py-2.5 text-[13px] font-medium shadow-lg"
            role="status"
            aria-live="polite"
          >
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[var(--success)] text-white">
              <Check size={12} strokeWidth={3} />
            </span>
            {toast.message}
            <button
              type="button"
              onClick={() => setToast(null)}
              className="ml-1 text-[var(--muted)] transition-colors hover:text-[var(--ink)]"
              aria-label="Dismiss notification"
            >
              <X size={13} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </UIContext.Provider>
  );
}

export function useUI() {
  const context = useContext(UIContext);
  if (!context) throw new Error("useUI must be used inside UIProvider");
  return context;
}
