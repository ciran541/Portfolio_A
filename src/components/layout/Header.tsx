"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { NAV_LINKS, SITE } from "@/constants/site";
import { EASE, STAGGER } from "@/constants/animation";
import { Magnetic } from "@/components/motion/Magnetic";
import { useCursorHover } from "@/components/providers/CursorProvider";
import { cn } from "@/lib/utils";

/**
 * Floating navigation: a handwritten signature for the logo, links
 * that condense into a dark frosted pill once scrolling begins. The
 * mobile menu is a full-screen warm overlay with staggered reveals.
 */
export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const linkCursor = useCursorHover("open");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll while the menu is open
  useEffect(() => {
    document.documentElement.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-[100] transition-all duration-500 ease-out-expo",
          scrolled ? "py-3" : "py-6",
        )}
      >
        <div className="container-edit flex items-center justify-between">
          <Magnetic strength={0.2}>
            <Link
              href="/"
              {...linkCursor}
              className={cn(
                "relative z-[110] inline-block -rotate-3 rounded-pill font-script text-3xl font-bold leading-none text-cream transition-all duration-500 ease-out-expo hover:rotate-0",
                // Once content scrolls beneath, the signature gets its own frosted backing
                scrolled && !menuOpen
                  ? "border border-line bg-espresso/75 px-4 py-1.5 shadow-(--shadow-sticker) backdrop-blur-md"
                  : "border border-transparent px-0 py-1.5",
              )}
              onClick={() => setMenuOpen(false)}
            >
              {SITE.shortName}
              <span className="text-rose">.</span>
            </Link>
          </Magnetic>

          {/* Desktop nav — frosted pill appears on scroll */}
          <nav
            aria-label="Primary"
            className={cn(
              "hidden items-center gap-1 rounded-pill px-2 py-1.5 transition-all duration-500 ease-out-expo md:flex",
              scrolled
                ? "border border-line bg-espresso/75 shadow-(--shadow-sticker) backdrop-blur-md"
                : "border border-transparent bg-transparent",
            )}
          >
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                {...linkCursor}
                className="rounded-pill px-4 py-2 text-sm font-medium text-blush transition-colors duration-300 hover:bg-white/5 hover:text-rose"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/#contact"
              {...linkCursor}
              className="ml-1 rounded-pill bg-cream px-4 py-2 text-sm font-semibold text-bark transition-colors duration-300 hover:bg-rose hover:text-cream"
            >
              Let&apos;s talk
            </Link>
          </nav>

          {/* Mobile toggle */}
          <button
            type="button"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((v) => !v)}
            className={cn(
              "relative z-[110] flex h-11 w-11 items-center justify-center rounded-full border transition-all duration-500 ease-out-expo md:hidden",
              scrolled && !menuOpen
                ? "border-line bg-espresso/75 shadow-(--shadow-sticker) backdrop-blur-md"
                : "border-transparent",
            )}
          >
            <span className="relative block h-3 w-6">
              <span
                className={cn(
                  "absolute left-0 top-0 h-[2px] w-full rounded bg-current transition-all duration-400 ease-out-expo",
                  menuOpen ? "top-1/2 -translate-y-1/2 rotate-45 text-cream" : "text-cream",
                )}
              />
              <span
                className={cn(
                  "absolute bottom-0 left-0 h-[2px] w-full rounded bg-current transition-all duration-400 ease-out-expo",
                  menuOpen ? "bottom-1/2 translate-y-1/2 -rotate-45 text-cream" : "text-cream",
                )}
              />
            </span>
          </button>
        </div>
      </header>

      {/* Mobile menu overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="mobile-menu"
            initial={{ y: "-100%" }}
            animate={{ y: "0%" }}
            exit={{ y: "-100%" }}
            transition={{ duration: 0.7, ease: EASE.inOutQuart }}
            className="fixed inset-0 z-[105] flex flex-col justify-end bg-ember-rev px-6 pb-14 md:hidden"
          >
            <nav aria-label="Mobile" className="flex flex-col gap-2">
              {NAV_LINKS.map((link, i) => (
                <span key={link.href} className="mask-line">
                  <motion.span
                    className="block"
                    initial={{ y: "110%" }}
                    animate={{ y: "0%" }}
                    exit={{ y: "110%", transition: { duration: 0.3 } }}
                    transition={{
                      duration: 0.8,
                      ease: EASE.outExpo,
                      delay: 0.25 + i * STAGGER.base,
                    }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setMenuOpen(false)}
                      className="text-display-md block text-cream transition-colors hover:text-rose"
                    >
                      {link.label}
                    </Link>
                  </motion.span>
                </span>
              ))}
            </nav>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ delay: 0.6, duration: 0.5 }}
              className="text-script-md mt-10 -rotate-2 text-rose"
            >
              {SITE.tagline.toLowerCase()}.
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
