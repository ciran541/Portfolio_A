import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/Button";
import { TextReveal } from "@/components/motion/TextReveal";
import { Reveal } from "@/components/motion/Reveal";

export default function NotFound() {
  return (
    <Section className="flex min-h-[70vh] items-center pt-44">
      <div>
        <p className="text-eyebrow mb-6 text-royal">404</p>
        <h1 className="text-display-lg max-w-4xl text-navy">
          <TextReveal trigger="mount">
            This page is still a wireframe
          </TextReveal>
        </h1>
        <Reveal delay={0.4} className="mt-10">
          <Button href="/" arrow>
            Back to home
          </Button>
        </Reveal>
      </div>
    </Section>
  );
}
