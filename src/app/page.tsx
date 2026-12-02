import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { Hero } from "@/components/sections/home/Hero";
import { MarqueeBands } from "@/components/sections/home/MarqueeBands";
import { Intro } from "@/components/sections/home/Intro";
import { FeaturedWork } from "@/components/sections/home/FeaturedWork";
import { Philosophy } from "@/components/sections/home/Philosophy";
import { ProcessSection } from "@/components/sections/home/ProcessSection";
import { Toolbox } from "@/components/sections/home/Toolbox";
import { TestimonialsRail } from "@/components/sections/home/TestimonialsRail";
import { Faq } from "@/components/sections/home/Faq";

export const metadata: Metadata = buildMetadata({ path: "/" });

/**
 * The homepage, read top to bottom like a sketchbook: hello → what I
 * do → who I am → the work → what I believe → how I work → the
 * toolbox → kind words → questions. The footer carries the contact
 * call-to-action (#contact).
 */
export default function HomePage() {
  return (
    <>
      <Hero />
      <MarqueeBands />
      <Intro />
      <FeaturedWork />
      <Philosophy />
      <ProcessSection />
      <Toolbox />
      <TestimonialsRail />
      <Faq />
    </>
  );
}
