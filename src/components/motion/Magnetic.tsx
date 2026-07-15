"use client";

import type { ReactNode } from "react";
import { useMagnetic } from "@/hooks/useMagnetic";
import { cn } from "@/lib/utils";

interface MagneticProps {
  children: ReactNode;
  className?: string;
  strength?: number;
}

/**
 * Wraps any element with magnetic hover (leans toward the cursor).
 * No-ops on touch devices and with reduced motion — see useMagnetic.
 */
export function Magnetic({ children, className, strength = 0.35 }: MagneticProps) {
  const ref = useMagnetic<HTMLDivElement>(strength);
  return (
    <div ref={ref} className={cn("inline-block", className)}>
      {children}
    </div>
  );
}
