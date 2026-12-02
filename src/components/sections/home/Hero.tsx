"use client";

import Link from "next/link";
import { useRef, type ReactNode } from "react";
import { motion, useTransform, type MotionValue } from "framer-motion";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/animations/gsap";
import { EASE, tiltAt } from "@/constants/animation";
import { SITE } from "@/constants/site";
import { HERO } from "@/data/home";
import { Button } from "@/components/ui/Button";
import { Sticker, type StickerTone } from "@/components/ui/Sticker";
import { Polaroid } from "@/components/ui/Polaroid";
import { Doodle } from "@/components/doodles/Doodle";
import { useCursorHover } from "@/components/providers/CursorProvider";
import { usePrefersReducedMotion } from "@/hooks/useMediaQuery";
import { usePointerDrift } from "@/hooks/usePointerDrift";

/** One masked line of the hero headline. */
function HeroLine({
  children,
  delay,
  className,
}: {
  children: ReactNode;
  delay: number;
  className?: string;
}) {
  return (
    <span className="mask-line -mb-[0.16em] pb-[0.16em]">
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

/** Leans toward the pointer by `depth` px — nearer things move more. */
function Drift({
  x,
  y,
  depth,
  className,
  children,
}: {
  x: MotionValue<number>;
  y: MotionValue<number>;
  depth: number;
  className?: string;
  children: ReactNode;
}) {
  const tx = useTransform(x, (v) => v * depth);
  const ty = useTransform(y, (v) => v * depth);
  return (
    <motion.div style={{ x: tx, y: ty }} className={className}>
      {children}
    </motion.div>
  );
}

/** Where each sticker sits around the polaroid (desktop). */
/* Kept to the polaroid's edges so they never cover the face or caption. */
const STICKER_SPOTS: { className: string; tone: StickerTone; depth: number }[] = [
  { className: "-left-8 top-[14%]", tone: "rose", depth: 22 },
  { className: "-right-8 top-[46%]", tone: "butter", depth: 28 },
  { className: "-right-4 -bottom-5", tone: "wine", depth: 18 },
];

/**
 * The hero: a hello in handwriting, the name in big soft serif, the
 * "design is divine" gesture underlined by hand, and a taped polaroid
 * surrounded by stickers that lean toward the cursor. On scroll the
 * composition drifts up and dims.
 */
export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();
  const exploreCursor = useCursorHover("explore");
  const { x, y } = usePointerDrift();

  useGSAP(
    () => {
      if (reducedMotion || !sectionRef.current) return;
      gsap.to(contentRef.current, {
        yPercent: -10,
        opacity: 0.35,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    },
    { dependencies: [reducedMotion], scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-ember pb-24 pt-32 md:min-h-svh md:pb-32 md:pt-40"
    >
      {/* A warm glow behind the portrait */}
      <div
        aria-hidden
        className="absolute -right-40 top-1/4 -z-0 h-[40rem] w-[40rem] rounded-full bg-berry/30 blur-[140px]"
      />

      <div
        ref={contentRef}
        className="container-edit relative grid items-center gap-16 md:grid-cols-12 md:gap-10"
      >
        {/* Words */}
        <div className="md:col-span-7">
          <motion.p
            initial={{ opacity: 0, y: 12, rotate: -4 }}
            animate={{ opacity: 1, y: 0, rotate: -3 }}
            transition={{ duration: 0.9, ease: EASE.outExpo, delay: 0.1 }}
            className="text-script-md mb-2 origin-left text-rose"
          >
            {HERO.greeting}
          </motion.p>

          <h1 className="text-cream">
            <HeroLine delay={0.2} className="text-display-xl block">
              {SITE.shortName}
              <span className="text-rose">.</span>
            </HeroLine>
            <span className="sr-only">
              {" "}— {HERO.roleLine} {SITE.tagline.toLowerCase()}
            </span>
          </h1>

          <div aria-hidden className="mt-6 md:mt-8">
            <HeroLine delay={0.4} className="block text-display-sm text-blush">
              {HERO.roleLine}
            </HeroLine>
            <div className="relative mt-1 inline-block">
              <HeroLine delay={0.55} className="text-script-lg block pr-3 text-rose">
                {SITE.tagline.toLowerCase()}.
              </HeroLine>
              <Doodle
                shape="underline"
                trigger="mount"
                delay={1.1}
                strokeWidth={4}
                className="absolute -bottom-3 left-0 h-5 w-full text-cream/80"
              />
            </div>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE.outExpo, delay: 0.8 }}
            className="mt-10 max-w-lg text-lg leading-relaxed text-muted"
          >
            {HERO.intro}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE.outExpo, delay: 0.95 }}
            className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-5"
          >
            <span {...exploreCursor}>
              <Button href="/work" arrow size="lg">
                {HERO.primaryCta}
              </Button>
            </span>
            <Link
              href="/#contact"
              className="text-script-md group inline-flex items-center gap-2 text-blush transition-colors hover:text-rose"
            >
              {HERO.secondaryCta}
              <span aria-hidden className="transition-transform duration-500 ease-out-expo group-hover:translate-x-1.5">
                →
              </span>
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 0.8 }}
            className="mt-12 inline-flex items-center gap-2.5 text-sm text-muted"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-rose opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-rose" />
            </span>
            {SITE.availability}
          </motion.div>
        </div>

        {/* Portrait + stickers */}
        <motion.div
          initial={{ opacity: 0, y: 60, rotate: 8 }}
          animate={{ opacity: 1, y: 0, rotate: 0 }}
          transition={{ duration: 1.4, ease: EASE.outExpo, delay: 0.45 }}
          className="relative mx-auto w-[78%] max-w-sm md:col-span-5 md:w-full"
        >
          <Drift x={x} y={y} depth={-12}>
            <Polaroid
              image={{ src: "/images/avatar.svg", alt: `Illustrated avatar of ${SITE.name}` }}
              caption={HERO.portraitCaption}
              tilt={4}
              priority
            />
          </Drift>

          {/* Handwritten pointer to the photo */}
          <div aria-hidden className="absolute -left-48 -top-14 hidden items-end gap-1 lg:flex">
            <span className="text-script-md -rotate-6 text-blush">{HERO.portraitNote}</span>
            <Doodle shape="arrow" delay={1.6} trigger="mount" className="h-14 w-24 translate-y-6 text-blush/80" />
          </div>

          {HERO.stickers.map((label, i) => {
            const spot = STICKER_SPOTS[i % STICKER_SPOTS.length];
            return (
              <Drift
                key={label}
                x={x}
                y={y}
                depth={spot.depth}
                className={`absolute z-20 ${spot.className}`}
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0.6 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.7, ease: EASE.outExpo, delay: 1.3 + i * 0.12 }}
                >
                  <Sticker tone={spot.tone} tilt={tiltAt(i) * 4} sway swayDelay={i * 1.7}>
                    {label}
                  </Sticker>
                </motion.div>
              </Drift>
            );
          })}

          <Drift x={x} y={y} depth={40} className="absolute -top-8 right-6 text-butter">
            <Doodle shape="sparkle" filled trigger="mount" delay={1.8} className="h-9 w-9 animate-sway" />
          </Drift>
        </motion.div>
      </div>

      <motion.div
        aria-hidden
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center text-muted md:flex"
      >
        <span className="font-script text-xl">{HERO.scrollHint}</span>
        <Doodle shape="arrowDown" trigger="mount" delay={2.2} className="mt-1 h-10 w-6" />
      </motion.div>
    </section>
  );
}
