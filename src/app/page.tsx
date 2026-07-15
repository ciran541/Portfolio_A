import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { Hero } from "@/components/sections/home/Hero";
import { FeaturedWork } from "@/components/sections/home/FeaturedWork";
import { Philosophy } from "@/components/sections/home/Philosophy";
import { ProcessSection } from "@/components/sections/home/ProcessSection";
import { SkillsMarquee } from "@/components/sections/home/SkillsMarquee";
import { TestimonialsRail } from "@/components/sections/home/TestimonialsRail";

export const metadata: Metadata = buildMetadata({ path: "/" });

/**
 * The cinematic homepage (Phase 2): each section is a self-contained
 * composition of the Phase 1 primitives. The footer carries the
 * closing contact call-to-action (#contact).
 */
export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedWork />
      <Philosophy />
      <ProcessSection />
      <SkillsMarquee />
      <TestimonialsRail />
    </>
  );
}
