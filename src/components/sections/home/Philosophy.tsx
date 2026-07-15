"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/animations/gsap";
import { MANIFESTO } from "@/data/philosophy";
import { SITE } from "@/constants/site";
import { usePrefersReducedMotion } from "@/hooks/useMediaQuery";

/**
 * Creative philosophy: the manifesto sits on navy and its words ignite
 * from 15% to full white as the reader scrolls through the section —
 * the copy is literally revealed by engagement. Reduced motion renders
 * the text at full opacity with no scrub.
 */
export function Philosophy() {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = usePrefersReducedMotion();
  const words = MANIFESTO.split(" ");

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
            end: "bottom 55%",
            scrub: true,
          },
        },
      );
    },
    { dependencies: [reducedMotion], scope: sectionRef },
  );

  return (
    <section ref={sectionRef} id="philosophy" className="section-pad bg-navy text-white">
      <div className="container-edit">
        <p className="text-eyebrow mb-10 text-lavender/70">Philosophy</p>
        <p className="text-display-md max-w-5xl">
          {words.map((word, i) => (
            <span key={i} data-word className="inline">
              {word}{" "}
            </span>
          ))}
        </p>
        <p className="mt-12 font-script text-3xl text-magenta md:text-4xl">
          — {SITE.tagline.toLowerCase()}
        </p>
      </div>
    </section>
  );
}
