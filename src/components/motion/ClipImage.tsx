"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { riseReveal, scaleSettle } from "@/animations/variants";
import { cn } from "@/lib/utils";
import type { ProjectImage } from "@/types";

interface ClipImageProps {
  image: ProjectImage;
  className?: string;
  sizes?: string;
  priority?: boolean;
  /**
   * Render at the image's natural aspect ratio instead of filling a
   * fixed-ratio container — for tall case-study boards (e.g. Behance
   * exports) that must never be cropped.
   */
  natural?: boolean;
}

/**
 * The brand image entrance: the media rises out of an overflow-hidden
 * frame while settling from a gentle overscale. Used for thumbnails,
 * heroes and gallery media so every image arrives the same way.
 * (Transform-based mask, not clip-path — see riseReveal in variants.)
 */
export function ClipImage({
  image,
  className,
  sizes = "(max-width: 768px) 100vw, 50vw",
  priority = false,
  natural = false,
}: ClipImageProps) {
  return (
    <motion.div
      className={cn("relative overflow-hidden rounded-card", className)}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: natural ? 0.1 : 0.25 }}
    >
      <motion.div variants={riseReveal} className="h-full w-full">
        <motion.div variants={scaleSettle} className="relative h-full w-full">
          {natural ? (
            // width/height are placeholder ratios; CSS h-auto w-full lets the
            // browser adopt the real intrinsic ratio once loaded.
            <Image
              src={image.src}
              alt={image.alt}
              width={1400}
              height={1050}
              sizes={sizes}
              priority={priority}
              className="h-auto w-full"
            />
          ) : (
            <Image
              src={image.src}
              alt={image.alt}
              fill
              sizes={sizes}
              priority={priority}
              className="object-cover"
            />
          )}
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
