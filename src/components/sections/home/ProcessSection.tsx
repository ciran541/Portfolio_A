import { PROCESS_STEPS } from "@/data/process";
import { PROCESS } from "@/data/home";
import { tiltAt } from "@/constants/animation";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TornEdge } from "@/components/ui/TornEdge";
import { Sticker } from "@/components/ui/Sticker";
import { Reveal } from "@/components/motion/Reveal";
import { Doodle } from "@/components/doodles/Doodle";

/**
 * The process, written up on a page torn from a lined notebook:
 * hand-circled numbers, arrows between steps, a sticky note in the
 * corner.
 */
export function ProcessSection() {
  return (
    <Section id="process" tone="paper" className="mt-6 mb-6">
      <TornEdge side="top" className="text-cream" />

      <div className="relative">
        <SectionHeading onPaper eyebrow={PROCESS.note} title={PROCESS.title} />
        <Sticker
          tone="butter"
          size="lg"
          tilt={6}
          className="absolute right-0 top-0 hidden rounded-[4px] font-script text-xl lg:inline-flex"
        >
          {PROCESS.marginNote}
        </Sticker>
      </div>

      <ol className="mt-20 grid gap-14 md:grid-cols-4 md:gap-8">
        {PROCESS_STEPS.map((step, i) => (
          <li key={step.index} className="relative">
            <Reveal delay={i * 0.12}>
              <div className="relative mb-6 inline-block px-5 py-1">
                <span
                  className="font-script text-6xl font-bold text-wine"
                  style={{ display: "inline-block", rotate: `${tiltAt(i) * 2}deg` }}
                >
                  {step.index}
                </span>
                <Doodle
                  shape="circle"
                  delay={0.3 + i * 0.15}
                  strokeWidth={2}
                  className="absolute inset-0 h-full w-full text-rose"
                />
              </div>
              <h3 className="font-display text-3xl text-bark">{step.title}</h3>
              <p className="mt-3 leading-relaxed text-bark/75">{step.description}</p>
            </Reveal>
            {i < PROCESS_STEPS.length - 1 && (
              <Doodle
                shape="arrow"
                delay={0.6 + i * 0.15}
                strokeWidth={2}
                className="absolute -right-7 top-6 hidden h-8 w-12 text-bark/50 md:block"
              />
            )}
          </li>
        ))}
      </ol>

      <TornEdge side="bottom" className="text-cream" />
    </Section>
  );
}
