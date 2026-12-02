"use client";

import { useEffect } from "react";
import { useMotionValue, useSpring, type MotionValue } from "framer-motion";
import { SPRING } from "@/constants/animation";
import { useIsTouchDevice, usePrefersReducedMotion } from "./useMediaQuery";

/**
 * Pointer position across the viewport as springy motion values in
 * [-1, 1]. Feed them through useTransform with a per-element depth to
 * make a composition lean gently toward the cursor. Stays at 0 on
 * touch devices and with reduced motion.
 */
export function usePointerDrift(): { x: MotionValue<number>; y: MotionValue<number> } {
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, SPRING.drift);
  const y = useSpring(rawY, SPRING.drift);
  const isTouch = useIsTouchDevice();
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (isTouch || reducedMotion) return;
    const onMove = (e: PointerEvent) => {
      rawX.set((e.clientX / window.innerWidth) * 2 - 1);
      rawY.set((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      rawX.set(0);
      rawY.set(0);
    };
  }, [isTouch, reducedMotion, rawX, rawY]);

  return { x, y };
}
