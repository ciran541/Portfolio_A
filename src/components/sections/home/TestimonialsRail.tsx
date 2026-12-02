"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { TESTIMONIALS } from "@/data/testimonials";
import { KIND_WORDS } from "@/data/home";
import { tiltAt } from "@/constants/animation";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Tape } from "@/components/ui/Tape";
import { Reveal } from "@/components/motion/Reveal";
import { useCursorHover } from "@/components/providers/CursorProvider";
import { cn } from "@/lib/utils";

/** Notes alternate between cream paper and a butter sticky note. */
const PAPERS = ["bg-cream", "bg-butter", "bg-cream"];

/**
 * Kind words as handwritten-feeling notes taped along a draggable rail.
 * Constraints are measured with a ResizeObserver so the rail stays
 * correct across breakpoints without re-render-per-frame.
 */
export function TestimonialsRail() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [maxDrag, setMaxDrag] = useState(0);
  const dragCursor = useCursorHover("drag");

  useEffect(() => {
    const wrap = wrapRef.current;
    const track = trackRef.current;
    if (!wrap || !track) return;
    const ro = new ResizeObserver(() => {
      setMaxDrag(Math.max(0, track.scrollWidth - wrap.offsetWidth));
    });
    ro.observe(wrap);
    ro.observe(track);
    return () => ro.disconnect();
  }, []);

  return (
    <Section id="testimonials" containerClassName="!max-w-none !px-0">
      <div className="container-edit mb-16 flex flex-wrap items-end justify-between gap-6">
        <SectionHeading eyebrow={KIND_WORDS.note} title={KIND_WORDS.title} />
        <Reveal delay={0.2}>
          <p className="text-script-md rotate-2 text-blush">{KIND_WORDS.hint}</p>
        </Reveal>
      </div>

      <div ref={wrapRef} className="overflow-hidden py-10" {...dragCursor}>
        <motion.div
          ref={trackRef}
          drag="x"
          dragConstraints={{ left: -maxDrag, right: 0 }}
          dragElastic={0.08}
          className="flex w-max cursor-grab gap-10 px-(--spacing-gutter) active:cursor-grabbing"
        >
          {TESTIMONIALS.map((t, i) => (
            <figure
              key={t.name}
              style={{ rotate: `${tiltAt(i + 1)}deg` }}
              className={cn(
                "relative flex w-[80vw] max-w-md shrink-0 flex-col rounded-paper p-8 text-bark shadow-(--shadow-paper) md:p-10",
                PAPERS[i % PAPERS.length],
              )}
            >
              <Tape className="-top-3 left-1/2 -translate-x-1/2 rotate-2" />
              <span aria-hidden className="font-display text-6xl leading-none text-rose">“</span>
              <blockquote className="-mt-4 flex-1 font-display text-xl leading-snug">
                {t.quote}
              </blockquote>
              <figcaption className="mt-8 border-t border-dashed border-bark/25 pt-4">
                <p className="text-script-md text-wine">{t.name}</p>
                <p className="mt-0.5 text-xs text-bark/60">
                  {t.role}, {t.company}
                </p>
              </figcaption>
            </figure>
          ))}
        </motion.div>
      </div>
    </Section>
  );
}
