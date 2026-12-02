import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface BadgeProps {
  children: ReactNode;
  tone?: "neutral" | "accent" | "inverse";
  className?: string;
}

/** Small pill label for categories, tags and tools. */
export function Badge({ children, tone = "neutral", className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-pill px-3.5 py-1.5 text-xs font-medium tracking-wide",
        tone === "neutral" && "border border-line bg-white/[0.03] text-blush",
        tone === "accent" && "bg-rose/15 text-rose",
        tone === "inverse" && "bg-espresso/70 text-cream backdrop-blur-sm",
        className,
      )}
    >
      {children}
    </span>
  );
}
