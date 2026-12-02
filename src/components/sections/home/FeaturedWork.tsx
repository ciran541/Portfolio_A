import { FEATURED_PROJECTS } from "@/data/projects";
import { WORK } from "@/data/home";
import { tiltAt } from "@/constants/animation";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { ProjectCard } from "@/components/cards/ProjectCard";
import { Reveal } from "@/components/motion/Reveal";
import { Doodle } from "@/components/doodles/Doodle";

/**
 * Featured projects pinned up like prints on a studio wall: staggered
 * columns, each at its own slight angle.
 */
export function FeaturedWork() {
  return (
    <Section id="work" className="pt-8 md:pt-12">
      <div className="mb-20 flex flex-wrap items-end justify-between gap-8">
        <SectionHeading eyebrow={WORK.note} title={WORK.title} />
        <Reveal delay={0.2} className="relative hidden md:block">
          <p className="text-script-md max-w-[14rem] rotate-3 text-blush">{WORK.aside}</p>
          <Doodle shape="arrowDown" className="absolute -bottom-16 left-10 h-14 w-8 text-blush/70" />
        </Reveal>
      </div>

      <div className="grid gap-x-14 gap-y-20 md:grid-cols-2 md:gap-y-28">
        {FEATURED_PROJECTS.map((project, i) => (
          <ProjectCard
            key={project.slug}
            project={project}
            size="featured"
            tilt={tiltAt(i)}
            className={i % 2 === 1 ? "md:mt-32" : undefined}
          />
        ))}
      </div>

      <Reveal className="mt-24 flex justify-center">
        <Button href="/work" variant="outline" arrow size="lg">
          {WORK.cta}
        </Button>
      </Reveal>
    </Section>
  );
}
