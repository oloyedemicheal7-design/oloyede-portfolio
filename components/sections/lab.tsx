import Image from "next/image";
import { ArrowUpRight, FlaskConical, Sparkles } from "lucide-react";
import { labProjects, type LabProject } from "@/lib/data";
import { SectionHead } from "@/components/ui/section-head";
import { StatusPill } from "@/components/ui/status";
import { Reveal } from "@/components/ui/reveal";
import { Action } from "@/components/ui/action";
import { cn } from "@/lib/utils";

function Visual({ project }: { project: LabProject }) {
  if (project.image) {
    return (
      <>
        <Image
          src={project.image}
          alt={`${project.name} interface`}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className={cn(
            "bento-image object-cover",
            project.slug === "recovera" ? "object-left-top" : "object-top",
          )}
        />
        <div className="bento-tint bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
      </>
    );
  }

  if (project.visual === "borrow") {
    return (
      <div className="absolute inset-0 overflow-hidden bg-[#0d1117]">
        <div className="absolute inset-0 bg-[radial-gradient(60%_60%_at_75%_18%,rgba(84,116,255,0.3),transparent_70%)]" />
        <div className="absolute right-5 top-16 font-mono text-[9px] uppercase tracking-[0.18em] text-white/30">
          Eligibility / 04
        </div>
        <div className="absolute left-[7%] top-[16%] w-[72%] max-w-[420px] rounded-2xl border border-white/10 bg-white/[0.055] p-5 backdrop-blur-md">
          <div className="flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.14em] text-white/45">
            <span>Application</span>
            <span className="flex items-center gap-1.5 text-[#8ea4ff]">
              <span className="h-1 w-1 rounded-full bg-[#8ea4ff]" /> live check
            </span>
          </div>
          <p className="mt-4 text-[13px] leading-relaxed text-white/68">
            Document verification complete. Your facility is moving to review.
          </p>
          <div className="mt-5 h-1.5 overflow-hidden rounded-full bg-white/10">
            <div className="h-full w-[68%] rounded-full bg-[#6f8bff]" />
          </div>
          <div className="mt-3 flex justify-between font-mono text-[8px] uppercase tracking-[0.1em] text-white/35">
            <span className="text-white/80">Apply</span>
            <span className="text-white/80">Review</span>
            <span>Decision</span>
            <span>Offer</span>
          </div>
        </div>
        <div className="absolute right-[7%] top-[44%] flex items-center gap-2 rounded-full border border-white/10 bg-black/20 px-3 py-2 backdrop-blur-md">
          <span className="h-1.5 w-1.5 rounded-full bg-[#8ea4ff]" />
          <span className="font-mono text-[8px] uppercase tracking-[0.12em] text-white/55">
            AI guidance
          </span>
        </div>
      </div>
    );
  }

  if (project.visual === "joseph") {
    return (
      <div className="absolute inset-0 overflow-hidden bg-[#0e0d0b]">
        <div className="absolute inset-0 bg-[radial-gradient(55%_55%_at_50%_42%,rgba(240,146,74,0.24),transparent_70%)]" />
        <div className="absolute left-1/2 top-[42%] h-36 w-36 -translate-x-1/2 -translate-y-1/2">
          <div className="absolute inset-0 animate-[spin_18s_linear_infinite] rounded-full border border-white/15" />
          <div className="absolute inset-4 animate-[spin_12s_linear_infinite_reverse] rounded-full border border-dashed border-white/20" />
          <div className="absolute inset-[30%] rounded-full bg-[radial-gradient(circle_at_35%_30%,#ffe7c9,#a65f2b_60%,#2a1a10)] shadow-[0_0_60px_rgba(240,146,74,0.5)]" />
        </div>
        <div className="absolute inset-x-8 bottom-8 flex items-end justify-between">
          <div className="flex items-end gap-[3px]">
            {[8, 16, 11, 22, 14, 27, 12, 19, 9, 15, 6, 18].map((h, i) => (
              <span
                key={i}
                className="w-[3px] rounded-full bg-white/50"
                style={{ height: h }}
              />
            ))}
          </div>
          <span className="font-mono text-[8px] uppercase tracking-[0.14em] text-white/40">
            memory / voice
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="absolute inset-0 overflow-hidden bg-[#241311] text-[#f1ebdf]">
      <div className="absolute inset-0 bg-[radial-gradient(70%_60%_at_75%_10%,rgba(214,168,128,0.24),transparent_70%)]" />
      <div className="absolute -right-12 -top-12 h-56 w-56 rounded-full border border-[#f1ebdf]/15" />
      <div className="absolute -right-4 top-6 h-56 w-56 rounded-full border border-[#f1ebdf]/10" />
      <div className="absolute inset-x-7 top-7 font-mono text-[8px] uppercase tracking-[0.18em] text-[#f1ebdf]/45">
        Vow / wedding platform
      </div>
      <div className="absolute right-6 top-1/2 -translate-y-1/2">
        <p className="font-[var(--font-serif)] text-[86px] italic leading-none tracking-[-0.06em] text-[#e6c6a8]">
          Vow.
        </p>
      </div>
    </div>
  );
}

function LabCard({ project, className }: { project: LabProject; className?: string }) {
  const Wrapper = project.href ? "a" : "div";
  const wrapperProps = project.href
    ? { href: project.href, target: "_blank", rel: "noopener noreferrer" }
    : {};

  return (
    <Reveal className={cn("h-full", className)} y={30}>
      <Wrapper
        {...wrapperProps}
        className="bento-card group flex h-full flex-col justify-between p-5 text-white transition-transform duration-500 hover:-translate-y-1 md:p-6"
        data-cursor={project.href ? "Open live" : undefined}
      >
        <Visual project={project} />
        <div className="bento-content flex items-start justify-between gap-3">
          <StatusPill status={project.status} />
          <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/25 bg-black/15 text-white/80 backdrop-blur-md transition-all duration-500 group-hover:border-white/50 group-hover:bg-white group-hover:text-black">
            <ArrowUpRight size={14} />
          </span>
        </div>
        <div className="bento-content">
          <div className="mb-2 flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.14em] text-white/50">
            <span>{project.category}</span>
            <span className="h-px w-4 bg-white/25" />
            <span>{project.year}</span>
          </div>
          <h3 className="text-[clamp(1.4rem,2.2vw,2rem)] font-medium tracking-[-0.04em]">
            {project.name}
          </h3>
          <p className="mt-2 max-w-md text-[12px] leading-relaxed text-white/65">
            {project.tagline}
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-1.5">
            {project.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-white/20 px-2 py-0.5 font-mono text-[8px] uppercase tracking-[0.1em] text-white/55"
              >
                {tag}
              </span>
            ))}
            <span className="ml-auto font-mono text-[8px] uppercase tracking-[0.1em] text-white/40">
              {project.href ? "Live demo ↗" : "Case note"}
            </span>
          </div>
        </div>
      </Wrapper>
    </Reveal>
  );
}

export function LabSection({ full = false }: { full?: boolean }) {
  return (
    <section
      id="lab"
      className={cn(
        "relative scroll-mt-24 overflow-hidden",
        full ? "pb-20 pt-8" : "section-pad",
      )}
    >
      <div className="container-x">
        <SectionHead
          index="04"
          label="The Lab"
          title={
            <>
              Things I build when curiosity gets the{" "}
              <span className="serif text-[var(--muted)]">better of me.</span>
            </>
          }
          description="Experiments, prototypes and products in progress. Some are live. Some are a question I could not leave alone. Each one is labelled honestly."
          action={
            !full ? (
              <Action href="/lab" variant="outline" arrow="right" magnetic={false} className="mt-1">
                Enter the Lab
              </Action>
            ) : undefined
          }
        />

        <div className="mt-12 grid grid-cols-1 gap-3 md:mt-16 md:grid-cols-12 md:gap-4">
          <LabCard project={labProjects[0]} className="md:col-span-7 md:min-h-[500px]" />
          <LabCard project={labProjects[2]} className="md:col-span-5 md:min-h-[500px]" />
          <LabCard project={labProjects[3]} className="md:col-span-4 md:min-h-[390px]" />
          <LabCard project={labProjects[1]} className="md:col-span-4 md:min-h-[390px]" />
          <LabCard project={labProjects[4]} className="md:col-span-4 md:min-h-[390px]" />
        </div>

        <Reveal className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--line)] pt-5">
          <p className="flex items-center gap-2 text-[12px] text-[var(--muted)]">
            <FlaskConical size={13} className="text-[var(--accent)]" />
            Prototypes stay prototypes until they earn the word product.
          </p>
          <p className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.14em] text-[var(--faint)]">
            <Sparkles size={11} /> Updated continuously
          </p>
        </Reveal>
      </div>
    </section>
  );
}
