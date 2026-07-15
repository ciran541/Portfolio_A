"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/animations/gsap";
import { useCursor } from "@/components/providers/CursorProvider";
import { useIsTouchDevice, usePrefersReducedMotion } from "@/hooks/useMediaQuery";
import type { CursorVariant } from "@/types";
import { cn } from "@/lib/utils";

const LABELS: Record<CursorVariant, string> = {
  default: "",
  view: "View",
  open: "Open",
  explore: "Explore",
  drag: "Drag",
  "case-study": "Case Study",
};

/**
 * Premium custom cursor: a small dot that trails the pointer and
 * expands into a labelled pill over interactive surfaces
 * (VIEW / OPEN / EXPLORE / DRAG / CASE STUDY).
 *
 * - Position runs on gsap.quickTo → no React re-render per mousemove.
 * - Renders nothing on touch devices or with reduced motion, and the
 *   native cursor is only hidden while this component is mounted.
 */
export function CustomCursor() {
  const { variant } = useCursor();
  const cursorRef = useRef<HTMLDivElement>(null);
  const isTouch = useIsTouchDevice();
  const reducedMotion = usePrefersReducedMotion();
  const enabled = !isTouch && !reducedMotion;

  useEffect(() => {
    const el = cursorRef.current;
    if (!el || !enabled) return;

    document.documentElement.classList.add("has-custom-cursor");
    const xTo = gsap.quickTo(el, "x", { duration: 0.45, ease: "expo.out" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.45, ease: "expo.out" });

    const onMove = (e: MouseEvent) => {
      xTo(e.clientX);
      yTo(e.clientY);
    };
    window.addEventListener("mousemove", onMove);

    return () => {
      window.removeEventListener("mousemove", onMove);
      gsap.killTweensOf(el);
      document.documentElement.classList.remove("has-custom-cursor");
    };
  }, [enabled]);

  if (!enabled) return null;

  const label = LABELS[variant];
  const active = variant !== "default";

  return (
    <div
      ref={cursorRef}
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[9999] -translate-x-1/2 -translate-y-1/2"
    >
      <div
        className={cn(
          "flex items-center justify-center rounded-full transition-all duration-500 ease-out-expo",
          active
            ? "h-20 w-20 bg-royal/95 backdrop-blur-sm"
            : "h-3 w-3 bg-navy",
        )}
      >
        <span
          className={cn(
            "text-eyebrow select-none whitespace-nowrap text-[0.6rem] text-white transition-opacity duration-300",
            active ? "opacity-100 delay-150" : "opacity-0",
          )}
        >
          {label}
        </span>
      </div>
    </div>
  );
}
