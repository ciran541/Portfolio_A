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
        tone === "neutral" && "bg-mist text-ink",
        tone === "accent" && "bg-lavender/60 text-navy",
        tone === "inverse" && "bg-white/10 text-white backdrop-blur-sm",
        className,
      )}
    >
      {children}
    </span>
  );
}
