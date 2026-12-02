import type { Metadata } from "next";
import { Hero } from "@/components/sections/hero";
import { WorkSection } from "@/components/sections/work";
import { CapabilitiesSection } from "@/components/sections/capabilities";
import { LabSection } from "@/components/sections/lab";
import { AboutSection } from "@/components/sections/about";
import { ExperienceSection } from "@/components/sections/experience";
import { ContactSection } from "@/components/sections/contact";
import { Marquee } from "@/components/ui/marquee";
import { clientLogos, profile } from "@/lib/data";

export const metadata: Metadata = {
  title: "Oloyede Micheal — Product Designer & AI Product Engineer",
  description: profile.positioning,
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <Hero />

      <section
        aria-label="Experience across"
        className="overflow-hidden border-y border-[var(--line)] bg-[var(--bg-elev)]/55"
      >
        <div className="container-x flex flex-col gap-3 py-5 md:flex-row md:items-center md:gap-10">
          <p className="label flex shrink-0 items-center gap-2">
            <span className="h-1 w-1 rounded-full bg-[var(--accent)]" />
            Experience across
          </p>
          <div className="min-w-0 flex-1">
            <Marquee items={clientLogos} />
          </div>
        </div>
      </section>

      <WorkSection />
      <CapabilitiesSection />
      <AboutSection />
      <LabSection />
      <ExperienceSection />
      <ContactSection />
    </>
  );
}
