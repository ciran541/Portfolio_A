import type { Variants } from "framer-motion";
import { DURATION, EASE, STAGGER } from "@/constants/animation";

/* ------------------------------------------------------------------ */
/*  Shared Framer Motion variants — the site's motion vocabulary.     */
/*  Compose these instead of writing inline animation objects.        */
/* ------------------------------------------------------------------ */

/** Fade + rise. The default entrance for blocks of content. */
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: DURATION.base, ease: EASE.outExpo },
  },
};

/** Parent wrapper that staggers its children's `hidden`→`visible`. */
export const staggerParent = (stagger: number = STAGGER.base): Variants => ({
  hidden: {},
  visible: { transition: { staggerChildren: stagger } },
});

/** Line of text rising out of an overflow-hidden mask (.mask-line). */
export const maskLineUp: Variants = {
  hidden: { y: "110%" },
  visible: {
    y: "0%",
    transition: { duration: DURATION.reveal, ease: EASE.outExpo },
  },
};

/**
 * Media rising out of an overflow-hidden frame — the brand image
 * reveal. Transform-based on purpose: clip-path animations silently
 * fail to run in framer-motion 12.42 (verified via /motiontest
 * diagnostic), and transforms composite better anyway.
 */
export const riseReveal: Variants = {
  hidden: { y: "112%" },
  visible: {
    y: "0%",
    transition: { duration: DURATION.slow, ease: EASE.inOutQuart },
  },
};

/** Gentle scale-settle for media inside a clip reveal. */
export const scaleSettle: Variants = {
  hidden: { scale: 1.15 },
  visible: {
    scale: 1,
    transition: { duration: DURATION.slow, ease: EASE.inOutQuart },
  },
};

/** Page transition (used by app/template.tsx). */
export const pageTransition: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: EASE.outExpo },
  },
};

/**
 * Something being set down on the table: rises, rotates a few degrees
 * into place. Pair with a CSS tilt on the child for the resting angle.
 */
export const placeIn: Variants = {
  hidden: { opacity: 0, y: 56, rotate: -4 },
  visible: {
    opacity: 1,
    y: 0,
    rotate: 0,
    transition: { duration: DURATION.slow, ease: EASE.outExpo },
  },
};

/** Hand-drawn stroke drawing itself in (SVG pathLength — not clip-path). */
export const drawIn: Variants = {
  hidden: { pathLength: 0, opacity: 0 },
  visible: {
    pathLength: 1,
    opacity: 1,
    transition: {
      pathLength: { duration: DURATION.slow, ease: EASE.inOutQuart },
      opacity: { duration: 0.01 },
    },
  },
};
