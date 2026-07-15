import { TextReveal } from "@/components/motion/TextReveal";
import { Reveal } from "@/components/motion/Reveal";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  /** Heading level for document outline (visual size is independent) */
  as?: "h1" | "h2" | "h3";
  className?: string;
}

/**
 * Standard editorial section opener: numbered eyebrow, display title
 * with masked text reveal, optional standfirst paragraph.
 */
export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  as: Tag = "h2",
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "max-w-4xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      {eyebrow && (
        <Reveal>
          <p className="text-eyebrow mb-5 text-royal">{eyebrow}</p>
        </Reveal>
      )}
      <Tag className="text-display-md text-navy">
        <TextReveal>{title}</TextReveal>
      </Tag>
      {description && (
        <Reveal delay={0.15}>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
            {description}
          </p>
        </Reveal>
      )}
    </div>
  );
}
