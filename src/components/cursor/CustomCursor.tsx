"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/animations/gsap";
import { useCursor } from "@/components/providers/CursorProvider";
import { useIsTouchDevice, usePrefersReducedMotion } from "@/hooks/useMediaQuery";
import type { CursorVariant } from "@/types";
import { cn } from "@/lib/utils";

const LABELS: Record<CursorVariant, string> = {
  default: "",
  view: "peek ✦",
  open: "open",
  explore: "let's go",
  drag: "drag me",
  "case-study": "read it",
};

/**
 * Custom cursor: a small cream dot that trails the pointer and swells
 * into a rose blob with a handwritten label over interactive surfaces
 * ("peek ✦", "drag me", "read it"…).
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

    const xTo = gsap.quickTo(el, "x", { duration: 0.45, ease: "expo.out" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.45, ease: "expo.out" });

    // Hide the native cursor only once ours is actually tracking the
    // pointer — if anything fails before that, the system cursor stays.
    let shown = false;
    const onMove = (e: MouseEvent) => {
      if (!shown) {
        shown = true;
        gsap.set(el, { x: e.clientX, y: e.clientY, autoAlpha: 1 });
        document.documentElement.classList.add("has-custom-cursor");
        return;
      }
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
      style={{ visibility: "hidden", opacity: 0 }}
      className={cn(
        "pointer-events-none fixed left-0 top-0 z-[9999] -translate-x-1/2 -translate-y-1/2",
        // Difference blend keeps the idle dot visible on dark grounds AND
        // on cream paper. Must sit on this outer layer: blending is scoped
        // to the stacking context this fixed element creates.
        !active && "mix-blend-difference",
      )}
    >
      <div
        className={cn(
          "flex items-center justify-center rounded-full transition-all duration-500 ease-out-expo",
          active
            ? "h-24 w-24 -rotate-6 bg-rose/95 shadow-(--shadow-sticker)"
            : "h-4 w-4 bg-white",
        )}
      >
        <span
          className={cn(
            "select-none whitespace-nowrap font-script text-xl leading-none text-cream transition-opacity duration-300",
            active ? "opacity-100 delay-150" : "opacity-0",
          )}
        >
          {label}
        </span>
      </div>
    </div>
  );
}
