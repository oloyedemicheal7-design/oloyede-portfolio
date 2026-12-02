import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Action } from "@/components/ui/action";

export default function NotFound() {
  return (
    <div className="flex min-h-[80vh] items-center pt-24">
      <div className="container-x">
        <p className="kicker accent mb-7">404 — Page not found</p>
        <h1 className="editorial-title text-[clamp(3.2rem,9vw,9rem)]">
          This page took a
          <br />
          <span className="serif text-[var(--muted)]">different route.</span>
        </h1>
        <p className="mt-6 max-w-md text-[14px] leading-relaxed text-[var(--ink-soft)]">
          The link may be old, or the page may have moved. The good work is still where you left
          it.
        </p>
        <div className="mt-8 flex flex-wrap gap-2">
          <Action href="/" variant="primary" arrow="right">
            Back home
          </Action>
          <Action href="/work" variant="glass" arrow="up">
            Browse work
          </Action>
        </div>
        <Link
          href="/#contact"
          className="mt-10 inline-flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.14em] text-[var(--muted)] transition-colors hover:text-[var(--accent)]"
        >
          Or start a conversation <ArrowUpRight size={12} />
        </Link>
      </div>
    </div>
  );
}
