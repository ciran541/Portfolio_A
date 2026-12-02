import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SectionProps {
  children: ReactNode;
  id?: string;
  /**
   * Full-bleed ground behind the content. `plain` shows the page's cocoa;
   * `ember` / `ember-rev` are warm vertical gradients; `deep` sinks to
   * espresso; `paper` is cream notebook paper with dark ink.
   */
  tone?: "plain" | "ember" | "ember-rev" | "deep" | "paper";
  className?: string;
  containerClassName?: string;
}

/**
 * Standard page section: consistent vertical rhythm (--spacing-section)
 * and the editorial container. Every homepage/case-study section
 * composes this so spacing never drifts.
 */
export function Section({
  children,
  id,
  tone = "plain",
  className,
  containerClassName,
}: SectionProps) {
  return (
    <section
      id={id}
      className={cn(
        "section-pad",
        tone === "ember" && "bg-ember",
        tone === "ember-rev" && "bg-ember-rev",
        tone === "deep" && "bg-deep",
        tone === "paper" && "relative bg-notebook text-bark",
        className,
      )}
    >
      <div className={cn("container-edit", containerClassName)}>{children}</div>
    </section>
  );
}
