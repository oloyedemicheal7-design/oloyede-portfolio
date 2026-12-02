import { cn } from "@/lib/utils";

const styles: Record<string, { dot: string; text: string; ring: string }> = {
  Shipped: {
    dot: "bg-[var(--success)]",
    text: "text-[var(--success)]",
    ring: "border-[var(--success)]/30 bg-[var(--success)]/10",
  },
  Live: {
    dot: "bg-[var(--success)]",
    text: "text-[var(--success)]",
    ring: "border-[var(--success)]/30 bg-[var(--success)]/10",
  },
  "In development": {
    dot: "bg-[var(--warn)]",
    text: "text-[var(--warn)]",
    ring: "border-[var(--warn)]/30 bg-[var(--warn)]/10",
  },
  Prototype: {
    dot: "bg-[var(--steel)]",
    text: "text-[var(--steel)]",
    ring: "border-[var(--steel)]/30 bg-[var(--steel)]/10",
  },
  Experiment: {
    dot: "bg-[var(--muted)]",
    text: "text-[var(--muted)]",
    ring: "border-[var(--line-strong)] bg-[var(--ink)]/[0.04]",
  },
  "Pre-launch": {
    dot: "bg-[var(--accent)]",
    text: "text-[var(--accent-ink)]",
    ring: "border-[var(--accent)]/30 bg-[var(--accent-wash)]",
  },
};

export function StatusPill({
  status,
  className,
}: {
  status: string;
  className?: string;
  pulse?: boolean;
}) {
  const style = styles[status] ?? styles.Experiment;
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em]",
        style.ring,
        style.text,
        className,
      )}
    >
      <span className={cn("h-1 w-1 rounded-full", style.dot)} />
      {status}
    </span>
  );
}

export function Availability({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--bg-elev)]/60 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--ink-soft)] backdrop-blur-md",
        className,
      )}
    >
      <span className="accent-dot" />
      Available for select work
    </span>
  );
}
