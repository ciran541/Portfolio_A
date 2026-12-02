import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { SITE } from "@/constants/site";
import { tiltAt } from "@/constants/animation";
import { ABOUT } from "@/data/home";
import { SKILL_GROUPS } from "@/data/skills";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Sticker } from "@/components/ui/Sticker";
import { Button } from "@/components/ui/Button";
import { Polaroid } from "@/components/ui/Polaroid";
import { TextReveal } from "@/components/motion/TextReveal";
import { Reveal } from "@/components/motion/Reveal";
import { Doodle } from "@/components/doodles/Doodle";
import { TestimonialsRail } from "@/components/sections/home/TestimonialsRail";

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
      <Section tone="ember" className="pt-40 md:pt-52">
        <div className="grid items-center gap-16 md:grid-cols-12">
          <div className="md:col-span-7">
            <Reveal>
              <p className="text-script-md mb-4 -rotate-2 text-rose">{ABOUT.note}</p>
            </Reveal>
            <h1 className="text-display-lg text-cream">
              <TextReveal trigger="mount" delay={0.1}>
                {ABOUT.title}
              </TextReveal>
            </h1>
            <Reveal delay={0.45} className="mt-10 max-w-xl space-y-5">
              {ABOUT.bio.map((paragraph) => (
                <p key={paragraph} className="text-lg leading-relaxed text-muted">
                  {paragraph}
                </p>
              ))}
            </Reveal>
            <Reveal delay={0.6} className="mt-10 flex flex-wrap items-center gap-8">
              <Button href={`mailto:${SITE.email}`} arrow>
                {ABOUT.cta}
              </Button>
              <span className="text-script-lg -rotate-3 text-blush">{ABOUT.signature}</span>
            </Reveal>
          </div>
          <div className="relative mx-auto w-[78%] max-w-sm md:col-span-5 md:w-full">
            <Polaroid
              image={{ src: "/images/avatar.svg", alt: `Illustrated avatar of ${SITE.name}` }}
              caption={ABOUT.portraitCaption}
              tilt={-3}
              priority
            />
            <Doodle shape="sparkle" filled trigger="mount" delay={1} className="absolute -right-6 -top-6 h-10 w-10 animate-sway text-butter" />
          </div>
        </div>
      </Section>

      <Section tone="ember-rev">
        <SectionHeading eyebrow={ABOUT.skillsNote} title={ABOUT.skillsTitle} />
        <div className="mt-16 grid gap-10 md:grid-cols-2">
          {SKILL_GROUPS.map((group, i) => (
            <Reveal
              key={group.title}
              delay={i * 0.08}
              className="h-full rounded-card border border-dashed border-line p-8 md:p-10"
            >
              <h3 className="font-display text-2xl text-cream">{group.title}</h3>
              <p className="mt-2 text-muted">{group.description}</p>
              <div className="mt-7 flex flex-wrap gap-3">
                {group.skills.map((skill, s) => (
                  <Sticker key={skill} tone={i % 2 === 0 ? "cream" : "rose"} tilt={tiltAt(s + i) * 1.5} size="sm">
                    {skill}
                  </Sticker>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <TestimonialsRail />
    </>
  );
}
