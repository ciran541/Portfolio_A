import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { PROJECTS, PROJECT_CATEGORIES } from "@/data/projects";
import { WORK_INDEX } from "@/data/home";
import { tiltAt } from "@/constants/animation";
import { Section } from "@/components/layout/Section";
import { Sticker } from "@/components/ui/Sticker";
import { ProjectCard } from "@/components/cards/ProjectCard";
import { TextReveal } from "@/components/motion/TextReveal";
import { Reveal } from "@/components/motion/Reveal";

export const metadata: Metadata = buildMetadata({
  title: "Work",
  description:
    "Selected UI/UX case studies, brand identities, dashboards and digital experiences.",
  path: "/work",
});

/** Work index — every project, rendered from data. */
export default function WorkPage() {
  return (
    <>
      <Section tone="ember" className="pt-40 md:pt-52">
        <Reveal>
          <p className="text-script-md mb-4 -rotate-2 text-rose">{WORK_INDEX.note}</p>
        </Reveal>
        <h1 className="text-display-lg max-w-5xl text-cream">
          <TextReveal trigger="mount" delay={0.1}>
            {WORK_INDEX.title}
          </TextReveal>
        </h1>
        <Reveal delay={0.45} className="mt-12 flex flex-wrap gap-3">
          {PROJECT_CATEGORIES.map((category, i) => (
            <Sticker key={category} tone={i % 3 === 0 ? "rose" : i % 3 === 1 ? "cream" : "outline"} tilt={tiltAt(i) * 1.5}>
              {category}
            </Sticker>
          ))}
        </Reveal>
      </Section>

      <Section className="pt-16 md:pt-24">
        <div className="grid gap-x-12 gap-y-20 md:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((project, i) => (
            <ProjectCard key={project.slug} project={project} tilt={tiltAt(i) * 0.8} />
          ))}
        </div>
      </Section>
    </>
  );
}
