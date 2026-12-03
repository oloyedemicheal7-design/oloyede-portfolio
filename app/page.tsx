import type { Metadata } from "next";
import { Hero } from "@/components/sections/hero";
import { WorkSection } from "@/components/sections/work";
import { PracticeSection } from "@/components/sections/practice";
import { LabSection } from "@/components/sections/lab";
import { AboutSection } from "@/components/sections/about";
import { ExperienceSection } from "@/components/sections/experience";
import { ContactSection } from "@/components/sections/contact";
import { ProofStrip } from "@/components/sections/proof-strip";
import { profile } from "@/lib/data";

export const metadata: Metadata = {
  title: "Oloyede Micheal — Product Designer & AI Product Engineer",
  description: profile.positioning,
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <ProofStrip />
      <WorkSection />
      <PracticeSection />
      <AboutSection />
      <LabSection />
      <ExperienceSection />
      <ContactSection />
    </>
  );
}
