import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Sticker } from "@/components/ui/Sticker";
import { Doodle } from "@/components/doodles/Doodle";
import { TextReveal } from "@/components/motion/TextReveal";
import { Reveal } from "@/components/motion/Reveal";

export const metadata: Metadata = {
  ...buildMetadata({ title: "Styleguide", path: "/styleguide" }),
  robots: { index: false },
};

const COLORS = [
  { name: "Espresso", token: "espresso", hex: "#160D0A" },
  { name: "Cocoa (page)", token: "cocoa", hex: "#21140F" },
  { name: "Oxblood", token: "oxblood", hex: "#2F1212" },
  { name: "Wine", token: "wine", hex: "#6C3838" },
  { name: "Berry", token: "berry", hex: "#8B1E39" },
  { name: "Rose (accent)", token: "rose", hex: "#CB6161" },
  { name: "Cream (paper)", token: "cream", hex: "#F2E8E5" },
  { name: "Blush (body)", token: "blush", hex: "#EACFCF" },
  { name: "Dusk (muted)", token: "dusk", hex: "#B58B8B" },
  { name: "Bark (ink on paper)", token: "bark", hex: "#4D2525" },
  { name: "Butter (sticky note)", token: "butter", hex: "#F4D58D" },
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
              <p className="mt-3 text-sm font-medium text-cream">{color.name}</p>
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
            <p className="text-xs text-muted">text-display-xl · Fraunces (SOFT 50)</p>
            <p className="text-display-xl mt-2 text-cream">Design is <span className="emph">Divine</span></p>
          </div>
          <div>
            <p className="text-xs text-muted">text-display-lg</p>
            <p className="text-display-lg mt-2 text-cream">Editorial headline</p>
          </div>
          <div>
            <p className="text-xs text-muted">text-display-md</p>
            <p className="text-display-md mt-2 text-cream">Section heading</p>
          </div>
          <div>
            <p className="text-xs text-muted">text-display-sm</p>
            <p className="text-display-sm mt-2 text-cream">
              Standfirst or pull quote
            </p>
          </div>
          <div>
            <p className="text-xs text-muted">Body · Bricolage Grotesque</p>
            <p className="mt-2 max-w-xl leading-relaxed text-muted">
              Body copy stays quiet so the work can speak. Generous line
              height, restrained measure, never more than necessary.
            </p>
          </div>
          <div>
            <p className="text-xs text-muted">text-script-lg / text-script-md · Caveat</p>
            <p className="text-script-lg mt-2 text-rose">design is divine.</p>
            <p className="text-script-md mt-2 text-blush">(a margin note)</p>
          </div>
          <div>
            <p className="text-xs text-muted">text-eyebrow</p>
            <p className="text-eyebrow mt-2 text-rose">Selected Work</p>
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
          <span className="rounded-card bg-espresso p-2">
            <Badge tone="inverse">Inverse</Badge>
          </span>
        </div>
      </Section>

      <Section className="pt-0">
        <h2 className="text-eyebrow mb-8 text-muted">Hand-made pieces</h2>
        <div className="flex flex-wrap items-center gap-10 border-t border-line pt-10">
          <Sticker tone="cream" tilt={-4}>Sticker · cream</Sticker>
          <Sticker tone="rose" tilt={3}>Sticker · rose</Sticker>
          <Sticker tone="butter" tilt={-2} sway>Sticker · butter (sway)</Sticker>
          <Sticker tone="outline" tilt={2}>Sticker · outline</Sticker>
          {(["underline", "circle", "arrow", "sparkle", "squiggle"] as const).map((shape) => (
            <span key={shape} className="flex flex-col items-center gap-2 text-rose">
              <Doodle shape={shape} filled={shape === "sparkle"} className="h-10 w-24" />
              <span className="text-xs text-muted">{shape}</span>
            </span>
          ))}
        </div>
      </Section>

      <Section className="pt-0">
        <h2 className="text-eyebrow mb-8 text-muted">Motion</h2>
        <div className="border-t border-line pt-10">
          <p className="text-display-sm max-w-2xl text-cream">
            <TextReveal>
              Text rises out of masks. Paper is *set down* at an angle and
              straightens on hover. Doodles draw themselves in. Nothing
              bounces, nothing spins.
            </TextReveal>
          </p>
        </div>
      </Section>
    </>
  );
}
