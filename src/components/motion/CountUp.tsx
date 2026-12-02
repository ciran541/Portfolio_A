"use client";

import { animate, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef } from "react";
import { DURATION, EASE } from "@/constants/animation";

/**
 * A number that tallies up when scrolled into view. Server-renders the
 * final value (so no-JS and crawlers see the truth), resets to 0 on
 * mount, then counts. Reduced motion: shows the value, no count.
 */
export function CountUp({ value, className }: { value: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || reducedMotion) return;
    if (!inView) {
      el.textContent = "0";
      return;
    }
    const controls = animate(0, value, {
      duration: DURATION.slow * 1.5,
      ease: EASE.outExpo,
      onUpdate: (v) => {
        el.textContent = String(Math.round(v));
      },
    });
    return () => controls.stop();
  }, [inView, value, reducedMotion]);

  return (
    <span ref={ref} className={className}>
      {value}
    </span>
  );
}
