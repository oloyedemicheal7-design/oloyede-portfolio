import { cn } from "@/lib/utils";

export function Marquee({
  items,
  className,
  reverse,
  separator = "✳",
  compact = false,
}: {
  items: readonly string[];
  className?: string;
  reverse?: boolean;
  separator?: string;
  compact?: boolean;
}) {
  const row = [...items, ...items];
  return (
    <div className={cn("marquee flex overflow-hidden", className)} aria-hidden>
      <div className={cn("marquee-track items-center gap-8 pr-8", reverse && "reverse")}>
        {row.map((item, index) => (
          <span key={`${item}-${index}`} className="flex shrink-0 items-center gap-8">
            <span className={compact ? "text-[12px] font-medium tracking-[-0.01em] text-[var(--muted)]" : "text-[clamp(1.35rem,2.6vw,2.5rem)] font-medium tracking-[-0.04em] text-[var(--ink-soft)]"}>
              {item}
            </span>
            <span className="text-[10px] text-[var(--accent)]">{separator}</span>
          </span>
        ))}
      </div>
    </div>
  );
}
