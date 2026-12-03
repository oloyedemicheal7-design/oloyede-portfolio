"use client";

import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  Briefcase,
  Command as CommandIcon,
  MessageSquare,
  Copy,
  Download,
  FileText,
  FlaskConical,
  FolderOpen,
  Linkedin,
  Mail,
  Moon,
  Search,
  User,
} from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { nav, profile, projects } from "@/lib/data";
import { useUI } from "@/components/providers/ui-provider";
import { useTheme } from "@/components/providers/theme-provider";
import { useSmoothScroll } from "@/components/providers/smooth-scroll";
import { useFocusTrap } from "@/lib/use-focus-trap";
import { cn } from "@/lib/utils";

type Group = "Navigate" | "Projects" | "Actions";

interface Item {
  id: string;
  label: string;
  group: Group;
  hint?: string;
  icon: React.ReactNode;
  keywords?: string;
  perform: () => void;
}

const groupOrder: Group[] = ["Navigate", "Projects", "Actions"];

export function CommandMenu() {
  const { commandOpen, setCommandOpen, copyEmail, showToast, setRecruiterOpen, setAssistantOpen } = useUI();
  const { theme, toggleTheme } = useTheme();
  const { scrollTo } = useSmoothScroll();
  const router = useRouter();
  const pathname = usePathname();
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  useFocusTrap(commandOpen, panelRef, inputRef);

  const close = () => {
    setCommandOpen(false);
    setQuery("");
    setActiveIndex(0);
  };

  const go = (href: string) => {
    if (href.startsWith("/#")) {
      const id = href.replace("/#", "");
      if (pathname === "/") {
        scrollTo(`#${id}`);
        window.history.replaceState(null, "", href);
      } else {
        router.push(href);
      }
    } else {
      router.push(href);
    }
    close();
  };

  const items = useMemo<Item[]>(() => {
    const iconNav: Record<string, React.ReactNode> = {
      Work: <FolderOpen size={15} />,
      About: <User size={15} />,
      Lab: <FlaskConical size={15} />,
      Experience: <Briefcase size={15} />,
      Contact: <Mail size={15} />,
    };
    const navigateItems: Item[] = nav.map((item) => ({
      id: `nav-${item.id}`,
      label: item.label,
      group: "Navigate" as Group,
      hint: item.href,
      icon: iconNav[item.label],
      keywords: `${item.label} page section`,
      perform: () => go(item.href),
    }));

    const projectItems: Item[] = projects.map((project) => ({
      id: `project-${project.slug}`,
      label: project.shortTitle,
      group: "Projects" as Group,
      hint: `${project.company} · ${project.year}`,
      icon: <ArrowRight size={15} />,
      keywords: `${project.title} ${project.industry} ${project.tags.join(" ")}`,
      perform: () => go(`/work/${project.slug}`),
    }));

    const actionItems: Item[] = [
      {
        id: "action-recruiter",
        label: "Recruiter mode",
        group: "Actions",
        hint: "60-second summary",
        icon: <Briefcase size={15} />,
        keywords: "recruiter hiring summary cv roles achievements",
        perform: () => {
          setRecruiterOpen(true);
          close();
        },
      },
      {
        id: "action-assistant",
        label: "Ask my portfolio",
        group: "Actions",
        hint: "CV + case studies only",
        icon: <MessageSquare size={15} />,
        keywords: "ask assistant questions chat experience projects",
        perform: () => {
          setAssistantOpen(true);
          close();
        },
      },
      {
        id: "action-all-work",
        label: "Browse all work",
        group: "Actions",
        hint: "/work",
        icon: <FolderOpen size={15} />,
        keywords: "projects archive portfolio case studies",
        perform: () => go("/work"),
      },
      {
        id: "action-lab",
        label: "Open The Lab",
        group: "Actions",
        hint: "Experiments & prototypes",
        icon: <FlaskConical size={15} />,
        keywords: "lab experiments prototypes ai",
        perform: () => go("/lab"),
      },
      {
        id: "action-resume",
        label: "View résumé",
        group: "Actions",
        hint: "Interactive preview",
        icon: <FileText size={15} />,
        keywords: "cv curriculum vitae resume view",
        perform: () => go("/resume"),
      },
      {
        id: "action-download",
        label: "Download CV",
        group: "Actions",
        hint: "PDF",
        icon: <Download size={15} />,
        keywords: "cv curriculum vitae resume download pdf",
        perform: () => {
          const anchor = document.createElement("a");
          anchor.href = profile.cv;
          anchor.download = "Oloyede_Micheal_CV_2026.pdf";
          document.body.appendChild(anchor);
          anchor.click();
          anchor.remove();
          showToast("Downloading CV");
          close();
        },
      },
      {
        id: "action-copy",
        label: "Copy email address",
        group: "Actions",
        hint: profile.email,
        icon: <Copy size={15} />,
        keywords: "email copy contact mail",
        perform: () => {
          void copyEmail();
          close();
        },
      },
      {
        id: "action-linkedin",
        label: "Open LinkedIn",
        group: "Actions",
        hint: "New tab",
        icon: <Linkedin size={15} />,
        keywords: "linkedin social professional",
        perform: () => {
          window.open(profile.linkedin, "_blank", "noopener,noreferrer");
          close();
        },
      },
      {
        id: "action-theme",
        label: theme === "dark" ? "Switch to light mode" : "Switch to dark mode",
        group: "Actions",
        hint: "Appearance",
        icon: <Moon size={15} />,
        keywords: "theme dark light appearance mode",
        perform: () => {
          toggleTheme();
          close();
        },
      },
      {
        id: "action-email",
        label: "Email me",
        group: "Actions",
        hint: profile.email,
        icon: <Mail size={15} />,
        keywords: "contact email hire message",
        perform: () => {
          window.location.href = `mailto:${profile.email}`;
          close();
        },
      },
    ];

    return [...navigateItems, ...projectItems, ...actionItems];
  }, [pathname, theme]); // eslint-disable-line react-hooks/exhaustive-deps

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter((item) =>
      `${item.label} ${item.hint ?? ""} ${item.keywords ?? ""}`.toLowerCase().includes(q),
    );
  }, [items, query]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- reset the highlight when the query changes
    setActiveIndex(0);
  }, [query, commandOpen]);

  useEffect(() => {
    if (!commandOpen) return;
    const timer = window.setTimeout(() => inputRef.current?.focus(), 80);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = previous;
    };
  }, [commandOpen]);

  useEffect(() => {
    if (!commandOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        close();
      }
      if (event.key === "ArrowDown") {
        event.preventDefault();
        setActiveIndex((index) => (index + 1) % Math.max(filtered.length, 1));
      }
      if (event.key === "ArrowUp") {
        event.preventDefault();
        setActiveIndex((index) => (index - 1 + filtered.length) % Math.max(filtered.length, 1));
      }
      if (event.key === "Enter") {
        event.preventDefault();
        filtered[activeIndex]?.perform();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [commandOpen, filtered, activeIndex]); // eslint-disable-line react-hooks/exhaustive-deps

  let runningIndex = -1;
  const activeId = filtered[activeIndex] ? `command-${filtered[activeIndex].id}` : undefined;

  return (
    <AnimatePresence>
      {commandOpen && (
        <motion.div
          className="fixed inset-0 z-[270] flex items-start justify-center px-3 pt-[12vh] md:pt-[16vh]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          role="presentation"
        >
          <button
            type="button"
            className="absolute inset-0 bg-[#050506]/45 backdrop-blur-[6px]"
            onClick={close}
            aria-label="Close command menu"
            tabIndex={-1}
          />

          <motion.div
            initial={{ opacity: 0, y: -14, scale: 0.98, filter: "blur(8px)" }}
            animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0)" }}
            exit={{ opacity: 0, y: -8, scale: 0.985, filter: "blur(6px)" }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            ref={panelRef}
            className="glass-panel relative w-full max-w-[670px] overflow-hidden rounded-[1.35rem]"
            role="dialog"
            aria-modal="true"
            aria-label="Command menu"
          >
            <div className="flex items-center gap-3 border-b border-[var(--line)] px-5 py-4">
              <Search size={17} className="shrink-0 text-[var(--muted)]" />
              <input
                ref={inputRef}
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search projects, actions, pages…"
                className="w-full bg-transparent text-[15px] text-[var(--ink)] outline-none placeholder:text-[var(--faint)]"
                aria-label="Search commands"
                aria-controls="command-results"
                aria-activedescendant={activeId}
                autoComplete="off"
                spellCheck={false}
              />
              <kbd className="hidden rounded-md border border-[var(--line)] bg-[var(--bg)]/50 px-1.5 py-1 font-mono text-[9px] uppercase tracking-[0.08em] text-[var(--muted)] sm:block">
                Esc
              </kbd>
            </div>

            <div
              id="command-results"
              className="max-h-[min(58vh,520px)] overflow-y-auto overscroll-contain p-2"
              role="listbox"
              aria-label="Command results"
            >
              {filtered.length === 0 && (
                <div className="px-4 py-10 text-center">
                  <p className="text-sm text-[var(--ink-soft)]">No results for “{query}”</p>
                  <p className="label mt-2">Try “work”, “lab”, “cv” or “email”</p>
                </div>
              )}

              {groupOrder.map((group) => {
                const groupItems = filtered.filter((item) => item.group === group);
                if (!groupItems.length) return null;
                return (
                  <div key={group} className="mb-1.5">
                    <p className="label px-3 pb-1.5 pt-2.5">{group}</p>
                    {groupItems.map((item) => {
                      runningIndex += 1;
                      const index = runningIndex;
                      const isActive = index === activeIndex;
                      return (
                        <button
                          key={item.id}
                          id={`command-${item.id}`}
                          type="button"
                          role="option"
                          aria-selected={isActive}
                          onMouseEnter={() => setActiveIndex(index)}
                          onClick={item.perform}
                          className={cn(
                            "flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-colors",
                            isActive ? "bg-[var(--ink)] text-[var(--bg)]" : "text-[var(--ink-soft)] hover:bg-[var(--ink)]/[0.05]",
                          )}
                        >
                          <span
                            className={cn(
                              "flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border",
                              isActive
                                ? "border-white/15 bg-white/10 text-[var(--bg)]"
                                : "border-[var(--line)] bg-[var(--bg)]/40 text-[var(--muted)]",
                            )}
                          >
                            {item.icon}
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="block truncate text-[13.5px] font-medium">{item.label}</span>
                            {item.hint && (
                              <span
                                className={cn(
                                  "block truncate font-mono text-[10px] tracking-[0.02em]",
                                  isActive ? "text-[var(--bg)]/60" : "text-[var(--faint)]",
                                )}
                              >
                                {item.hint}
                              </span>
                            )}
                          </span>
                          {isActive && <ArrowRight size={14} className="shrink-0 opacity-70" />}
                        </button>
                      );
                    })}
                  </div>
                );
              })}
            </div>

            <div className="flex items-center justify-between gap-3 border-t border-[var(--line)] px-5 py-3">
              <div className="flex items-center gap-3 font-mono text-[9px] uppercase tracking-[0.08em] text-[var(--faint)]">
                <span className="flex items-center gap-1">
                  <kbd className="rounded border border-[var(--line)] px-1 py-0.5">↑</kbd>
                  <kbd className="rounded border border-[var(--line)] px-1 py-0.5">↓</kbd>
                  navigate
                </span>
                <span className="flex items-center gap-1">
                  <kbd className="rounded border border-[var(--line)] px-1 py-0.5">↵</kbd>
                  open
                </span>
              </div>
              <span className="flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.08em] text-[var(--faint)]">
                <CommandIcon size={10} /> K to toggle
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
