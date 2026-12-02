import { TextReveal } from "@/components/motion/TextReveal";
import { Reveal } from "@/components/motion/Reveal";
import { Doodle } from "@/components/doodles/Doodle";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  /** Handwritten margin note above the title, e.g. "(01) things I've made" */
  eyebrow?: string;
  /** Title copy — *word* renders as emphasis */
  title: string;
  description?: string;
  align?: "left" | "center";
  /** Heading level for document outline (visual size is independent) */
  as?: "h1" | "h2" | "h3";
  /** Dark ink for cream "paper" sections */
  onPaper?: boolean;
  className?: string;
}

/**
 * Section opener: a handwritten note with a little sparkle, then the
 * serif display title rising word by word.
 */
export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  as: Tag = "h2",
  onPaper = false,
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
          <p
            className={cn(
              "text-script-md mb-4 inline-flex items-center gap-2",
              onPaper ? "text-wine" : "text-rose",
            )}
          >
            <Doodle shape="sparkle" filled className="h-4 w-4" />
            {eyebrow}
          </p>
        </Reveal>
      )}
      <Tag className={cn("text-display-md", onPaper ? "text-bark" : "text-cream")}>
        <TextReveal>{title}</TextReveal>
      </Tag>
      {description && (
        <Reveal delay={0.15}>
          <p
            className={cn(
              "mt-6 max-w-xl text-lg leading-relaxed",
              onPaper ? "text-bark/75" : "text-muted",
            )}
          >
            {description}
          </p>
        </Reveal>
      )}
    </div>
  );
}
