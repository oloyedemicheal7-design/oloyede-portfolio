import { capabilities } from "@/lib/data";
import { Reveal, WordsReveal } from "@/components/ui/reveal";
import { ArrowUpRight } from "lucide-react";

export function CapabilitiesSection() {
  return (
    <section className="relative overflow-hidden bg-[var(--ink)] py-20 text-[var(--bg)] md:py-28">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 -top-40 h-[34rem] w-[34rem] rounded-full opacity-30 blur-3xl"
        style={{
          background:
            "radial-gradient(circle at 40% 40%, var(--accent), transparent 65%)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.16]"
        style={{
          backgroundImage:
            "linear-gradient(currentColor 1px, transparent 1px), linear-gradient(90deg, currentColor 1px, transparent 1px)",
          backgroundSize: "12.5% 120px",
          maskImage: "radial-gradient(80% 80% at 30% 30%, #000, transparent 100%)",
        }}
      />

      <div className="container-x relative">
        <div className="grid gap-10 border-b border-white/15 pb-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Reveal>
              <p className="mb-6 inline-flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.18em] text-white/50">
                <span className="h-1 w-1 rounded-full bg-[var(--accent)]" />
                02 — The practice
              </p>
            </Reveal>
            <h2 className="display text-[clamp(2.5rem,5.2vw,5.4rem)]">
              <WordsReveal text="Three capabilities." />
              <br />
              <span className="serif text-white/55">One accountable builder.</span>
            </h2>
          </div>
          <div className="lg:col-span-5">
            <Reveal delay={0.1}>
              <p className="max-w-md text-pretty text-[15px] leading-relaxed text-white/60 lg:ml-auto">
                I can frame the problem, design the experience and ship the thing. That
                combination removes the gaps where good products usually lose their intent.
              </p>
            </Reveal>
          </div>
        </div>

        <div className="grid divide-y divide-white/15 lg:grid-cols-3 lg:divide-x lg:divide-y-0">
          {capabilities.map((capability, index) => (
            <Reveal key={capability.key} delay={index * 0.08} className="group relative">
              <div className="flex h-full flex-col justify-between gap-10 px-0 py-9 lg:px-8 lg:py-10 lg:first:pl-0 lg:last:pr-0">
                <div className="flex items-start justify-between gap-4">
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/40">
                    0{index + 1} / {capability.key}
                  </span>
                  <ArrowUpRight
                    size={17}
                    className="text-white/30 transition-all duration-500 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[var(--accent)]"
                  />
                </div>
                <div>
                  <h3 className="editorial-title text-[clamp(1.9rem,3vw,2.75rem)] text-white">
                    {capability.title}
                  </h3>
                  <p className="mt-4 max-w-sm text-[13.5px] leading-relaxed text-white/58">
                    {capability.body}
                  </p>
                  <div className="mt-6 flex flex-wrap gap-1.5">
                    {capability.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-white/15 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.1em] text-white/50"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
