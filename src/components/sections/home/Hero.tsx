"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/animations/gsap";
import { EASE } from "@/constants/animation";
import { SITE } from "@/constants/site";
import { HERO_CATEGORIES } from "@/data/philosophy";
import { Button } from "@/components/ui/Button";
import { Marquee } from "@/components/motion/Marquee";
import { useCursorHover } from "@/components/providers/CursorProvider";
import { usePrefersReducedMotion } from "@/hooks/useMediaQuery";

/** One masked line of the hero headline. */
function HeroLine({
  children,
  delay,
  className,
}: {
  children: React.ReactNode;
  delay: number;
  className?: string;
}) {
  return (
    <span className="mask-line">
      <motion.span
        className={className ?? "block"}
        initial={{ y: "110%" }}
        animate={{ y: "0%" }}
        transition={{ duration: 1.1, ease: EASE.outExpo, delay }}
      >
        {children}
      </motion.span>
    </span>
  );
}

/**
 * Cinematic hero: full-viewport statement with masked headline reveals,
 * the handwritten "Divine" brand gesture, drifting gradient orbs behind
 * a category marquee. On scroll the whole composition parallaxes up and
 * fades — handing the stage to the work.
 */
export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();
  const exploreCursor = useCursorHover("explore");

  useGSAP(
    () => {
      if (reducedMotion || !sectionRef.current) return;

      // Content drifts up slower than the scroll and fades — depth without gimmick
      gsap.to(contentRef.current, {
        yPercent: -14,
        opacity: 0.25,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      // Orbs drift at their own speeds for layered movement
      gsap.utils.toArray<HTMLElement>(".hero-orb").forEach((orb, i) => {
        gsap.to(orb, {
          yPercent: i % 2 === 0 ? 30 : -20,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      });
    },
    { dependencies: [reducedMotion], scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-svh flex-col justify-end overflow-hidden pb-6"
    >
      {/* Ambient background */}
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="hero-orb absolute -left-32 top-[15%] h-[34rem] w-[34rem] rounded-full bg-lavender/50 blur-[120px]" />
        <div className="hero-orb absolute -right-40 top-[40%] h-[38rem] w-[38rem] rounded-full bg-royal/15 blur-[140px]" />
        <div className="hero-orb absolute bottom-[10%] left-[35%] h-[24rem] w-[24rem] rounded-full bg-magenta/10 blur-[110px]" />
      </div>

      <div ref={contentRef} className="container-edit flex flex-1 flex-col justify-center pt-32">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: EASE.outExpo, delay: 0.1 }}
          className="mb-8 inline-flex w-fit items-center gap-2.5 rounded-pill border border-line bg-white/70 px-4 py-2 backdrop-blur-sm"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-royal opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-royal" />
          </span>
          <span className="text-xs font-medium text-navy">{SITE.availability}</span>
        </motion.div>

        <h1 className="text-display-xl text-navy">
          <HeroLine delay={0.2}>Design is</HeroLine>
          <HeroLine
            delay={0.35}
            className="block bg-gradient-to-r from-royal to-magenta bg-clip-text pr-4 font-script text-[1.2em] leading-[0.9] text-transparent"
          >
            Divine
          </HeroLine>
        </h1>

        <div className="mt-10 flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <HeroLine delay={0.55} className="block text-display-sm text-navy">
              {SITE.subTagline}
            </HeroLine>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: EASE.outExpo, delay: 0.75 }}
              className="mt-5 leading-relaxed text-muted"
            >
              {SITE.name} designs products, brands and digital experiences
              where every decision solves a problem — and still manages to
              feel like magic.
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE.outExpo, delay: 0.9 }}
            className="flex flex-wrap gap-4"
            {...exploreCursor}
          >
            <Button href="/work" arrow size="lg">
              Explore the work
            </Button>
            <Button href="/about" variant="outline" size="lg">
              About me
            </Button>
          </motion.div>
        </div>
      </div>

      {/* Category marquee — the practice, at a glance */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.2 }}
        className="mt-20 border-t border-line py-5"
      >
        <Marquee speed={45}>
          {HERO_CATEGORIES.map((category) => (
            <span key={category} className="flex items-center">
              <span className="text-eyebrow px-6 text-muted">{category}</span>
              <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-magenta/60" />
            </span>
          ))}
        </Marquee>
      </motion.div>
    </section>
  );
}
