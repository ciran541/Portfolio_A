"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { EASE } from "@/constants/animation";
import { SITE } from "@/constants/site";
import { PRELOADER } from "@/data/home";
import { Doodle } from "@/components/doodles/Doodle";

/**
 * Loading moment: the tagline is "written" in handwriting and
 * underlined by hand while a tally climbs to 100, then the panel lifts
 * away. Shown once per session (sessionStorage) and skipped entirely
 * for reduced-motion users. State updates happen inside rAF callbacks,
 * so the mount effect stays synchronous-setState-free.
 */
export function Preloader() {
  const [visible, setVisible] = useState(false);
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (sessionStorage.getItem("preloader-shown")) return;
    sessionStorage.setItem("preloader-shown", "1");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    document.documentElement.style.overflow = "hidden";

    // Ease the counter: fast start, hesitation near the end — feels loaded, not faked.
    let frame: number;
    let exitTimer: ReturnType<typeof setTimeout>;
    let start: number | null = null;
    const total = 2000;

    const tick = (now: number) => {
      if (start === null) {
        start = now;
        setVisible(true);
      }
      const t = Math.min((now - start) / total, 1);
      setCount(Math.round((1 - Math.pow(1 - t, 3)) * 100));
      if (t < 1) {
        frame = requestAnimationFrame(tick);
      } else {
        exitTimer = setTimeout(() => {
          setVisible(false);
          document.documentElement.style.overflow = "";
        }, 400);
      }
    };
    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(exitTimer);
      document.documentElement.style.overflow = "";
    };
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="preloader"
          className="fixed inset-0 z-[10000] flex flex-col items-center justify-center bg-cocoa"
          exit={{
            y: "-100%",
            transition: { duration: 0.9, ease: EASE.inOutQuart },
          }}
          aria-hidden
        >
          <div className="relative">
            <div className="mask-line pb-2">
              <motion.p
                initial={{ y: "110%", rotate: 4 }}
                animate={{ y: "0%", rotate: -2 }}
                transition={{ duration: 1, ease: EASE.outExpo, delay: 0.15 }}
                className="text-script-lg px-4 text-cream"
              >
                {SITE.tagline.toLowerCase()}
              </motion.p>
            </div>
            <Doodle
              shape="underline"
              trigger="mount"
              delay={0.7}
              strokeWidth={4}
              className="absolute -bottom-3 left-2 h-5 w-[calc(100%-1rem)] text-rose"
            />
          </div>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="mt-10 text-sm text-muted"
          >
            {PRELOADER.message}
          </motion.p>
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-script-md absolute bottom-8 right-10 tabular-nums text-blush"
          >
            {count}%
          </motion.span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
