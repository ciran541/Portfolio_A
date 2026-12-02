import { cn } from "@/lib/utils";

/**
 * A ragged paper edge. Sits on the boundary of a paper section and
 * takes its color from `currentColor` (e.g. text-cream).
 */
export function TornEdge({
  side = "top",
  className,
}: {
  side?: "top" | "bottom";
  className?: string;
}) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 1200 24"
      preserveAspectRatio="none"
      className={cn(
        "pointer-events-none absolute inset-x-0 block h-4 w-full md:h-6",
        side === "top" ? "bottom-full" : "top-full rotate-180",
        className,
      )}
    >
      <path
        fill="currentColor"
        d="M0 24 L0 14 L38 9 L71 16 L112 7 L150 13 L196 5 L229 12 L268 8 L310 17 L348 6 L392 11 L431 4 L470 13 L512 9 L551 18 L590 7 L634 12 L671 3 L713 14 L752 8 L797 15 L836 6 L874 11 L918 4 L955 13 L997 9 L1036 16 L1078 6 L1117 12 L1160 5 L1200 11 L1200 24 Z"
      />
    </svg>
  );
}
