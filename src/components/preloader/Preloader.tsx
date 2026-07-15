"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { EASE } from "@/constants/animation";
import { SITE } from "@/constants/site";

/**
 * Loading experience: a minimal counter climbs to 100 while the brand
 * phrase reveals, then the whole panel exits with an upward wipe.
 * Shown once per session (sessionStorage) and skipped entirely for
 * reduced-motion users. All state updates happen inside rAF callbacks,
 * so the mount effect itself stays synchronous-setState-free.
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
        }, 350);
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
          className="fixed inset-0 z-[10000] flex flex-col items-center justify-center bg-navy text-white"
          exit={{
            y: "-100%",
            transition: { duration: 0.9, ease: EASE.inOutQuart },
          }}
          aria-hidden
        >
          <div className="mask-line">
            <motion.p
              initial={{ y: "110%" }}
              animate={{ y: "0%" }}
              transition={{ duration: 1, ease: EASE.outExpo, delay: 0.15 }}
              className="text-display-sm text-lavender"
            >
              {SITE.tagline}
            </motion.p>
          </div>
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-eyebrow absolute bottom-10 right-10 tabular-nums text-white/60"
          >
            {String(count).padStart(3, "0")}%
          </motion.span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
