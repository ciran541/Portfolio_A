import { SKILL_GROUPS } from "@/data/skills";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Marquee } from "@/components/motion/Marquee";
import { Badge } from "@/components/ui/Badge";

/**
 * Capabilities as two counter-scrolling marquee rows — the full skill
 * set felt in seconds, with /about carrying the detailed breakdown.
 */
export function SkillsMarquee() {
  const half = Math.ceil(SKILL_GROUPS.length / 2);
  const rows = [
    SKILL_GROUPS.slice(0, half).flatMap((g) => g.skills),
    SKILL_GROUPS.slice(half).flatMap((g) => g.skills),
  ];

  return (
    <section id="skills" className="section-pad overflow-hidden">
      <div className="container-edit mb-14">
        <SectionHeading
          eyebrow="Capabilities"
          title="One designer, full spectrum"
        />
      </div>
      <div className="space-y-4">
        {rows.map((skills, i) => (
          <Marquee key={i} speed={55} reverse={i % 2 === 1}>
            {skills.map((skill) => (
              <span key={skill} className="px-2">
                <Badge tone={i % 2 === 0 ? "neutral" : "accent"} className="px-5 py-2.5 text-sm">
                  {skill}
                </Badge>
              </span>
            ))}
          </Marquee>
        ))}
      </div>
    </section>
  );
}
