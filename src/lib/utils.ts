import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

/**
 * tailwind-merge only knows Tailwind's built-in scale, so it would read
 * our custom type utilities (text-display-md, text-script-lg…) as text
 * *colors* and drop them when a color class follows. Register them as
 * font sizes so `cn("text-display-md", "text-cream")` keeps both.
 */
const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      "font-size": [
        {
          text: [
            "display-xl",
            "display-lg",
            "display-md",
            "display-sm",
            "script-lg",
            "script-md",
            "eyebrow",
          ],
        },
      ],
    },
  },
});

/** Merge Tailwind classes with correct precedence. */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
