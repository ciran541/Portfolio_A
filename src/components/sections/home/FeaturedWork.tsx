import { FEATURED_PROJECTS } from "@/data/projects";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { ProjectCard } from "@/components/cards/ProjectCard";
import { Reveal } from "@/components/motion/Reveal";

/** Featured projects in a staggered editorial grid. */
export function FeaturedWork() {
  return (
    <Section id="work" tone="mist">
      <div className="mb-16 flex flex-wrap items-end justify-between gap-8">
        <SectionHeading
          eyebrow="Selected Work"
          title="Problems, solved beautifully"
        />
        <Reveal delay={0.2}>
          <Button href="/work" variant="ghost" arrow>
            All projects
          </Button>
        </Reveal>
      </div>
      <div className="grid gap-x-8 gap-y-16 md:grid-cols-2">
        {FEATURED_PROJECTS.map((project, i) => (
          <ProjectCard
            key={project.slug}
            project={project}
            size="featured"
            className={i % 2 === 1 ? "md:mt-24" : undefined}
          />
        ))}
      </div>
    </Section>
  );
}
