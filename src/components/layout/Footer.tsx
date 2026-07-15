"use client";

import Link from "next/link";
import { NAV_LINKS, SITE, SOCIAL_LINKS } from "@/constants/site";
import { TextReveal } from "@/components/motion/TextReveal";
import { Reveal } from "@/components/motion/Reveal";
import { Magnetic } from "@/components/motion/Magnetic";
import { useCursorHover } from "@/components/providers/CursorProvider";

/**
 * Editorial footer: an oversized call-to-action on navy, followed by
 * navigation, socials and colophon. Doubles as the site's contact
 * anchor (#contact) until a dedicated contact section ships.
 */
export function Footer() {
  const openCursor = useCursorHover("open");
  const year = new Date().getFullYear();

  return (
    <footer id="contact" className="bg-navy text-white">
      <div className="container-edit section-pad">
        <Reveal>
          <p className="text-eyebrow text-lavender/70">{SITE.availability}</p>
        </Reveal>

        <h2 className="text-display-lg mt-8 max-w-5xl">
          <TextReveal>Have an idea worth designing well?</TextReveal>
        </h2>

        <Reveal delay={0.2} className="mt-10">
          <Magnetic strength={0.25}>
            <a
              href={`mailto:${SITE.email}`}
              {...openCursor}
              className="group inline-flex items-center gap-3 border-b border-white/30 pb-2 font-display text-xl transition-colors duration-500 hover:border-magenta hover:text-magenta md:text-3xl"
            >
              {SITE.email}
            </a>
          </Magnetic>
        </Reveal>

        <div className="mt-24 grid gap-12 border-t border-white/10 pt-12 md:grid-cols-3">
          <div>
            <p className="font-display text-lg font-semibold">
              {SITE.shortName}
              <span className="text-magenta">.</span>
            </p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-white/50">
              {SITE.tagline}. Design is not decoration — design is problem
              solving.
            </p>
          </div>

          <nav aria-label="Footer" className="flex flex-col items-start gap-3">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                {...openCursor}
                className="text-sm text-white/70 transition-colors duration-300 hover:text-magenta"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex flex-col items-start gap-3">
            {SOCIAL_LINKS.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                {...openCursor}
                className="text-sm text-white/70 transition-colors duration-300 hover:text-magenta"
              >
                {social.label}
                <span className="ml-2 text-white/30">{social.handle}</span>
              </a>
            ))}
          </div>
        </div>

        <div className="mt-16 flex flex-col justify-between gap-2 text-xs text-white/40 md:flex-row">
          <p>
            © {year} {SITE.name}. All rights reserved.
          </p>
          <p>Designed &amp; built with intention.</p>
        </div>
      </div>
    </footer>
  );
}
