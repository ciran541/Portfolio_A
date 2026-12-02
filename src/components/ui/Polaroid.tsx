import Image from "next/image";
import type { CSSProperties } from "react";
import { Tape } from "@/components/ui/Tape";
import { cn } from "@/lib/utils";
import type { ProjectImage } from "@/types";

interface PolaroidProps {
  image: ProjectImage;
  /** Handwritten caption on the bottom strip */
  caption?: string;
  tilt?: number;
  sizes?: string;
  priority?: boolean;
  className?: string;
}

/**
 * An instant photo, taped down at a slight angle. Straightens a little
 * on hover. Used for the portrait (hero, about).
 */
export function Polaroid({
  image,
  caption,
  tilt = 3,
  sizes = "(max-width: 768px) 80vw, 35vw",
  priority = false,
  className,
}: PolaroidProps) {
  return (
    <figure
      style={{ "--tilt": `${tilt}deg` } as CSSProperties}
      className={cn(
        "relative rounded-paper bg-cream p-3 pb-16 shadow-(--shadow-paper) md:p-4 md:pb-20",
        "rotate-(--tilt) transition-[rotate] duration-700 ease-out-expo hover:rotate-0",
        className,
      )}
    >
      <Tape className="-top-3 left-1/2 -translate-x-1/2 -rotate-3" />
      <div className="relative aspect-[4/5] overflow-hidden rounded-[2px] bg-oxblood">
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover"
        />
      </div>
      {caption && (
        <figcaption className="text-script-md absolute inset-x-0 bottom-3 text-center text-bark md:bottom-5">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
