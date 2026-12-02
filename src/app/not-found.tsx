import { NOT_FOUND } from "@/data/home";
import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/Button";
import { TextReveal } from "@/components/motion/TextReveal";
import { Reveal } from "@/components/motion/Reveal";
import { Doodle } from "@/components/doodles/Doodle";

export default function NotFound() {
  return (
    <Section tone="ember" className="flex min-h-[80vh] items-center pt-44">
      <div>
        <p className="text-script-md mb-4 -rotate-2 text-rose">{NOT_FOUND.note}</p>
        <h1 className="text-display-lg max-w-4xl text-cream">
          <TextReveal trigger="mount">{NOT_FOUND.title}</TextReveal>
        </h1>
        <Doodle shape="squiggle" trigger="mount" delay={0.8} className="mt-8 h-6 w-40 text-rose" />
        <Reveal delay={0.4} className="mt-10">
          <Button href="/" arrow>
            {NOT_FOUND.cta}
          </Button>
        </Reveal>
      </div>
    </Section>
  );
}
