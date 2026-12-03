"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowUpRight,
  Command,
  Download,
  FileText,
  Briefcase,
  MessageSquare,
  Linkedin,
  Mail,
  Menu,
  Moon,
  Sun,
  X,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { nav, profile } from "@/lib/data";
import { useUI } from "@/components/providers/ui-provider";
import { useTheme } from "@/components/providers/theme-provider";
import { useSmoothScroll } from "@/components/providers/smooth-scroll";
import { useFocusTrap } from "@/lib/use-focus-trap";
import { cn } from "@/lib/utils";

export function Nav() {
  const pathname = usePathname();
  const router = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string>("");
  const [mac, setMac] = useState(true);
  const navRef = useRef<HTMLDivElement>(null);
  const mobileRef = useRef<HTMLDivElement>(null);
  const mobileCloseRef = useRef<HTMLButtonElement>(null);
  const { commandOpen, setCommandOpen, mobileOpen, setMobileOpen, copyEmail, setRecruiterOpen, setAssistantOpen } = useUI();
  useFocusTrap(mobileOpen, mobileRef, mobileCloseRef);
  const { theme, toggleTheme } = useTheme();
  const { scrollTo } = useSmoothScroll();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- platform is only known on the client
    setMac(/Mac|iPhone|iPad/.test(navigator.platform));
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setCommandOpen(!commandOpen);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [commandOpen, setCommandOpen]);

  useEffect(() => {
    if (pathname !== "/") {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- derive active state from the route
      setActive(
        pathname.startsWith("/work")
          ? "work"
          : pathname.startsWith("/lab")
            ? "lab"
            : "",
      );
      return;
    }
    const ids = nav.map((item) => item.id);
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) setActive(visible.target.id);
      },
      { rootMargin: "-32% 0px -58% 0px", threshold: [0.01, 0.2, 0.5] },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [pathname]);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname, setMobileOpen]);

  const handleNav = (event: React.MouseEvent, id: string) => {
    event.preventDefault();

    if (id === "work" && pathname.startsWith("/work")) {
      router.push("/work");
      setActive("work");
      return;
    }

    if (id === "lab" && pathname.startsWith("/lab")) {
      scrollTo(0);
      setActive("lab");
      return;
    }

    if (pathname === "/") {
      scrollTo(`#${id}`);
      window.history.replaceState(null, "", `/#${id}`);
      setActive(id);
      return;
    }

    router.push(`/#${id}`);
  };

  const onSheen = (event: React.MouseEvent<HTMLDivElement>) => {
    const el = navRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--nav-x", `${event.clientX - rect.left}px`);
    el.style.setProperty("--nav-y", `${event.clientY - rect.top}px`);
  };

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-[220] flex justify-center px-3 pt-3 md:px-6 md:pt-5">
        <motion.div
          ref={navRef}
          onMouseMove={onSheen}
          className={cn(
            "nav-shell group/nav pointer-events-auto relative flex w-full max-w-[1420px] items-center justify-between rounded-full border border-[var(--glass-edge)] px-3 backdrop-blur-xl transition-[max-width,padding,background-color,box-shadow] md:backdrop-blur-2xl duration-500 ease-out md:px-4",
            scrolled
              ? "max-w-[1180px] bg-[var(--glass-deep)] py-2 shadow-[0_18px_60px_var(--glass-shadow)]"
              : "bg-[var(--glass)] py-2.5 shadow-[0_10px_40px_rgba(0,0,0,0.06)]",
          )}
          style={{
            backgroundImage:
              "linear-gradient(135deg, rgba(255,255,255,0.30), rgba(255,255,255,0.02) 46%, rgba(255,255,255,0.12))",
          }}
          aria-label="Primary navigation"
        >
          <div
            className="pointer-events-none absolute inset-0 overflow-hidden rounded-full opacity-0 transition-opacity duration-500 group-hover/nav:opacity-100"
            aria-hidden
            style={{
              background:
                "radial-gradient(180px circle at var(--nav-x, 50%) var(--nav-y, 50%), rgba(255,255,255,0.16), transparent 65%)",
            }}
          />
          <div className="group/mono relative z-20">
            <Link
              href="/"
              className="relative flex items-center gap-2.5 rounded-full py-1 pl-2 pr-3"
              data-cursor="Home"
            >
              <span className="display text-[22px] tracking-[-0.08em]">
                OM<span className="text-[var(--accent)]">.</span>
              </span>
              <span className="hidden text-[11px] font-medium leading-tight text-[var(--muted)] sm:block">
                Oloyede
                <br />
                Micheal
              </span>
            </Link>

            <div className="pointer-events-none absolute left-0 top-full pt-3 opacity-0 transition-all duration-300 group-hover/mono:pointer-events-auto group-hover/mono:opacity-100 group-focus-within/mono:pointer-events-auto group-focus-within/mono:opacity-100">
              <div className="glass-panel w-60 rounded-2xl p-2">
                <p className="label px-2.5 pb-1.5 pt-1.5">Quick access</p>
                <button
                  type="button"
                  onClick={() => setRecruiterOpen(true)}
                  className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-[12px] text-[var(--ink-soft)] transition-colors hover:bg-[var(--ink)]/[0.06] hover:text-[var(--ink)]"
                >
                  <Briefcase size={14} /> Recruiter mode
                </button>
                <button
                  type="button"
                  onClick={() => setAssistantOpen(true)}
                  className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-[12px] text-[var(--ink-soft)] transition-colors hover:bg-[var(--ink)]/[0.06] hover:text-[var(--ink)]"
                >
                  <MessageSquare size={14} /> Ask my portfolio
                </button>
                <Link
                  href="/resume"
                  className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-[12px] text-[var(--ink-soft)] transition-colors hover:bg-[var(--ink)]/[0.06] hover:text-[var(--ink)]"
                >
                  <FileText size={14} /> View résumé
                </Link>
                <a
                  href={profile.cv}
                  download
                  className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-[12px] text-[var(--ink-soft)] transition-colors hover:bg-[var(--ink)]/[0.06] hover:text-[var(--ink)]"
                >
                  <Download size={14} /> Download CV
                </a>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-[12px] text-[var(--ink-soft)] transition-colors hover:bg-[var(--ink)]/[0.06] hover:text-[var(--ink)]"
                >
                  <Linkedin size={14} /> LinkedIn
                </a>
                <button
                  type="button"
                  onClick={() => void copyEmail()}
                  className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-[12px] text-[var(--ink-soft)] transition-colors hover:bg-[var(--ink)]/[0.06] hover:text-[var(--ink)]"
                >
                  <Mail size={14} /> Copy email
                </button>
              </div>
            </div>
          </div>

          <nav className="relative z-10 hidden items-center gap-1 md:flex">
            {nav.map((item) => {
              const isActive = active === item.id;
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  onClick={(event) => handleNav(event, item.id)}
                  className={cn(
                    "relative rounded-full px-3.5 py-2 text-[12.5px] font-medium transition-colors duration-300",
                    isActive ? "text-[var(--bg)]" : "text-[var(--ink-soft)] hover:text-[var(--ink)]",
                  )}
                  aria-current={isActive ? "page" : undefined}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-0 -z-10 rounded-full bg-[var(--ink)]"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="relative z-10 flex items-center gap-1.5">
            <button
              type="button"
              onClick={(event) => toggleTheme(event)}
              className="icon-btn"
              aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
              data-cursor={theme === "dark" ? "Light" : "Dark"}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={theme}
                  initial={{ rotate: -40, opacity: 0, scale: 0.7 }}
                  animate={{ rotate: 0, opacity: 1, scale: 1 }}
                  exit={{ rotate: 40, opacity: 0, scale: 0.7 }}
                  transition={{ duration: 0.25 }}
                >
                  {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
                </motion.span>
              </AnimatePresence>
            </button>

            <button
              type="button"
              onClick={() => setCommandOpen(true)}
              className="hidden items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--bg)]/30 px-3 py-2 font-mono text-[10px] tracking-[0.08em] text-[var(--muted)] transition-colors hover:border-[var(--line-strong)] hover:text-[var(--ink)] sm:flex"
              aria-label="Open command menu"
              data-cursor="Search"
            >
              <Command size={12} />
              <span>{mac ? "⌘" : "Ctrl"} K</span>
            </button>

            <Link
              href="/#contact"
              onClick={(event) => handleNav(event, "contact")}
              className="ml-0.5 hidden rounded-full bg-[var(--ink)] px-4 py-2.5 text-[12px] font-medium text-[var(--bg)] transition-colors hover:bg-[var(--accent)] hover:text-white md:inline-flex"
              data-cursor="Talk"
            >
              Let&apos;s talk
            </Link>

            <button
              type="button"
              className="icon-btn nav-mobile-btn md:hidden"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              aria-expanded={mobileOpen}
            >
              <Menu size={18} />
            </button>
          </div>
        </motion.div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            ref={mobileRef}
            className="fixed inset-0 z-[260] flex flex-col bg-[var(--bg)] md:hidden"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.62, ease: [0.76, 0, 0.24, 1] }}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
          >
            <div className="flex items-center justify-between px-5 py-5">
              <Link href="/" className="display text-[24px] tracking-[-0.08em]" onClick={() => setMobileOpen(false)}>
                OM<span className="text-[var(--accent)]">.</span>
              </Link>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={(event) => toggleTheme(event)}
                  className="icon-btn"
                  aria-label="Toggle theme"
                >
                  {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
                </button>
                <button
                  ref={mobileCloseRef}
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  className="icon-btn"
                  aria-label="Close menu"
                >
                  <X size={20} />
                </button>
              </div>
            </div>

            <nav className="flex flex-1 flex-col justify-center px-5">
              {nav.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.18 + index * 0.06, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  className="border-t border-[var(--line)]"
                >
                  <Link
                    href={item.href}
                    onClick={(event) => {
                      setMobileOpen(false);
                      handleNav(event, item.id);
                    }}
                    className="group flex items-baseline justify-between py-5"
                  >
                    <span className="display text-[13vw] leading-none">{item.label}</span>
                    <span className="label flex items-center gap-2">
                      0{index + 1} <ArrowUpRight size={16} className="transition-transform group-hover:rotate-45" />
                    </span>
                  </Link>
                </motion.div>
              ))}
            </nav>

            <div className="space-y-4 px-5 pb-8 pt-4">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    setCommandOpen(true);
                  }}
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] px-3.5 py-2 font-mono text-[9px] uppercase tracking-[0.12em] text-[var(--muted)]"
                >
                  <Command size={11} /> Search / ⌘K
                </button>
                <Link
                  href="/resume"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] px-3.5 py-2 font-mono text-[9px] uppercase tracking-[0.12em] text-[var(--muted)]"
                >
                  <FileText size={11} /> Résumé
                </Link>
                <a
                  href={profile.cv}
                  download
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] px-3.5 py-2 font-mono text-[9px] uppercase tracking-[0.12em] text-[var(--muted)]"
                >
                  <Download size={11} /> CV
                </a>
              </div>
              <div className="flex items-end justify-between gap-4 border-t border-[var(--line)] pt-5">
                <div>
                  <p className="label mb-1.5">Say hello</p>
                  <a href={`mailto:${profile.email}`} className="text-sm underline decoration-[var(--line-strong)] underline-offset-4">
                    {profile.email}
                  </a>
                </div>
                <div className="flex flex-col items-end gap-1.5">
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-[var(--muted)]"
                  >
                    LinkedIn
                  </a>
                  <a href={profile.x} target="_blank" rel="noopener noreferrer" className="text-xs text-[var(--muted)]">
                    X / Twitter
                  </a>
                  <span className="label mt-1">Lagos, NG</span>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
