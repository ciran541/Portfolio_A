import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { PROJECTS, PROJECT_CATEGORIES } from "@/data/projects";
import { Section } from "@/components/layout/Section";
import { Badge } from "@/components/ui/Badge";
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
      <Section className="pt-44 md:pt-56">
        <p className="text-eyebrow mb-6 text-royal">
          <TextReveal trigger="mount">Work</TextReveal>
        </p>
        <h1 className="text-display-lg max-w-5xl text-navy">
          <TextReveal trigger="mount" delay={0.1}>
            Every project starts with a problem worth solving
          </TextReveal>
        </h1>
        <Reveal delay={0.45} className="mt-10 flex flex-wrap gap-2">
          {PROJECT_CATEGORIES.map((category) => (
            <Badge key={category} tone="accent">
              {category}
            </Badge>
          ))}
        </Reveal>
      </Section>

      <Section className="pt-0">
        <div className="grid gap-x-8 gap-y-16 md:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </Section>
    </>
  );
}
