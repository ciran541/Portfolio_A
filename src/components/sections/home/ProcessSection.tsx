import { PROCESS_STEPS } from "@/data/process";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";

/** The four-step design process, rendered from data. */
export function ProcessSection() {
  return (
    <Section id="process">
      <SectionHeading
        eyebrow="Process"
        title="How the work gets made"
        description="Every engagement follows the same disciplined arc — so creativity has structure to push against."
      />
      <ol className="mt-16 grid gap-px overflow-hidden rounded-card bg-line md:grid-cols-4">
        {PROCESS_STEPS.map((step, i) => (
          <li key={step.index} className="bg-white">
            <Reveal delay={i * 0.1} className="h-full p-8">
              <span className="font-display text-sm font-semibold text-royal">
                {step.index}
              </span>
              <h3 className="mt-4 font-display text-xl font-medium text-navy">
                {step.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                {step.description}
              </p>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}
