"use client";

import { motion, useReducedMotion } from "framer-motion";
import { createElement, type JSX } from "react";
import { maskLineUp, staggerParent } from "@/animations/variants";
import { STAGGER } from "@/constants/animation";
import { cn } from "@/lib/utils";

interface TextRevealProps {
  children: string;
  /** Rendered element — keeps the heading semantic while animating */
  as?: keyof JSX.IntrinsicElements;
  className?: string;
  /** Fires when scrolled into view (default) vs. immediately on mount */
  trigger?: "in-view" | "mount";
  delay?: number;
}

/**
 * Editorial text reveal: splits the string into words, each rising out
 * of its own overflow mask with a stagger. Screen readers get the
 * intact string via aria-label; the animated words are aria-hidden.
 */
export function TextReveal({
  children,
  as = "span",
  className,
  trigger = "in-view",
  delay = 0,
}: TextRevealProps) {
  const reducedMotion = useReducedMotion();
  const words = children.split(" ");

  if (reducedMotion) {
    return createElement(as, { className }, children);
  }

  const viewProps =
    trigger === "in-view"
      ? { whileInView: "visible" as const, viewport: { once: true, amount: 0.5 } }
      : { animate: "visible" as const };

  return (
    <motion.span
      role="text"
      aria-label={children}
      className={cn("inline", className)}
      initial="hidden"
      variants={staggerParent(STAGGER.tight)}
      transition={{ delayChildren: delay }}
      {...viewProps}
    >
      {words.map((word, i) => (
        <span key={i} aria-hidden className="mask-line !inline-block align-bottom">
          <motion.span variants={maskLineUp} className="inline-block">
            {word}
            {i < words.length - 1 ? " " : ""}
          </motion.span>
        </span>
      ))}
    </motion.span>
  );
}
