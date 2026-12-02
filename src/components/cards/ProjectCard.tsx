"use client";

import Link from "next/link";
import type { CSSProperties } from "react";
import { ClipImage } from "@/components/motion/ClipImage";
import { Reveal } from "@/components/motion/Reveal";
import { Tape } from "@/components/ui/Tape";
import { Sticker } from "@/components/ui/Sticker";
import { useCursorHover } from "@/components/providers/CursorProvider";
import { placeIn } from "@/animations/variants";
import { cn } from "@/lib/utils";
import type { Project } from "@/types";

interface ProjectCardProps {
  project: Project;
  /** Featured cards get more presence in the grid */
  size?: "default" | "featured";
  /** Resting angle (deg). Straightens and lifts on hover. */
  tilt?: number;
  className?: string;
}

/**
 * The single project card used everywhere a project is listed
 * (homepage, /work, next-project). A print taped to the wall: cream
 * border, handwritten title on the bottom strip, a category sticker.
 * Cursor switches to "read it" over UX work, "view" otherwise.
 */
export function ProjectCard({
  project,
  size = "default",
  tilt = 0,
  className,
}: ProjectCardProps) {
  const cursor = useCursorHover(
    project.category === "UX Case Study" ? "case-study" : "view",
  );

  return (
    <Reveal className={className} variants={placeIn} amount={0.2}>
      <Link
        href={`/work/${project.slug}`}
        className="group block"
        {...cursor}
        aria-label={`${project.title} — ${project.tagline}`}
      >
        <div
          style={{ "--tilt": `${tilt}deg` } as CSSProperties}
          className={cn(
            "relative rounded-paper bg-cream p-2.5 pb-14 shadow-(--shadow-paper) md:p-3 md:pb-16",
            "rotate-(--tilt) transition-[rotate,translate] duration-700 ease-out-expo",
            "group-hover:-translate-y-2 group-hover:rotate-0",
          )}
        >
          <Tape className="-top-3 left-1/2 -translate-x-1/2 -rotate-3" />

          <div
            className={cn(
              "relative overflow-hidden rounded-[2px] bg-oxblood",
              size === "featured" ? "aspect-[4/3]" : "aspect-[4/3] md:aspect-[5/4]",
            )}
          >
            <ClipImage
              image={project.thumbnail}
              className="h-full w-full rounded-none transition-transform duration-700 ease-out-expo group-hover:scale-[1.04]"
              sizes={
                size === "featured"
                  ? "(max-width: 768px) 100vw, 50vw"
                  : "(max-width: 768px) 100vw, 33vw"
              }
            />
          </div>

          <div className="absolute inset-x-4 bottom-2.5 flex items-baseline justify-between gap-4 md:bottom-3">
            <h3 className="text-script-md truncate text-bark">{project.title}</h3>
            <span className="shrink-0 font-script text-xl text-bark/60">
              ’{project.year.slice(2)}
            </span>
          </div>

          <Sticker
            tone="rose"
            size="sm"
            tilt={-tilt * 2 + 4}
            className="absolute -right-3 top-6 z-10 md:-right-4"
          >
            {project.category}
          </Sticker>
        </div>

        <p className="mt-6 max-w-md pl-1 text-sm leading-relaxed text-muted transition-colors duration-300 group-hover:text-blush">
          {project.tagline}
          <span aria-hidden className="ml-2 inline-block text-rose transition-transform duration-500 ease-out-expo group-hover:translate-x-1">
            →
          </span>
        </p>
      </Link>
    </Reveal>
  );
}
