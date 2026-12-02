import Link from "next/link";
import { INTRO } from "@/data/home";
import { PROJECTS, PROJECT_CATEGORIES } from "@/data/projects";
import { Section } from "@/components/layout/Section";
import { TextReveal } from "@/components/motion/TextReveal";
import { Reveal } from "@/components/motion/Reveal";
import { CountUp } from "@/components/motion/CountUp";
import { Doodle } from "@/components/doodles/Doodle";
import { Sticker } from "@/components/ui/Sticker";

/** Every stat is derived from the project data — nothing invented. */
const firstYear = Math.min(...PROJECTS.map((p) => Number(p.year)));

/**
 * A short letter of introduction: one big first-person statement,
 * a paragraph, a handwritten sign-off — and three honest numbers
 * tallied in handwriting.
 */
export function Intro() {
  const stats = [
    { value: PROJECTS.length, label: INTRO.statLabels.projects, count: true },
    { value: PROJECT_CATEGORIES.length, label: INTRO.statLabels.disciplines, count: true },
    { value: firstYear, label: INTRO.statLabels.since, count: false },
  ];

  return (
    <Section id="about" tone="ember-rev" className="pt-12 md:pt-16">
      <div className="grid gap-16 md:grid-cols-12 md:gap-10">
        <div className="md:col-span-8">
          <Reveal>
            <p className="text-script-md mb-6 -rotate-2 text-rose">{INTRO.note}</p>
          </Reveal>
          <p className="text-display-md text-cream">
            <TextReveal>{INTRO.statement}</TextReveal>
          </p>
          <Reveal delay={0.2} className="mt-10 max-w-xl">
            <p className="text-lg leading-relaxed text-muted">{INTRO.body}</p>
          </Reveal>
          <Reveal delay={0.3} className="mt-10 flex flex-wrap items-center gap-8">
            <span className="text-script-lg -rotate-3 text-blush">{INTRO.signature}</span>
            <Link
              href="/about"
              className="group relative inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.18em] text-cream"
            >
              {INTRO.cta}
              <span aria-hidden className="transition-transform duration-500 ease-out-expo group-hover:translate-x-1">→</span>
              <Doodle shape="squiggle" className="absolute -bottom-3 left-0 h-3 w-full text-rose" strokeWidth={2} />
            </Link>
          </Reveal>
        </div>

        <dl className="flex flex-col justify-end gap-10 md:col-span-4 md:pl-8">
          {stats.map((stat, i) => (
            <Reveal key={stat.label} delay={i * 0.12} className="relative">
              <dt className="sr-only">{stat.label}</dt>
              <dd>
                <span className="text-script-lg block text-cream">
                  {stat.count ? <CountUp value={stat.value} /> : stat.value}
                  {stat.count && <span className="text-rose">+</span>}
                </span>
                <span aria-hidden className="mt-1 block text-sm text-muted">{stat.label}</span>
              </dd>
              {i === 0 && (
                <Sticker tone="butter" size="sm" tilt={8} className="absolute -top-2 left-28">
                  {INTRO.countingSticker}
                </Sticker>
              )}
            </Reveal>
          ))}
        </dl>
      </div>
    </Section>
  );
}
