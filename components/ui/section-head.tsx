import type { ReactNode } from "react";
import { Reveal, WordsReveal } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";

export function SectionHead({
  index,
  label,
  title,
  description,
  action,
  className,
}: {
  index?: string;
  label: string;
  title: string | ReactNode;
  description?: string;
  action?: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("grid gap-8 lg:grid-cols-12 lg:items-end", className)}>
      <div className="lg:col-span-8">
        <Reveal>
          <div className="mb-5 flex items-center gap-3">
            {index && <span className="label text-[var(--accent)]">{index}</span>}
            <span className="label">{label}</span>
          </div>
        </Reveal>
        <h2 className="display text-[clamp(2.4rem,5.4vw,5.4rem)]">
          {typeof title === "string" ? <WordsReveal text={title} /> : title}
        </h2>
      </div>
      {(description || action) && (
        <div className="flex flex-col items-start gap-5 lg:col-span-4 lg:items-end">
          {description && (
            <Reveal delay={0.12}>
              <p className="max-w-sm text-pretty text-[15px] leading-relaxed text-[var(--ink-soft)] lg:text-right">
                {description}
              </p>
            </Reveal>
          )}
          {action}
        </div>
      )}
    </div>
  );
}
