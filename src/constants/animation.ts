/* ------------------------------------------------------------------ */
/*  Shared motion vocabulary. Every animation in the site pulls its   */
/*  timing from here so the whole experience moves as one system.     */
/* ------------------------------------------------------------------ */

/** Framer Motion cubic-bezier arrays */
export const EASE = {
  outExpo: [0.16, 1, 0.3, 1] as const,
  inOutQuart: [0.76, 0, 0.24, 1] as const,
  brand: [0.65, 0.05, 0, 1] as const,
};

/** GSAP-compatible easing strings (matching the curves above) */
export const GSAP_EASE = {
  outExpo: "expo.out",
  inOutQuart: "power4.inOut",
  brand: "power3.inOut",
} as const;

export const DURATION = {
  fast: 0.4,
  base: 0.8,
  slow: 1.2,
  reveal: 1.0,
} as const;

export const STAGGER = {
  tight: 0.04,
  base: 0.08,
  loose: 0.15,
} as const;

/** Lenis smooth-scroll configuration */
export const LENIS_OPTIONS = {
  duration: 1.1,
  touchMultiplier: 1.5,
  smoothWheel: true,
} as const;

/**
 * Hand-placed tilts (degrees). Cycled by index so nothing sits
 * perfectly square — deterministic, so server and client agree.
 */
export const TILTS = [-1.5, 1, -0.75, 1.25, -1, 0.75] as const;
export const tiltAt = (i: number) => TILTS[i % TILTS.length];

/** Springs for pointer-follow and drag — heavily damped: no bounce. */
export const SPRING = {
  drift: { stiffness: 60, damping: 22, mass: 0.6 },
  settle: { stiffness: 260, damping: 32 },
} as const;
