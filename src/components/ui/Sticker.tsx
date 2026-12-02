import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/utils";

export type StickerTone = "cream" | "rose" | "butter" | "wine" | "outline";

interface StickerProps {
  children: ReactNode;
  tone?: StickerTone;
  /** Resting angle in degrees — straightens on hover */
  tilt?: number;
  /** Gentle idle sway (CSS, frozen by reduced-motion) */
  sway?: boolean;
  /** Stagger the sway so neighbours don't move in lockstep */
  swayDelay?: number;
  size?: "sm" | "md" | "lg";
  className?: string;
}

const tones: Record<StickerTone, string> = {
  cream: "bg-cream text-bark",
  rose: "bg-rose text-cream",
  butter: "bg-butter text-bark",
  wine: "bg-wine text-cream",
  outline: "border border-dashed border-blush/50 text-blush",
};

const sizes = {
  sm: "px-3 py-1 text-xs",
  md: "px-4 py-1.5 text-sm",
  lg: "px-5 py-2.5 text-base",
};

/**
 * A die-cut sticker: chunky pill, slight tilt, real drop shadow.
 * Hover straightens it, like pressing it flat with a thumb.
 */
export function Sticker({
  children,
  tone = "cream",
  tilt = 0,
  sway = false,
  swayDelay = 0,
  size = "md",
  className,
}: StickerProps) {
  return (
    <span
      style={
        {
          "--tilt": `${tilt}deg`,
          animationDelay: sway ? `${-swayDelay}s` : undefined,
        } as CSSProperties
      }
      className={cn(
        "inline-flex select-none items-center gap-1.5 whitespace-nowrap rounded-pill font-medium",
        "rotate-(--tilt) transition-[rotate,scale] duration-500 ease-out-expo hover:rotate-0 hover:scale-105",
        tone !== "outline" && "shadow-(--shadow-sticker)",
        sway && "animate-sway",
        tones[tone],
        sizes[size],
        className,
      )}
    >
      {children}
    </span>
  );
}
