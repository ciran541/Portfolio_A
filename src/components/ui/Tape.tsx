import { cn } from "@/lib/utils";

/**
 * A strip of translucent washi tape holding something to the page.
 * Position it with className (absolute coordinates + rotation).
 */
export function Tape({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={cn(
        "pointer-events-none absolute z-10 block h-6 w-20 rounded-[1px] bg-butter/80 shadow-[0_1px_3px_rgba(0,0,0,0.25)]",
        // Faint woven texture so it reads as washi tape, not a UI bar
        "bg-[repeating-linear-gradient(90deg,transparent_0_3px,rgba(255,255,255,0.18)_3px_4px)]",
        className,
      )}
    />
  );
}
