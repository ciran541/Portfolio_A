import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { SITE } from "@/constants/site";
import { SKILL_GROUPS } from "@/data/skills";
import { TESTIMONIALS } from "@/data/testimonials";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { ClipImage } from "@/components/motion/ClipImage";
import { TextReveal } from "@/components/motion/TextReveal";
import { Reveal } from "@/components/motion/Reveal";

export const metadata: Metadata = buildMetadata({
  title: "About",
  description:
    "The designer behind the work — philosophy, skills and how I approach problems.",
  path: "/about",
});

/** About page — placeholder bio and portrait; structure is final. */
export default function AboutPage() {
  return (
    <>
      <Section className="pt-44 md:pt-56">
        <div className="grid items-start gap-14 md:grid-cols-12">
          <div className="md:col-span-7">
            <p className="text-eyebrow mb-6 text-royal">
              <TextReveal trigger="mount">About</TextReveal>
            </p>
            <h1 className="text-display-lg text-navy">
              <TextReveal trigger="mount" delay={0.1}>
                A designer who thinks in experiences, not interfaces
              </TextReveal>
            </h1>
            <Reveal delay={0.45} className="mt-10 max-w-xl space-y-5">
              <p className="text-lg leading-relaxed text-muted">
                Placeholder bio. {SITE.name} designs across the full spectrum —
                products, brands, dashboards and campaigns — with one belief
                holding it together: {SITE.tagline.toLowerCase()}.
              </p>
              <p className="leading-relaxed text-muted">
                Placeholder bio continued. Every project begins with questions,
                proceeds through evidence, and ends with something people can
                feel. Replace this copy with the real story.
              </p>
            </Reveal>
            <Reveal delay={0.6} className="mt-10">
              <Button href={`mailto:${SITE.email}`} arrow>
                Get in touch
              </Button>
            </Reveal>
          </div>
          <div className="md:col-span-5">
            <ClipImage
              image={{ src: "/images/profile.svg", alt: `Portrait of ${SITE.name}` }}
              className="aspect-[4/5] w-full"
              sizes="(max-width: 768px) 100vw, 40vw"
              priority
            />
          </div>
        </div>
      </Section>

      <Section tone="mist">
        <SectionHeading
          eyebrow="Capabilities"
          title="What I bring to the table"
        />
        <div className="mt-16 grid gap-px overflow-hidden rounded-card bg-line md:grid-cols-2">
          {SKILL_GROUPS.map((group, i) => (
            <div key={group.title} className="bg-white">
              <Reveal delay={i * 0.08} className="h-full p-8 md:p-10">
                <h3 className="font-display text-xl font-medium text-navy">
                  {group.title}
                </h3>
                <p className="mt-2 text-sm text-muted">{group.description}</p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <Badge key={skill}>{skill}</Badge>
                  ))}
                </div>
              </Reveal>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <SectionHeading eyebrow="Kind Words" title="What collaborators say" />
        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.1} className="flex h-full flex-col rounded-card bg-mist p-8">
              <blockquote className="flex-1 leading-relaxed text-navy">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <footer className="mt-8">
                <p className="font-display text-sm font-semibold text-navy">
                  {t.name}
                </p>
                <p className="mt-0.5 text-xs text-muted">
                  {t.role}, {t.company}
                </p>
              </footer>
            </Reveal>
          ))}
        </div>
      </Section>
    </>
  );
}
