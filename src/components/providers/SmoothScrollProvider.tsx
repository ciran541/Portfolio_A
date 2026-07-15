"use client";

import { useEffect, type ReactNode } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger } from "@/animations/gsap";
import { LENIS_OPTIONS } from "@/constants/animation";
import { usePrefersReducedMotion } from "@/hooks/useMediaQuery";

/**
 * Lenis smooth scroll, driven by GSAP's ticker so ScrollTrigger and
 * Lenis share one clock (prevents scrub jitter). Disabled entirely
 * for users who prefer reduced motion.
 */
export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;

    const lenis = new Lenis({ ...LENIS_OPTIONS });
    lenis.on("scroll", ScrollTrigger.update);

    const raf = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(raf);
      lenis.destroy();
    };
  }, [reducedMotion]);

  return <>{children}</>;
}
