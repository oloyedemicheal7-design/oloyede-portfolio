"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, Check, CircleDot, Play, RefreshCw } from "lucide-react";
import { useState } from "react";
import { Reveal, WordsReveal } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";

type Stage = "think" | "design" | "build";

const stages: { key: Stage; label: string; number: string; body: string }[] = [
  {
    key: "think",
    label: "Think",
    number: "01",
    body: "Frame the problem, the constraints and the decision. Requirements, PRDs, prioritisation and UAT are part of the design work.",
  },
  {
    key: "design",
    label: "Design",
    number: "02",
    body: "Turn the rule system into an interface. Interaction design, systems thinking and the Figma craft to make it real.",
  },
  {
    key: "build",
    label: "Build",
    number: "03",
    body: "Close the gap between the file and the product. Functional prototypes and shipped interfaces in the browser.",
  },
];

const thinkNotes = [
  {
    key: "work",
    label: "The work",
    text: "Corporate teams move high-volume payments, manage beneficiaries and route multi-level approvals through fragmented tools.",
  },
  {
    key: "constraint",
    label: "The constraint",
    text: "Role-based access, approval limits and audit requirements. Clarity cannot come at the cost of control.",
  },
  {
    key: "question",
    label: "The question",
    text: "How might we make a regulated approval flow feel legible without weakening the rules underneath it?",
  },
];

const buildSteps = [
  "Compile the component tree",
  "Mount the approval state",
  "Run the interaction check",
];

export function PracticeSection() {
  const [stage, setStage] = useState<Stage>("think");
  const reduce = useReducedMotion();

  const onTabKey = (event: React.KeyboardEvent, index: number) => {
    if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
    event.preventDefault();
    const next =
      event.key === "Home"
        ? 0
        : event.key === "End"
          ? stages.length - 1
          : (index + (event.key === "ArrowRight" ? 1 : -1) + stages.length) % stages.length;
    setStage(stages[next].key);
    const target = document.getElementById(`practice-tab-${stages[next].key}`);
    target?.focus();
  };

  return (
    <section
      id="practice"
      className="relative scroll-mt-24 overflow-hidden bg-[var(--ink)] py-20 text-[var(--bg)] md:py-28"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 -top-40 h-[34rem] w-[34rem] rounded-full opacity-30 blur-3xl"
        style={{ background: "radial-gradient(circle at 40% 40%, var(--accent), transparent 65%)" }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.14]"
        style={{
          backgroundImage:
            "linear-gradient(currentColor 1px, transparent 1px), linear-gradient(90deg, currentColor 1px, transparent 1px)",
          backgroundSize: "12.5% 120px",
          maskImage: "radial-gradient(80% 80% at 30% 30%, #000, transparent 100%)",
        }}
      />

      <div className="container-x relative">
        <div className="grid gap-8 border-b border-white/15 pb-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Reveal>
              <p className="mb-5 inline-flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.18em] text-white/50">
                <span className="h-1 w-1 rounded-full bg-[var(--accent)]" />
                02 — The practice
              </p>
            </Reveal>
            <h2 className="display text-[clamp(2.5rem,5.2vw,5.4rem)]">
              <WordsReveal text="Think. Design. Build." />
              <br />
              <span className="serif text-white/55">One accountable builder.</span>
            </h2>
          </div>
          <div className="lg:col-span-5">
            <Reveal delay={0.1}>
              <p className="max-w-md text-pretty text-[14px] leading-relaxed text-white/60 lg:ml-auto">
                A small interactive look at how the three capabilities connect. Change the stage;
                the work changes with it.
              </p>
            </Reveal>
          </div>
        </div>

        <div className="mt-8 grid gap-4 lg:grid-cols-12 lg:gap-6">
          <div className="lg:col-span-4">
            <div role="tablist" aria-label="Practice stages" className="flex gap-2 lg:flex-col">
              {stages.map((item, index) => {
                const active = stage === item.key;
                return (
                  <button
                    key={item.key}
                    id={`practice-tab-${item.key}`}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    aria-controls={`practice-panel-${item.key}`}
                    tabIndex={active ? 0 : -1}
                    onClick={() => setStage(item.key)}
                    onKeyDown={(event) => onTabKey(event, index)}
                    className={cn(
                      "group relative flex-1 overflow-hidden rounded-xl border px-3 py-3 text-left transition-colors lg:flex-none lg:px-4 lg:py-4",
                      active
                        ? "border-white/20 bg-[var(--bg)] text-[var(--ink)]"
                        : "border-white/15 text-white/60 hover:border-white/30 hover:text-white",
                    )}
                  >
                    {active && (
                      <motion.span
                        layoutId="practice-active"
                        className="absolute inset-0 -z-0 bg-[var(--bg)]"
                        transition={{ type: "spring", stiffness: 380, damping: 34 }}
                      />
                    )}
                    <span className="relative z-10 flex items-center justify-between gap-2">
                      <span className="flex items-center gap-2">
                        <span
                          className={cn(
                            "font-mono text-[9px]",
                            active ? "text-[var(--accent)]" : "text-white/35",
                          )}
                        >
                          {item.number}
                        </span>
                        <span className="text-[13px] font-medium">{item.label}</span>
                      </span>
                      <ArrowUpRight
                        size={13}
                        className={cn(
                          "transition-transform",
                          active ? "text-[var(--accent)]" : "text-white/30 group-hover:-translate-y-0.5 group-hover:translate-x-0.5",
                        )}
                      />
                    </span>
                    {!active && <span className="sr-only">Switch to {item.label}</span>}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-8">
            <div className="relative overflow-hidden rounded-[1.5rem] border border-white/15">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={stage}
                  id={`practice-panel-${stage}`}
                  role="tabpanel"
                  aria-labelledby={`practice-tab-${stage}`}
                  initial={reduce ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduce ? undefined : { opacity: 0, y: -10 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="bg-[var(--bg)] p-4 text-[var(--ink)] md:p-6"
                >
                  {stage === "think" && <ThinkCanvas />}
                  {stage === "design" && <DesignCanvas />}
                  {stage === "build" && <BuildCanvas />}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/15 pt-4">
          <p className="max-w-2xl text-[11px] leading-relaxed text-white/50">
            {stages.find((item) => item.key === stage)?.body}
          </p>
          <p className="font-mono text-[8px] uppercase tracking-[0.14em] text-white/35">
            Source: portfolio practice + CV 2026
          </p>
        </div>
      </div>
    </section>
  );
}

function ThinkCanvas() {
  const [active, setActive] = useState(thinkNotes[0].key);
  const note = thinkNotes.find((item) => item.key === active) ?? thinkNotes[0];

  return (
    <div className="grid gap-4 md:grid-cols-12 md:gap-5">
      <div className="md:col-span-5">
        <p className="font-mono text-[8px] uppercase tracking-[0.14em] text-[var(--faint)]">
          Problem frame / corporate banking
        </p>
        <div className="mt-4 space-y-1.5">
          {thinkNotes.map((item) => (
            <button
              key={item.key}
              type="button"
              onClick={() => setActive(item.key)}
              className={cn(
                "flex w-full items-center justify-between gap-3 rounded-lg border px-3 py-2.5 text-left transition-colors",
                active === item.key
                  ? "border-[var(--ink)] bg-[var(--ink)] text-[var(--bg)]"
                  : "border-[var(--line)] text-[var(--ink-soft)] hover:border-[var(--line-strong)]",
              )}
              aria-pressed={active === item.key}
            >
              <span className="text-[11.5px]">{item.label}</span>
              <CircleDot size={11} className={active === item.key ? "text-[var(--accent)]" : "text-[var(--faint)]"} />
            </button>
          ))}
        </div>
      </div>
      <div className="md:col-span-7">
        <div className="flex h-full flex-col justify-between rounded-xl border border-[var(--line)] bg-[var(--bg-elev)]/70 p-4">
          <div>
            <p className="font-mono text-[8px] uppercase tracking-[0.14em] text-[var(--accent)]">
              {note.label}
            </p>
            <AnimatePresence mode="wait" initial={false}>
              <motion.p
                key={note.key}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.22 }}
                className="mt-3 text-[15px] leading-relaxed tracking-[-0.015em] text-[var(--ink-soft)]"
              >
                {note.text}
              </motion.p>
            </AnimatePresence>
          </div>
          <div className="mt-6 flex items-center justify-between border-t border-[var(--line)] pt-3">
            <span className="font-mono text-[8px] uppercase tracking-[0.12em] text-[var(--faint)]">
              Verified case context
            </span>
            <span className="text-[9px] text-[var(--muted)]">Corporate banking case</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function DesignCanvas() {
  const [surface, setSurface] = useState(false);

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="font-mono text-[8px] uppercase tracking-[0.14em] text-[var(--faint)]">
            Design decision / progressive disclosure
          </p>
          <p className="mt-1 text-[12px] text-[var(--muted)]">
            Show the fields that matter. Keep depth on demand.
          </p>
        </div>
        <div className="flex rounded-full border border-[var(--line)] p-0.5" role="group" aria-label="Design fidelity">
          {[
            { label: "Structure", value: false },
            { label: "Surface", value: true },
          ].map((option) => (
            <button
              key={option.label}
              type="button"
              onClick={() => setSurface(option.value)}
              className={cn(
                "rounded-full px-3 py-1.5 text-[10px] transition-colors",
                surface === option.value
                  ? "bg-[var(--ink)] text-[var(--bg)]"
                  : "text-[var(--muted)] hover:text-[var(--ink)]",
              )}
              aria-pressed={surface === option.value}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-4 grid gap-3 md:grid-cols-12">
        <div className="relative overflow-hidden rounded-xl border border-[var(--line)] bg-[var(--bg-deep)] p-4 md:col-span-8">
          <div className="flex items-center justify-between border-b border-[var(--line)] pb-3">
            <div className="flex items-center gap-2">
              <span className={cn("h-6 w-6 rounded-md", surface ? "bg-[var(--ink)]" : "border border-dashed border-[var(--line-strong)]")} />
              <div>
                <p className={cn("text-[10px] font-medium", surface ? "text-[var(--ink)]" : "text-[var(--muted)]")}>
                  Payment approval
                </p>
                <p className="font-mono text-[7px] uppercase tracking-[0.1em] text-[var(--faint)]">
                  {surface ? "Ready for review" : "Structure"}
                </p>
              </div>
            </div>
            <span
              className={cn(
                "rounded-full px-2 py-1 font-mono text-[7px] uppercase tracking-[0.1em]",
                surface
                  ? "bg-[var(--success)]/10 text-[var(--success)]"
                  : "border border-dashed border-[var(--line-strong)] text-[var(--faint)]",
              )}
            >
              {surface ? "In review" : "State"}
            </span>
          </div>
          <div className="mt-3 grid gap-2">
            {["Beneficiary", "Payment details", "Approval chain", "Audit trail"].map((field, index) => (
              <div
                key={field}
                className={cn(
                  "flex items-center justify-between gap-3 rounded-lg px-3 py-2",
                  surface ? "border border-[var(--line)] bg-[var(--bg)]" : "border border-dashed border-[var(--line)]",
                )}
              >
                <span className={cn("text-[10px]", surface ? "text-[var(--ink-soft)]" : "text-[var(--faint)]")}>
                  {field}
                </span>
                {surface ? (
                  <span className="text-[9px] text-[var(--muted)]">
                    {index === 2 ? "2 levels" : index === 3 ? "Recorded" : index === 0 ? "Verified" : "Complete"}
                  </span>
                ) : (
                  <span className="h-1.5 w-12 rounded-full bg-[var(--line)]" />
                )}
              </div>
            ))}
          </div>
          <div className="mt-3 flex items-center justify-between border-t border-[var(--line)] pt-3">
            <span className="font-mono text-[7px] uppercase tracking-[0.1em] text-[var(--faint)]">
              Audit trail preserved
            </span>
            <span className="rounded-full bg-[var(--ink)] px-2.5 py-1 text-[8px] text-[var(--bg)]">
              {surface ? "Approve" : "Action"}
            </span>
          </div>
        </div>
        <div className="flex flex-col justify-between rounded-xl border border-[var(--line)] bg-[var(--bg-elev)]/70 p-4 md:col-span-4">
          <div>
            <p className="font-mono text-[8px] uppercase tracking-[0.14em] text-[var(--accent)]">
              The decision
            </p>
            <p className="mt-3 text-[13px] leading-relaxed tracking-[-0.01em] text-[var(--ink-soft)]">
              Enterprise forms can carry 40 fields. The default view shows the 8–12 that matter.
            </p>
          </div>
          <p className="mt-5 border-t border-[var(--line)] pt-3 text-[9px] leading-relaxed text-[var(--faint)]">
            Progressive disclosure pattern from the ITSM case study.
          </p>
        </div>
      </div>
    </div>
  );
}

function BuildCanvas() {
  const [step, setStep] = useState(0);

  const run = () => {
    setStep(0);
    let index = 0;
    const timer = window.setInterval(() => {
      index += 1;
      setStep(index);
      if (index >= 3) window.clearInterval(timer);
    }, 380);
  };

  return (
    <div className="grid gap-4 md:grid-cols-12 md:gap-5">
      <div className="md:col-span-5">
        <p className="font-mono text-[8px] uppercase tracking-[0.14em] text-[var(--faint)]">
          Build / prototype to product
        </p>
        <div className="mt-4 rounded-xl border border-[var(--line)] bg-[#0c0d0e] p-4 font-mono text-[10px] leading-relaxed text-white/70">
          <p className="text-white/35">$ npm run build</p>
          {buildSteps.map((item, index) => (
            <p key={item} className="mt-1.5 flex items-center gap-2">
              <span
                className={cn(
                  "flex h-3.5 w-3.5 items-center justify-center rounded-full border text-[7px]",
                  step > index
                    ? "border-[var(--success)] bg-[var(--success)] text-black"
                    : "border-white/20 text-white/30",
                )}
              >
                {step > index ? <Check size={7} /> : ""}
              </span>
              <span className={step > index ? "text-white/75" : "text-white/35"}>{item}</span>
            </p>
          ))}
          {step >= 3 && <p className="mt-2 text-[var(--success)]">Ready. Interaction mounted.</p>}
        </div>
        <button
          type="button"
          onClick={run}
          className="mt-3 inline-flex items-center gap-2 rounded-full bg-[var(--ink)] px-3.5 py-2 text-[10px] font-medium text-[var(--bg)] transition-colors hover:bg-[var(--accent)] hover:text-white"
        >
          {step >= 3 ? <RefreshCw size={11} /> : <Play size={11} />}
          {step >= 3 ? "Run again" : "Ship it"}
        </button>
      </div>
      <div className="md:col-span-7">
        <div className="flex h-full flex-col justify-between rounded-xl border border-[var(--line)] bg-[var(--bg-elev)]/70 p-4">
          <div>
            <div className="flex items-center justify-between">
              <p className="font-mono text-[8px] uppercase tracking-[0.14em] text-[var(--faint)]">
                Live interaction
              </p>
              <span className="flex items-center gap-1.5 rounded-full bg-[var(--success)]/10 px-2 py-1 font-mono text-[7px] uppercase tracking-[0.1em] text-[var(--success)]">
                <span className="h-1 w-1 rounded-full bg-[var(--success)]" />
                {step >= 3 ? "Built" : "Draft"}
              </span>
            </div>
            <div className="mt-5 rounded-lg border border-[var(--line)] bg-[var(--bg)] p-3">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[var(--ink)] text-[var(--bg)]">
                    <Check size={12} />
                  </span>
                  <div>
                    <p className="text-[11px] font-medium">Approval component</p>
                    <p className="font-mono text-[7px] text-[var(--faint)]">State · review → approved</p>
                  </div>
                </div>
                <span className="text-[9px] text-[var(--muted)]">shipped</span>
              </div>
            </div>
            <p className="mt-4 text-[12px] leading-relaxed text-[var(--ink-soft)]">
              A prototype that runs is a better argument than a mockup that doesn&apos;t. The build
              closes the handoff gap.
            </p>
          </div>
          <p className="mt-5 border-t border-[var(--line)] pt-3 font-mono text-[8px] uppercase tracking-[0.1em] text-[var(--faint)]">
            Next.js · React · TypeScript · Tailwind · Supabase
          </p>
        </div>
      </div>
    </div>
  );
}
