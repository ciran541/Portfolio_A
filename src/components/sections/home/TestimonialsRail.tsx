"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { TESTIMONIALS } from "@/data/testimonials";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { useCursorHover } from "@/components/providers/CursorProvider";

/**
 * Testimonials as a draggable rail — the cursor becomes DRAG over it.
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
    <Section id="testimonials" tone="mist" containerClassName="!max-w-none !px-0">
      <div className="container-edit mb-14 flex flex-wrap items-end justify-between gap-6">
        <SectionHeading eyebrow="Kind Words" title="What collaborators say" />
        <Reveal delay={0.2}>
          <p className="text-eyebrow text-muted">Drag to explore →</p>
        </Reveal>
      </div>

      <div ref={wrapRef} className="overflow-hidden" {...dragCursor}>
        <motion.div
          ref={trackRef}
          drag="x"
          dragConstraints={{ left: -maxDrag, right: 0 }}
          dragElastic={0.08}
          className="flex w-max cursor-grab gap-6 px-(--spacing-gutter) active:cursor-grabbing"
        >
          {TESTIMONIALS.map((t) => (
            <figure
              key={t.name}
              className="flex w-[85vw] max-w-md shrink-0 flex-col rounded-card bg-white p-8 md:p-10"
            >
              <blockquote className="flex-1 leading-relaxed text-navy">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-8">
                <p className="font-display text-sm font-semibold text-navy">
                  {t.name}
                </p>
                <p className="mt-0.5 text-xs text-muted">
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
