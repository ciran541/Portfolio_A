"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/animations/gsap";
import { usePrefersReducedMotion } from "./useMediaQuery";

/**
 * Scroll-linked parallax. Attach the ref to an element and it will
 * drift vertically by ±`distance` px as it crosses the viewport.
 * GSAP context (via useGSAP) handles cleanup automatically.
 */
export function useParallax<T extends HTMLElement>(distance = 60) {
  const ref = useRef<T>(null);
  const reducedMotion = usePrefersReducedMotion();

  useGSAP(
    () => {
      if (!ref.current || reducedMotion) return;
      gsap.fromTo(
        ref.current,
        { y: distance },
        {
          y: -distance,
          ease: "none",
          scrollTrigger: {
            trigger: ref.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        },
      );
    },
    { dependencies: [distance, reducedMotion] },
  );

  return ref;
}
