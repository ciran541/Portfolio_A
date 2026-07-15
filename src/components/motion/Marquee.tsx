import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface MarqueeProps {
  children: ReactNode;
  /** Seconds per loop — larger is slower */
  speed?: number;
  reverse?: boolean;
  className?: string;
}

/**
 * Infinite horizontal marquee. Content is duplicated (second copy
 * aria-hidden) and the track translates -50% for a seamless loop.
 * Pure CSS animation — the global reduced-motion rule freezes it.
 */
export function Marquee({
  children,
  speed = 40,
  reverse = false,
  className,
}: MarqueeProps) {
  return (
    <div className={cn("overflow-hidden", className)}>
      <div
        className={cn("animate-marquee flex w-max", reverse && "[animation-direction:reverse]")}
        style={{ animationDuration: `${speed}s` }}
      >
        <div className="flex shrink-0 items-center">{children}</div>
        <div className="flex shrink-0 items-center" aria-hidden>
          {children}
        </div>
      </div>
    </div>
  );
}
