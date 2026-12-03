"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  Check,
  ChevronRight,
  CircleDot,
  RotateCcw,
  ShieldCheck,
  Upload,
  Wrench,
} from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { hasProjectDemo } from "@/lib/demos";

const demoTitles: Record<string, string> = {
  "corporate-banking": "Multi-level approval",
  "gazelle-digital-loan": "Loan application flow",
  "itsm-platform": "Incident triage",
};

export function ProjectDemo({ slug }: { slug: string }) {
  if (!hasProjectDemo(slug)) return null;

  return (
    <section id="demo" className="scroll-mt-28 border-t border-[var(--line)] py-12 md:py-16">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="kicker accent mb-2">Interactive reconstruction</p>
          <h2 className="editorial-title text-[clamp(1.8rem,3.2vw,2.8rem)]">
            {demoTitles[slug]}
          </h2>
        </div>
        <p className="max-w-sm text-[10.5px] leading-relaxed text-[var(--muted)]">
          A small interactive representation of the product pattern. It is not connected to client
          data or a live service.
        </p>
      </div>
      <div className="overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--bg-elev)]/55">
        {slug === "corporate-banking" && <CorporateDemo />}
        {slug === "gazelle-digital-loan" && <GazelleDemo />}
        {slug === "itsm-platform" && <ItsmDemo />}
      </div>
    </section>
  );
}

function DemoHeader({
  label,
  status,
  children,
}: {
  label: string;
  status: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--line)] px-4 py-3 md:px-5">
      <p className="font-mono text-[8px] uppercase tracking-[0.14em] text-[var(--faint)]">{label}</p>
      <div className="flex items-center gap-3">
        {children}
        <span className="rounded-full border border-[var(--line)] bg-[var(--bg)] px-2.5 py-1 font-mono text-[8px] uppercase tracking-[0.1em] text-[var(--muted)]">
          {status}
        </span>
      </div>
    </div>
  );
}

function CorporateDemo() {
  const [role, setRole] = useState<"initiator" | "approver">("initiator");
  const [stage, setStage] = useState(0);
  const reduce = useReducedMotion();
  const status = ["Awaiting submission", "With Level 1", "With Level 2", "Approved"][stage];

  const act = () => {
    if (stage === 0) setStage(1);
    else if (stage === 1 || stage === 2) setStage(stage + 1);
  };

  return (
    <div>
      <DemoHeader label="Corporate banking / approvals" status={status}>
        <div className="flex rounded-full border border-[var(--line)] p-0.5" role="group" aria-label="Demo role">
          {[
            { label: "Initiator", value: "initiator" },
            { label: "Approver", value: "approver" },
          ].map((option) => (
            <button
              key={option.value}
              type="button"
              onClick={() => setRole(option.value as "initiator" | "approver")}
              className={cn(
                "rounded-full px-2.5 py-1 text-[8.5px] transition-colors",
                role === option.value
                  ? "bg-[var(--ink)] text-[var(--bg)]"
                  : "text-[var(--muted)] hover:text-[var(--ink)]",
              )}
              aria-pressed={role === option.value}
            >
              {option.label}
            </button>
          ))}
        </div>
      </DemoHeader>

      <div className="grid gap-4 p-4 md:grid-cols-12 md:p-5">
        <div className="md:col-span-7">
          <div className="rounded-xl border border-[var(--line)] bg-[var(--bg)] p-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-[12px] font-medium">Vendor payment · Batch A-104</p>
                <p className="mt-1 font-mono text-[8px] uppercase tracking-[0.1em] text-[var(--faint)]">
                  Payables / approval required
                </p>
              </div>
              <span
                className={cn(
                  "rounded-full px-2 py-1 font-mono text-[7px] uppercase tracking-[0.1em]",
                  stage === 3
                    ? "bg-[var(--success)]/10 text-[var(--success)]"
                    : "bg-[var(--accent-wash)] text-[var(--accent-ink)]",
                )}
              >
                {stage === 3 ? "Approved" : "Pending"}
              </span>
            </div>

            <div className="mt-4 space-y-2">
              {["Beneficiary verified", "Within transaction limit", "Audit trail recorded"].map(
                (item) => (
                  <div
                    key={item}
                    className="flex items-center justify-between gap-3 rounded-lg border border-[var(--line)] bg-[var(--bg-elev)]/60 px-3 py-2"
                  >
                    <span className="text-[10px] text-[var(--ink-soft)]">{item}</span>
                    <Check size={11} className="text-[var(--success)]" />
                  </div>
                ),
              )}
            </div>

            <div className="mt-4 flex items-center justify-between gap-3 border-t border-[var(--line)] pt-3">
              <p className="text-[9px] text-[var(--faint)]">
                {stage === 0
                  ? "Ready for the initiator."
                  : stage === 3
                    ? "Approved and recorded."
                    : "Waiting for the next approver."}
              </p>
              {stage < 3 ? (
                <button
                  type="button"
                  onClick={act}
                  disabled={
                    (stage === 0 && role !== "initiator") ||
                    (stage > 0 && role !== "approver")
                  }
                  className="inline-flex items-center gap-1.5 rounded-full bg-[var(--ink)] px-3 py-2 text-[9.5px] font-medium text-[var(--bg)] transition-colors hover:bg-[var(--accent)] hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
                >
                  {stage === 0 ? "Submit for approval" : `Approve · Level ${stage}`}
                  <ArrowRight size={10} />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setStage(0);
                    setRole("initiator");
                  }}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[var(--line)] px-3 py-2 text-[9.5px] text-[var(--muted)] transition-colors hover:text-[var(--ink)]"
                >
                  <RotateCcw size={10} /> Reset
                </button>
              )}
            </div>
          </div>
        </div>

        <div className="md:col-span-5">
          <div className="rounded-xl border border-[var(--line)] bg-[var(--bg)] p-4">
            <p className="font-mono text-[8px] uppercase tracking-[0.12em] text-[var(--faint)]">
              Approval chain
            </p>
            <div className="mt-3 space-y-0">
              {[
                { label: "Initiator", done: stage >= 1 },
                { label: "Approver · Level 1", done: stage >= 2 },
                { label: "Approver · Level 2", done: stage >= 3 },
              ].map((item, index) => (
                <div key={item.label} className="relative flex gap-3 pb-4 last:pb-0">
                  {index < 2 && (
                    <span
                      className={cn(
                        "absolute left-[5px] top-4 h-full w-px",
                        item.done ? "bg-[var(--success)]/40" : "bg-[var(--line)]",
                      )}
                    />
                  )}
                  <span
                    className={cn(
                      "relative z-10 mt-0.5 flex h-[11px] w-[11px] shrink-0 items-center justify-center rounded-full border",
                      item.done
                        ? "border-[var(--success)] bg-[var(--success)] text-black"
                        : "border-[var(--line-strong)] bg-[var(--bg)]",
                    )}
                  >
                    {item.done && <Check size={7} />}
                  </span>
                  <p
                    className={cn(
                      "text-[10px]",
                      item.done ? "text-[var(--ink-soft)]" : "text-[var(--faint)]",
                    )}
                  >
                    {item.label}
                  </p>
                </div>
              ))}
            </div>
            <div className="mt-4 border-t border-[var(--line)] pt-3" aria-live="polite">
              <p className="font-mono text-[8px] uppercase tracking-[0.1em] text-[var(--accent-ink)]">
                State
              </p>
              <AnimatePresence mode="wait" initial={false}>
                <motion.p
                  key={status}
                  initial={reduce ? false : { opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduce ? undefined : { opacity: 0, y: -4 }}
                  className="mt-1 text-[11px] text-[var(--ink-soft)]"
                >
                  {status}
                </motion.p>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function GazelleDemo() {
  const [step, setStep] = useState(0);
  const [purpose, setPurpose] = useState("Working capital");
  const [size, setSize] = useState("₦1m–₦3m");
  const [docs, setDocs] = useState<string[]>(["Government ID"]);
  const reduce = useReducedMotion();
  const steps = ["Purpose", "Documents", "Review"];
  const complete = docs.length >= 2;

  const toggleDoc = (doc: string) => {
    setDocs((current) =>
      current.includes(doc) ? current.filter((item) => item !== doc) : [...current, doc],
    );
  };

  return (
    <div>
      <DemoHeader label="Gazelle / digital lending" status={step === 3 ? "Ready for review" : `Step ${step + 1} of 3`} />
      <div className="p-4 md:p-5">
        <div className="mb-4 flex items-center gap-2">
          {steps.map((label, index) => (
            <div key={label} className="flex flex-1 items-center gap-2">
              <span
                className={cn(
                  "flex h-5 w-5 items-center justify-center rounded-full border font-mono text-[8px]",
                  step > index || step === 3
                    ? "border-[var(--success)] bg-[var(--success)] text-black"
                    : step === index
                      ? "border-[var(--ink)] bg-[var(--ink)] text-[var(--bg)]"
                      : "border-[var(--line)] text-[var(--faint)]",
                )}
              >
                {step > index || step === 3 ? <Check size={9} /> : index + 1}
              </span>
              <span
                className={cn(
                  "hidden text-[9px] sm:block",
                  step >= index ? "text-[var(--ink-soft)]" : "text-[var(--faint)]",
                )}
              >
                {label}
              </span>
              {index < 2 && (
                <span
                  className={cn(
                    "h-px flex-1",
                    step > index ? "bg-[var(--success)]/50" : "bg-[var(--line)]",
                  )}
                />
              )}
            </div>
          ))}
        </div>

        <div className="rounded-xl border border-[var(--line)] bg-[var(--bg)] p-4">
          <AnimatePresence mode="wait" initial={false}>
            {step === 0 && (
              <motion.div
                key="purpose"
                initial={reduce ? false : { opacity: 0, x: 8 }}
                animate={{ opacity: 1, x: 0 }}
                exit={reduce ? undefined : { opacity: 0, x: -8 }}
              >
                <p className="text-[12px] font-medium">What is the facility for?</p>
                <p className="mt-1 text-[9px] text-[var(--faint)]">Illustrative choices only.</p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {["Working capital", "Equipment", "School fees"].map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setPurpose(item)}
                      className={cn(
                        "rounded-full border px-3 py-1.5 text-[9.5px] transition-colors",
                        purpose === item
                          ? "border-[var(--ink)] bg-[var(--ink)] text-[var(--bg)]"
                          : "border-[var(--line)] text-[var(--muted)] hover:border-[var(--line-strong)]",
                      )}
                      aria-pressed={purpose === item}
                    >
                      {item}
                    </button>
                  ))}
                </div>
                <p className="mt-4 text-[11px] font-medium">Facility size</p>
                <div className="mt-2 grid gap-1.5 sm:grid-cols-3">
                  {["Under ₦1m", "₦1m–₦3m", "₦3m–₦5m"].map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setSize(item)}
                      className={cn(
                        "rounded-lg border px-2.5 py-2 text-[9.5px] transition-colors",
                        size === item
                          ? "border-[var(--ink)] bg-[var(--bg-elev)] text-[var(--ink)]"
                          : "border-[var(--line)] text-[var(--muted)]",
                      )}
                      aria-pressed={size === item}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {step === 1 && (
              <motion.div
                key="documents"
                initial={reduce ? false : { opacity: 0, x: 8 }}
                animate={{ opacity: 1, x: 0 }}
                exit={reduce ? undefined : { opacity: 0, x: -8 }}
              >
                <p className="text-[12px] font-medium">Upload the required documents</p>
                <p className="mt-1 text-[9px] text-[var(--faint)]">
                  Simulated upload. No file leaves this page.
                </p>
                <div className="mt-3 space-y-1.5">
                  {["Government ID", "Bank statement", "Proof of income"].map((doc) => {
                    const uploaded = docs.includes(doc);
                    return (
                      <button
                        key={doc}
                        type="button"
                        onClick={() => toggleDoc(doc)}
                        className={cn(
                          "flex w-full items-center justify-between gap-3 rounded-lg border px-3 py-2.5 text-left transition-colors",
                          uploaded
                            ? "border-[var(--success)]/30 bg-[var(--success)]/5"
                            : "border-[var(--line)] hover:border-[var(--line-strong)]",
                        )}
                        aria-pressed={uploaded}
                      >
                        <span className="flex items-center gap-2 text-[10px] text-[var(--ink-soft)]">
                          <Upload size={11} className={uploaded ? "text-[var(--success)]" : "text-[var(--faint)]"} />
                          {doc}
                        </span>
                        <span className="font-mono text-[8px] uppercase tracking-[0.1em] text-[var(--faint)]">
                          {uploaded ? "Uploaded" : "Add"}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="review"
                initial={reduce ? false : { opacity: 0, x: 8 }}
                animate={{ opacity: 1, x: 0 }}
                exit={reduce ? undefined : { opacity: 0, x: -8 }}
              >
                <p className="text-[12px] font-medium">Review the application</p>
                <p className="mt-1 text-[9px] text-[var(--faint)]">
                  This is a demonstration. No application is submitted.
                </p>
                <dl className="mt-3 divide-y divide-[var(--line)] border-y border-[var(--line)]">
                  {[
                    ["Purpose", purpose],
                    ["Facility size", size],
                    ["Documents", `${docs.length} selected`],
                  ].map(([label, value]) => (
                    <div key={label} className="flex items-center justify-between gap-3 py-2">
                      <dt className="text-[9px] text-[var(--faint)]">{label}</dt>
                      <dd className="text-[10px] text-[var(--ink-soft)]">{value}</dd>
                    </div>
                  ))}
                </dl>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div
                key="complete"
                initial={reduce ? false : { opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                className="py-2 text-center"
              >
                <span className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-[var(--success)]/10 text-[var(--success)]">
                  <ShieldCheck size={18} />
                </span>
                <p className="mt-3 text-[13px] font-medium">Application ready for review</p>
                <p className="mx-auto mt-1 max-w-sm text-[10px] leading-relaxed text-[var(--muted)]">
                  The next step would be a real eligibility and underwriting review. This demo stops
                  at the handoff.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="mt-3 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => (step === 0 ? undefined : setStep(step - 1))}
            disabled={step === 0 || step === 3}
            className="text-[9.5px] text-[var(--muted)] transition-colors hover:text-[var(--ink)] disabled:opacity-30"
          >
            Back
          </button>
          {step < 3 ? (
            <button
              type="button"
              onClick={() => {
                if (step === 1 && !complete) return;
                setStep(step + 1);
              }}
              disabled={step === 1 && !complete}
              className="inline-flex items-center gap-1.5 rounded-full bg-[var(--ink)] px-3.5 py-2 text-[9.5px] font-medium text-[var(--bg)] transition-colors hover:bg-[var(--accent)] hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
            >
              {step === 2 ? "Submit for review" : "Continue"}
              <ChevronRight size={10} />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => {
                setStep(0);
                setDocs(["Government ID"]);
              }}
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--line)] px-3 py-2 text-[9.5px] text-[var(--muted)] transition-colors hover:text-[var(--ink)]"
            >
              <RotateCcw size={10} /> Start again
            </button>
          )}
        </div>
        <p aria-live="polite" className="sr-only">
          Step {Math.min(step + 1, 3)} of 3. {step === 3 ? "Application ready for review." : ""}
        </p>
      </div>
    </div>
  );
}

function ItsmDemo() {
  const [priority, setPriority] = useState("Medium");
  const [owner, setOwner] = useState("Service desk");
  const [state, setState] = useState<"new" | "assigned" | "resolved">("new");

  return (
    <div>
      <DemoHeader label="ManovarConnect / incident triage" status={state[0].toUpperCase() + state.slice(1)} />
      <div className="grid gap-4 p-4 md:grid-cols-12 md:p-5">
        <div className="md:col-span-7">
          <div className="rounded-xl border border-[var(--line)] bg-[var(--bg)] p-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-[12px] font-medium">VPN access failing for a branch</p>
                <p className="mt-1 font-mono text-[8px] uppercase tracking-[0.1em] text-[var(--faint)]">
                  Incident · INC-2048 · Illustrative record
                </p>
              </div>
              <span
                className={cn(
                  "rounded-full px-2 py-1 font-mono text-[7px] uppercase tracking-[0.1em]",
                  state === "resolved"
                    ? "bg-[var(--success)]/10 text-[var(--success)]"
                    : "bg-[var(--accent-wash)] text-[var(--accent-ink)]",
                )}
              >
                {state}
              </span>
            </div>
            <div className="mt-4">
              <p className="font-mono text-[8px] uppercase tracking-[0.1em] text-[var(--faint)]">Priority</p>
              <div className="mt-1.5 flex gap-1.5">
                {["Low", "Medium", "High"].map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setPriority(item)}
                    className={cn(
                      "rounded-full border px-2.5 py-1 text-[8.5px] transition-colors",
                      priority === item
                        ? "border-[var(--ink)] bg-[var(--ink)] text-[var(--bg)]"
                        : "border-[var(--line)] text-[var(--muted)]",
                    )}
                    aria-pressed={priority === item}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>
            <div className="mt-4">
              <p className="font-mono text-[8px] uppercase tracking-[0.1em] text-[var(--faint)]">Assign to</p>
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {["Service desk", "Network team"].map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setOwner(item)}
                    className={cn(
                      "rounded-full border px-2.5 py-1 text-[8.5px] transition-colors",
                      owner === item
                        ? "border-[var(--ink)] bg-[var(--ink)] text-[var(--bg)]"
                        : "border-[var(--line)] text-[var(--muted)]",
                    )}
                    aria-pressed={owner === item}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--line)] pt-3">
              <p className="text-[9px] text-[var(--faint)]">
                {state === "new" ? "Unassigned" : state === "assigned" ? `Owned by ${owner}` : "Resolved and recorded"}
              </p>
              {state === "new" && (
                <button
                  type="button"
                  onClick={() => setState("assigned")}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[var(--ink)] px-3 py-2 text-[9.5px] font-medium text-[var(--bg)] transition-colors hover:bg-[var(--accent)] hover:text-white"
                >
                  Assign to me <Wrench size={10} />
                </button>
              )}
              {state === "assigned" && (
                <button
                  type="button"
                  onClick={() => setState("resolved")}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[var(--ink)] px-3 py-2 text-[9.5px] font-medium text-[var(--bg)] transition-colors hover:bg-[var(--accent)] hover:text-white"
                >
                  Resolve incident <Check size={10} />
                </button>
              )}
              {state === "resolved" && (
                <button
                  type="button"
                  onClick={() => {
                    setState("new");
                    setPriority("Medium");
                    setOwner("Service desk");
                  }}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[var(--line)] px-3 py-2 text-[9.5px] text-[var(--muted)] transition-colors hover:text-[var(--ink)]"
                >
                  <RotateCcw size={10} /> Reset
                </button>
              )}
            </div>
          </div>
        </div>
        <div className="md:col-span-5">
          <div className="rounded-xl border border-[var(--line)] bg-[var(--bg)] p-4">
            <p className="font-mono text-[8px] uppercase tracking-[0.12em] text-[var(--faint)]">Context</p>
            <div className="mt-3 space-y-2.5">
              {[
                { label: "Priority", value: priority },
                { label: "Owner", value: state === "new" ? "Unassigned" : owner },
                { label: "SLA", value: "Within service target" },
                { label: "Audit", value: "Every action recorded" },
              ].map((item) => (
                <div key={item.label} className="flex items-center justify-between gap-3">
                  <span className="text-[9px] text-[var(--faint)]">{item.label}</span>
                  <span className="text-[9.5px] text-[var(--ink-soft)]">{item.value}</span>
                </div>
              ))}
            </div>
            <div className="mt-4 flex items-center gap-2 border-t border-[var(--line)] pt-3">
              <CircleDot size={10} className="text-[var(--accent)]" />
              <p className="text-[9px] leading-relaxed text-[var(--faint)]">
                Context travels with the ticket. No module hopping.
              </p>
            </div>
          </div>
        </div>
      </div>
      <p aria-live="polite" className="sr-only">
        Incident state: {state}. Priority: {priority}. Owner: {state === "new" ? "unassigned" : owner}.
      </p>
    </div>
  );
}
