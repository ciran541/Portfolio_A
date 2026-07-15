import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { TextReveal } from "@/components/motion/TextReveal";
import { Reveal } from "@/components/motion/Reveal";

export const metadata: Metadata = {
  ...buildMetadata({ title: "Styleguide", path: "/styleguide" }),
  robots: { index: false },
};

const COLORS = [
  { name: "Deep Navy", token: "navy", hex: "#12163D" },
  { name: "Royal Purple", token: "royal", hex: "#8B3DFF" },
  { name: "Bright Magenta", token: "magenta", hex: "#D54EFF" },
  { name: "Electric Blue", token: "electric", hex: "#4F8BFF" },
  { name: "Lavender", token: "lavender", hex: "#D8CCFF" },
  { name: "Soft Grey", token: "mist", hex: "#F5F5F7" },
  { name: "Dark Grey", token: "ink", hex: "#3D3D3D" },
];

/**
 * Internal design-system reference (noindex). Living documentation of
 * tokens and components — check here before inventing a new style.
 */
export default function StyleguidePage() {
  return (
    <>
      <Section className="pt-44 md:pt-56">
        <SectionHeading
          as="h1"
          eyebrow="Internal"
          title="Design system reference"
          description="Tokens, type, color and components in one place. If it's not here, it shouldn't be in the product."
        />
      </Section>

      <Section className="pt-0">
        <h2 className="text-eyebrow mb-8 text-muted">Color tokens</h2>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {COLORS.map((color, i) => (
            <Reveal key={color.token} delay={i * 0.05}>
              <div
                className="h-28 rounded-card border border-line"
                style={{ backgroundColor: color.hex }}
              />
              <p className="mt-3 text-sm font-medium text-navy">{color.name}</p>
              <p className="text-xs text-muted">
                --color-{color.token} · {color.hex}
              </p>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section className="pt-0">
        <h2 className="text-eyebrow mb-8 text-muted">Typography</h2>
        <div className="space-y-10 border-t border-line pt-10">
          <div>
            <p className="text-xs text-muted">text-display-xl · Space Grotesk</p>
            <p className="text-display-xl mt-2 text-navy">Design is Divine</p>
          </div>
          <div>
            <p className="text-xs text-muted">text-display-lg</p>
            <p className="text-display-lg mt-2 text-navy">Editorial headline</p>
          </div>
          <div>
            <p className="text-xs text-muted">text-display-md</p>
            <p className="text-display-md mt-2 text-navy">Section heading</p>
          </div>
          <div>
            <p className="text-xs text-muted">text-display-sm</p>
            <p className="text-display-sm mt-2 text-navy">
              Standfirst or pull quote
            </p>
          </div>
          <div>
            <p className="text-xs text-muted">Body · Inter</p>
            <p className="mt-2 max-w-xl leading-relaxed text-muted">
              Body copy stays quiet so the work can speak. Generous line
              height, restrained measure, never more than necessary.
            </p>
          </div>
          <div>
            <p className="text-xs text-muted">text-eyebrow</p>
            <p className="text-eyebrow mt-2 text-royal">Selected Work</p>
          </div>
        </div>
      </Section>

      <Section className="pt-0">
        <h2 className="text-eyebrow mb-8 text-muted">Buttons</h2>
        <div className="flex flex-wrap items-center gap-6 border-t border-line pt-10">
          <Button arrow>Primary action</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="ghost" arrow>
            Ghost link
          </Button>
          <Button size="lg" arrow>
            Large primary
          </Button>
        </div>
      </Section>

      <Section className="pt-0">
        <h2 className="text-eyebrow mb-8 text-muted">Badges</h2>
        <div className="flex flex-wrap gap-3 border-t border-line pt-10">
          <Badge>Neutral</Badge>
          <Badge tone="accent">Accent</Badge>
          <span className="rounded-card bg-navy p-2">
            <Badge tone="inverse">Inverse</Badge>
          </span>
        </div>
      </Section>

      <Section className="pt-0">
        <h2 className="text-eyebrow mb-8 text-muted">Motion</h2>
        <div className="border-t border-line pt-10">
          <p className="text-display-sm max-w-2xl text-navy">
            <TextReveal>
              Text rises out of masks. Images rise out of frames. Buttons
              are magnetic. Nothing bounces, nothing spins.
            </TextReveal>
          </p>
        </div>
      </Section>
    </>
  );
}
