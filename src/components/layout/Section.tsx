import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SectionProps {
  children: ReactNode;
  id?: string;
  /** Full-bleed background tone behind the contained content */
  tone?: "white" | "mist" | "navy";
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
  tone = "white",
  className,
  containerClassName,
}: SectionProps) {
  return (
    <section
      id={id}
      className={cn(
        "section-pad",
        tone === "mist" && "bg-mist",
        tone === "navy" && "bg-navy text-white",
        className,
      )}
    >
      <div className={cn("container-edit", containerClassName)}>{children}</div>
    </section>
  );
}
