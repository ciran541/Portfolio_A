"use client";

import Link from "next/link";
import { ClipImage } from "@/components/motion/ClipImage";
import { Reveal } from "@/components/motion/Reveal";
import { Badge } from "@/components/ui/Badge";
import { useCursorHover } from "@/components/providers/CursorProvider";
import { cn } from "@/lib/utils";
import type { Project } from "@/types";

interface ProjectCardProps {
  project: Project;
  /** Featured cards get more presence in the grid */
  size?: "default" | "featured";
  className?: string;
}

/**
 * The single project card used everywhere a project is listed
 * (homepage featured grid, /work index, related projects).
 * Cursor switches to CASE STUDY over UX work, VIEW otherwise.
 */
export function ProjectCard({
  project,
  size = "default",
  className,
}: ProjectCardProps) {
  const cursor = useCursorHover(
    project.category === "UX Case Study" ? "case-study" : "view",
  );

  return (
    <Reveal className={className}>
      <Link
        href={`/work/${project.slug}`}
        className="group block"
        {...cursor}
        aria-label={`${project.title} — ${project.tagline}`}
      >
        <div
          className={cn(
            "relative overflow-hidden rounded-card bg-mist",
            size === "featured" ? "aspect-[4/3]" : "aspect-[4/3] md:aspect-square",
          )}
        >
          <ClipImage
            image={project.thumbnail}
            className="h-full w-full rounded-none transition-transform duration-700 ease-out-expo group-hover:scale-[1.03]"
            sizes={
              size === "featured"
                ? "(max-width: 768px) 100vw, 66vw"
                : "(max-width: 768px) 100vw, 33vw"
            }
          />
          <div className="absolute left-4 top-4 z-10">
            <Badge tone="inverse">{project.category}</Badge>
          </div>
        </div>

        <div className="mt-5 flex items-baseline justify-between gap-4">
          <div>
            <h3 className="font-display text-xl font-medium text-navy transition-colors duration-300 group-hover:text-royal md:text-2xl">
              {project.title}
            </h3>
            <p className="mt-1 max-w-md text-sm leading-relaxed text-muted">
              {project.tagline}
            </p>
          </div>
          <span className="text-eyebrow shrink-0 text-muted">{project.year}</span>
        </div>
      </Link>
    </Reveal>
  );
}
