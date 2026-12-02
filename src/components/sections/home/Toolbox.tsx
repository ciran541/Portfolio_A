"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import { SKILL_GROUPS } from "@/data/skills";
import { TOOLBOX } from "@/data/home";
import { EASE, SPRING, tiltAt } from "@/constants/animation";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Sticker, type StickerTone } from "@/components/ui/Sticker";
import { Doodle } from "@/components/doodles/Doodle";
import { useCursorHover } from "@/components/providers/CursorProvider";
import { useIsTouchDevice, usePrefersReducedMotion } from "@/hooks/useMediaQuery";
import { cn } from "@/lib/utils";

/** Each skill group gets its own sticker sheet colour. */
const GROUP_TONES: StickerTone[] = ["cream", "rose", "butter", "wine"];
const DOTS: Partial<Record<StickerTone, string>> = {
  cream: "bg-cream",
  rose: "bg-rose",
  butter: "bg-butter",
  wine: "bg-wine ring-1 ring-blush/40",
};

/**
 * The full skill set as a pile of stickers — pick them up and move them
 * around (pointer devices). Drag is off on touch, where it would fight
 * with scrolling, and with reduced motion.
 */
export function Toolbox() {
  const boardRef = useRef<HTMLDivElement>(null);
  const isTouch = useIsTouchDevice();
  const reducedMotion = usePrefersReducedMotion();
  const draggable = !isTouch && !reducedMotion;
  const dragCursor = useCursorHover("drag");

  const stickers = SKILL_GROUPS.flatMap((group, g) =>
    group.skills.map((skill) => ({ skill, tone: GROUP_TONES[g % GROUP_TONES.length] })),
  );

  return (
    <Section id="skills" tone="ember-rev">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <SectionHeading eyebrow={TOOLBOX.note} title={TOOLBOX.title} />
        {draggable && (
          <p className="text-script-md flex items-center gap-2 rotate-2 text-blush">
            {TOOLBOX.hint}
            <Doodle shape="arrowDown" className="h-12 w-6 text-blush/70" />
          </p>
        )}
      </div>

      <div
        ref={boardRef}
        className="relative mt-14 flex flex-wrap items-center justify-center gap-x-4 gap-y-6 rounded-card border border-dashed border-line px-4 py-14 md:px-16 md:py-20"
      >
        {stickers.map(({ skill, tone }, i) => (
          <motion.div
            key={skill}
            drag={draggable}
            dragConstraints={boardRef}
            dragElastic={0.1}
            dragTransition={{ bounceStiffness: SPRING.settle.stiffness, bounceDamping: SPRING.settle.damping }}
            whileDrag={{ scale: 1.1, zIndex: 30, transition: { duration: 0.2 } }}
            initial={{ opacity: 0, y: 24, scale: 0.85 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6, ease: EASE.outExpo, delay: (i % 8) * 0.05 }}
            className={draggable ? "cursor-grab touch-none active:cursor-grabbing" : undefined}
            {...(draggable ? dragCursor : {})}
          >
            <Sticker tone={tone} tilt={tiltAt(i + 2) * 2.4} size={i % 5 === 0 ? "lg" : "md"}>
              {skill}
            </Sticker>
          </motion.div>
        ))}
      </div>

      <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {SKILL_GROUPS.map((group, g) => (
          <div key={group.title} className="flex gap-3">
            <span aria-hidden className={cn("mt-2 h-3 w-3 shrink-0 rounded-full", DOTS[GROUP_TONES[g % GROUP_TONES.length]])} />
            <div>
              <p className="font-display text-lg text-cream">{group.title}</p>
              <p className="mt-1 text-sm leading-relaxed text-muted">{group.description}</p>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
