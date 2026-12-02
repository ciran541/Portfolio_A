"use client";

import { motion, useReducedMotion } from "framer-motion";
import { drawIn } from "@/animations/variants";
import { cn } from "@/lib/utils";

/**
 * Hand-drawn marks — every path is drawn freehand-style (uneven curves,
 * open loops, overshoots) so nothing reads as a geometric icon.
 */
const SHAPES = {
  underline: {
    viewBox: "0 0 300 24",
    paths: ["M4 16 C 46 7, 98 5, 148 10 S 232 19, 296 8"],
  },
  doubleUnderline: {
    viewBox: "0 0 300 30",
    paths: ["M6 10 C 70 4, 160 3, 294 9", "M24 22 C 90 16, 170 17, 270 21"],
  },
  circle: {
    viewBox: "0 0 300 110",
    paths: [
      "M168 10 C 92 2, 14 18, 10 52 C 6 88, 92 104, 168 100 C 246 96, 296 72, 290 44 C 284 14, 212 2, 120 12",
    ],
  },
  arrow: {
    viewBox: "0 0 160 100",
    paths: ["M8 12 C 30 64, 82 88, 146 76", "M126 60 L 148 76 L 124 90"],
  },
  arrowDown: {
    viewBox: "0 0 80 140",
    paths: ["M40 6 C 18 40, 64 70, 38 128", "M22 110 L 38 130 L 56 112"],
  },
  sparkle: {
    viewBox: "0 0 40 40",
    paths: ["M20 2 C 21 14, 26 19, 38 20 C 26 21, 21 26, 20 38 C 19 26, 14 21, 2 20 C 14 19, 19 14, 20 2 Z"],
  },
  squiggle: {
    viewBox: "0 0 130 24",
    paths: ["M2 12 C 12 2, 22 22, 32 12 S 52 2, 62 12 S 82 22, 92 12 S 112 2, 126 12"],
  },
} as const;

export type DoodleShape = keyof typeof SHAPES;

interface DoodleProps {
  shape: DoodleShape;
  className?: string;
  strokeWidth?: number;
  /** Seconds before the stroke starts drawing */
  delay?: number;
  /** Draw on scroll into view (default) or immediately on mount */
  trigger?: "in-view" | "mount";
  /** Fill closed shapes (sparkle) instead of outlining them */
  filled?: boolean;
}

/**
 * A hand-drawn SVG mark that draws itself in. Inherits color from
 * `currentColor` (set text-rose, text-cream…). Decorative: aria-hidden.
 * Reduced motion renders the finished drawing.
 */
export function Doodle({
  shape,
  className,
  strokeWidth = 3,
  delay = 0,
  trigger = "in-view",
  filled = false,
}: DoodleProps) {
  const reducedMotion = useReducedMotion();
  const { viewBox, paths } = SHAPES[shape];

  const play = reducedMotion
    ? {}
    : trigger === "in-view"
      ? { initial: "hidden", whileInView: "visible", viewport: { once: true, amount: 0.6 } }
      : { initial: "hidden", animate: "visible" };

  return (
    <motion.svg
      aria-hidden
      viewBox={viewBox}
      fill="none"
      preserveAspectRatio="none"
      className={cn("pointer-events-none overflow-visible", className)}
      variants={{
        hidden: {},
        visible: { transition: { delayChildren: delay, staggerChildren: 0.35 } },
      }}
      {...play}
    >
      {paths.map((d) => (
        <motion.path
          key={d}
          d={d}
          variants={drawIn}
          stroke="currentColor"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
          fill={filled ? "currentColor" : "none"}
        />
      ))}
    </motion.svg>
  );
}
