"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/animations/gsap";
import { MANIFESTO } from "@/data/philosophy";
import { PHILOSOPHY } from "@/data/home";
import { parseEmphasis, stripEmphasis } from "@/lib/emphasis";
import { Doodle } from "@/components/doodles/Doodle";
import { usePrefersReducedMotion } from "@/hooks/useMediaQuery";
import { cn } from "@/lib/utils";

/**
 * Creative philosophy: the manifesto sits in the dark and its words
 * warm up from 15% to full as the reader scrolls — the copy is
 * revealed by engagement. Reduced motion shows it at full opacity.
 */
export function Philosophy() {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = usePrefersReducedMotion();
  const words = parseEmphasis(MANIFESTO);

  useGSAP(
    () => {
      if (reducedMotion || !sectionRef.current) return;
      gsap.fromTo(
        sectionRef.current.querySelectorAll<HTMLElement>("[data-word]"),
        { opacity: 0.15 },
        {
          opacity: 1,
          stagger: 0.6,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
            end: "bottom 60%",
            scrub: true,
          },
        },
      );
    },
    { dependencies: [reducedMotion], scope: sectionRef },
  );

  return (
    <section ref={sectionRef} id="philosophy" className="section-pad bg-deep">
      <div className="container-edit">
        <p className="text-script-md mb-10 -rotate-2 text-rose">{PHILOSOPHY.note}</p>
        <p aria-label={stripEmphasis(MANIFESTO)} className="text-display-md max-w-5xl text-cream">
          {words.map((word, i) => (
            <span key={i} aria-hidden data-word className={cn("inline", word.em && "emph")}>
              {word.text}{" "}
            </span>
          ))}
        </p>
        <div className="relative mt-14 inline-block">
          <p className="text-script-lg -rotate-2 pr-4 text-rose">— {PHILOSOPHY.signoff}</p>
          <Doodle shape="circle" strokeWidth={2.5} className="absolute -inset-x-6 -inset-y-5 h-[calc(100%+2.5rem)] w-[calc(100%+3rem)] text-blush/60" />
        </div>
      </div>
    </section>
  );
}
