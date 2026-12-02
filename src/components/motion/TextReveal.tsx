"use client";

import { motion, useReducedMotion } from "framer-motion";
import { createElement, Fragment, type JSX } from "react";
import { maskLineUp, staggerParent } from "@/animations/variants";
import { STAGGER } from "@/constants/animation";
import { parseEmphasis, stripEmphasis } from "@/lib/emphasis";
import { cn } from "@/lib/utils";

interface TextRevealProps {
  /** Copy string; *word* renders as rose wonky italic (see lib/emphasis) */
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
  const words = parseEmphasis(children);

  if (reducedMotion) {
    return createElement(
      as,
      { className },
      words.map((w, i) => (
        <span key={i} className={w.em ? "emph" : undefined}>
          {w.text}
          {i < words.length - 1 ? " " : ""}
        </span>
      )),
    );
  }

  const viewProps =
    trigger === "in-view"
      ? { whileInView: "visible" as const, viewport: { once: true, amount: 0.5 } }
      : { animate: "visible" as const };

  return (
    <motion.span
      role="text"
      aria-label={stripEmphasis(children)}
      className={cn("inline", className)}
      initial="hidden"
      variants={staggerParent(STAGGER.tight)}
      transition={{ delayChildren: delay }}
      {...viewProps}
    >
      {words.map((word, i) => (
        <Fragment key={i}>
          {/* pb/-mb gives descenders and italic overhang room inside the mask */}
          <span aria-hidden className="mask-line -mb-[0.12em] !inline-block pb-[0.12em] pr-[0.04em] align-bottom">
            <motion.span variants={maskLineUp} className={cn("inline-block", word.em && "emph")}>
              {word.text}
            </motion.span>
          </span>
          {/* The space lives between masks: trailing spaces inside an
              inline-block are collapsed, gluing words together */}
          {i < words.length - 1 && " "}
        </Fragment>
      ))}
    </motion.span>
  );
}
