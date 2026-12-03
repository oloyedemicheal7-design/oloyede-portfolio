"use client";

import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  CornerDownLeft,
  MessageSquare,
  Sparkles,
  X,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useUI } from "@/components/providers/ui-provider";
import { useFocusTrap } from "@/lib/use-focus-trap";
import { answerQuestion, type AssistantAnswer, type AssistantLink } from "@/lib/assistant";
import { cn } from "@/lib/utils";

interface Message {
  id: number;
  role: "user" | "assistant";
  text: string;
  source?: string;
  links?: AssistantLink[];
  followUps?: string[];
}

const starterPrompts = [
  "What are your strongest projects?",
  "Do you have fintech experience?",
  "What AI work have you built?",
  "Can I see your CV?",
];

const welcome: Message = {
  id: 0,
  role: "assistant",
  text: "I answer only from Oloyede's CV, case studies and Lab status. Ask about experience, projects, verified outcomes, skills, AI work, education, availability or contact details.",
  source: "Portfolio assistant",
};

function LinkChip({ link, onNavigate }: { link: AssistantLink; onNavigate: () => void }) {
  const classes =
    "inline-flex items-center gap-1.5 rounded-full border border-[var(--line)] bg-[var(--bg)]/75 px-2.5 py-1.5 text-[10px] font-medium text-[var(--ink-soft)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]";
  if (link.external) {
    return (
      <a href={link.href} target="_blank" rel="noopener noreferrer" className={classes} onClick={onNavigate}>
        {link.label} <ArrowUpRight size={10} />
      </a>
    );
  }
  return (
    <Link href={link.href} onClick={onNavigate} className={classes}>
      {link.label} <ArrowRight size={10} />
    </Link>
  );
}

function Typing() {
  const reduce = useReducedMotion();
  return (
    <div className="flex items-center gap-1 rounded-2xl rounded-bl-sm border border-[var(--line)] bg-[var(--bg)]/80 px-3.5 py-3">
      {[0, 1, 2].map((index) => (
        <motion.span
          key={index}
          className="h-1.5 w-1.5 rounded-full bg-[var(--muted)]"
          animate={reduce ? undefined : { opacity: [0.35, 1, 0.35], y: [0, -2, 0] }}
          transition={{ duration: 1, repeat: Infinity, delay: index * 0.15 }}
        />
      ))}
    </div>
  );
}

export function Assistant() {
  const { assistantOpen, setAssistantOpen } = useUI();
  const reduce = useReducedMotion();
  const [messages, setMessages] = useState<Message[]>([welcome]);
  const [input, setInput] = useState("");
  const [thinking, setThinking] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const logRef = useRef<HTMLDivElement>(null);
  const timerRef = useRef<number | null>(null);
  const idRef = useRef(2);
  useFocusTrap(assistantOpen, panelRef, inputRef);

  useEffect(() => {
    if (!assistantOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setAssistantOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [assistantOpen, setAssistantOpen]);

  useEffect(() => {
    if (!assistantOpen) return;
    const timer = window.setTimeout(() => inputRef.current?.focus(), 120);
    return () => window.clearTimeout(timer);
  }, [assistantOpen]);

  useEffect(() => {
    if (!logRef.current) return;
    logRef.current.scrollTo({ top: logRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, thinking]);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const ask = (question: string) => {
    const clean = question.trim();
    if (!clean || thinking) return;
    idRef.current += 2;
    const userId = idRef.current - 1;
    const answerId = idRef.current;
    const userMessage: Message = { id: userId, role: "user", text: clean };
    setMessages((current) => [...current, userMessage]);
    setInput("");
    setThinking(true);
    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => {
      const answer: AssistantAnswer = answerQuestion(clean);
      setMessages((current) => [
        ...current,
        {
          id: answerId,
          role: "assistant",
          text: answer.text,
          source: answer.source,
          links: answer.links,
          followUps: answer.followUps,
        },
      ]);
      setThinking(false);
    }, 420);
  };

  const last = messages[messages.length - 1];
  const suggestions =
    messages.length === 1
      ? starterPrompts
      : last?.followUps?.slice(0, 3) ?? starterPrompts.slice(0, 2);

  return (
    <>
      <AnimatePresence>
        {!assistantOpen && (
          <motion.button
            type="button"
            onClick={() => setAssistantOpen(true)}
            initial={reduce ? false : { opacity: 0, y: 14, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? undefined : { opacity: 0, y: 10, scale: 0.96 }}
            transition={{ type: "spring", stiffness: 320, damping: 26 }}
            className="glass fixed bottom-5 right-4 z-[235] flex h-11 w-11 items-center justify-center gap-2.5 rounded-full text-[11px] font-medium shadow-[0_18px_50px_rgba(0,0,0,0.16)] transition-colors hover:border-[var(--accent)]/40 sm:h-auto sm:w-auto sm:justify-start sm:py-2.5 sm:pl-3.5 sm:pr-4 md:bottom-6 md:right-6"
            aria-label="Ask my portfolio assistant"
            title="Ask my portfolio assistant"
            data-cursor="Ask"
          >
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[var(--ink)] text-[var(--bg)]">
              <Sparkles size={12} />
            </span>
            <span className="hidden sm:inline">Ask my portfolio</span>
            <span className="hidden h-1 w-1 rounded-full bg-[var(--accent)] sm:block" />
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {assistantOpen && (
          <motion.div
            className="fixed inset-0 z-[310] flex items-end justify-end p-0 md:items-end md:p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
          >
            <button
              type="button"
              className="absolute inset-0 bg-[#050506]/45 backdrop-blur-[5px]"
              onClick={() => setAssistantOpen(false)}
              aria-label="Close portfolio assistant"
              tabIndex={-1}
            />
            <motion.div
              ref={panelRef}
              role="dialog"
              aria-modal="true"
              aria-label="Portfolio assistant"
              data-lenis-prevent
              className="glass-panel relative flex h-[min(88vh,680px)] w-full flex-col overflow-hidden rounded-t-[1.5rem] md:h-[min(82vh,660px)] md:max-w-[430px] md:rounded-[1.5rem]"
              initial={reduce ? false : { opacity: 0, y: 34, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={reduce ? undefined : { opacity: 0, y: 24, scale: 0.99 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            >
              <div className="flex items-start justify-between gap-4 border-b border-[var(--line)] px-4 py-3.5">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[var(--ink)] text-[var(--bg)]">
                    <MessageSquare size={14} />
                  </span>
                  <div>
                    <p className="text-[12px] font-medium leading-tight">Ask my portfolio</p>
                    <p className="font-mono text-[8px] uppercase tracking-[0.1em] text-[var(--muted)]">
                      CV · case studies · Lab
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setAssistantOpen(false)}
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--line)] text-[var(--muted)] transition-colors hover:bg-[var(--ink)] hover:text-[var(--bg)]"
                  aria-label="Close portfolio assistant"
                >
                  <X size={14} />
                </button>
              </div>

              <div
                ref={logRef}
                className="flex-1 space-y-3 overflow-y-auto overscroll-contain px-4 py-4"
                aria-live="polite"
                aria-label="Conversation"
              >
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={cn(
                      "flex",
                      message.role === "user" ? "justify-end" : "justify-start",
                    )}
                  >
                    <div
                      className={cn(
                        "max-w-[92%]",
                        message.role === "user" ? "text-right" : "text-left",
                      )}
                    >
                      <div
                        className={cn(
                          "rounded-2xl border px-3.5 py-2.5 text-[11.5px] leading-relaxed",
                          message.role === "user"
                            ? "rounded-br-sm border-[var(--ink)] bg-[var(--ink)] text-[var(--bg)]"
                            : "rounded-bl-sm border-[var(--line)] bg-[var(--bg)]/80 text-[var(--ink-soft)]",
                        )}
                      >
                        {message.text.split("\n").map((line, lineIndex) => (
                          <p key={`${message.id}-${lineIndex}`} className={lineIndex > 0 ? "mt-1.5" : undefined}>
                            {line}
                          </p>
                        ))}
                      </div>
                      {message.source && (
                        <p className="mt-1.5 px-1 font-mono text-[7.5px] uppercase tracking-[0.1em] text-[var(--faint)]">
                          Source: {message.source}
                        </p>
                      )}
                      {message.links && message.links.length > 0 && (
                        <div className="mt-2 flex flex-wrap gap-1.5">
                          {message.links.map((link) => (
                            <LinkChip key={`${link.href}-${link.label}`} link={link} onNavigate={() => setAssistantOpen(false)} />
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
                {thinking && (
                  <div className="flex justify-start">
                    <Typing />
                  </div>
                )}
              </div>

              <div className="border-t border-[var(--line)] px-4 pb-3 pt-3">
                {!thinking && suggestions.length > 0 && (
                  <div className="no-scrollbar mb-2 flex gap-1.5 overflow-x-auto">
                    {suggestions.map((suggestion) => (
                      <button
                        key={suggestion}
                        type="button"
                        onClick={() => ask(suggestion)}
                        className="shrink-0 rounded-full border border-[var(--line)] bg-[var(--bg)]/60 px-2.5 py-1 text-[9.5px] text-[var(--muted)] transition-colors hover:border-[var(--line-strong)] hover:text-[var(--ink)]"
                      >
                        {suggestion}
                      </button>
                    ))}
                  </div>
                )}
                <form
                  onSubmit={(event) => {
                    event.preventDefault();
                    ask(input);
                  }}
                  className="flex items-center gap-2 rounded-xl border border-[var(--line)] bg-[var(--bg)]/75 px-3 py-2 focus-within:border-[var(--line-strong)] focus-within:ring-1 focus-within:ring-[var(--accent)]/25"
                >
                  <input
                    ref={inputRef}
                    value={input}
                    onChange={(event) => setInput(event.target.value)}
                    placeholder="Ask about experience, projects, skills…"
                    className="assistant-input min-w-0 flex-1 bg-transparent text-[11.5px] text-[var(--ink)] outline-none placeholder:text-[var(--faint)]"
                    aria-label="Ask about Oloyede's experience, projects, skills or verified outcomes"
                  />
                  <button
                    type="submit"
                    disabled={!input.trim() || thinking}
                    className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[var(--ink)] text-[var(--bg)] transition-colors hover:bg-[var(--accent)] hover:text-white disabled:opacity-40"
                    aria-label="Send question"
                  >
                    <CornerDownLeft size={12} />
                  </button>
                </form>
                <p className="mt-2 px-1 text-[8px] leading-relaxed text-[var(--faint)]">
                  Retrieved from the 2026 CV, case studies and Lab status. No invented clients,
                  metrics or outcomes. If it is not in the material, I will say so.
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
