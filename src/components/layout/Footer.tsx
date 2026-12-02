"use client";

import Link from "next/link";
import { Fragment } from "react";
import { NAV_LINKS, SITE, SOCIAL_LINKS } from "@/constants/site";
import { CONTACT } from "@/data/home";
import { tiltAt } from "@/constants/animation";
import { TextReveal } from "@/components/motion/TextReveal";
import { Reveal } from "@/components/motion/Reveal";
import { Magnetic } from "@/components/motion/Magnetic";
import { Doodle } from "@/components/doodles/Doodle";
import { Button } from "@/components/ui/Button";
import { Sticker } from "@/components/ui/Sticker";
import { useCursorHover } from "@/components/providers/CursorProvider";

/**
 * The closing letter: a big warm invitation over a berry glow, the
 * idea → people flow in handwriting, the email underlined by hand,
 * socials as stickers. Doubles as the site's contact anchor (#contact).
 */
export function Footer() {
  const openCursor = useCursorHover("open");
  const year = new Date().getFullYear();

  return (
    <footer id="contact" className="relative overflow-hidden bg-glow">
      <div className="container-edit section-pad relative">
        <Reveal>
          <p className="text-script-md -rotate-2 text-rose">{CONTACT.note}</p>
        </Reveal>

        <h2 className="text-display-lg mt-6 max-w-5xl text-cream">
          <TextReveal>{CONTACT.title}</TextReveal>
        </h2>

        <Reveal delay={0.15} className="mt-10 flex flex-wrap items-center gap-x-3 gap-y-2 text-blush">
          {CONTACT.flow.map((step, i) => (
            <Fragment key={step}>
              <span className="text-script-md">{step}</span>
              {i < CONTACT.flow.length - 1 && (
                <Doodle shape="arrow" delay={0.3 + i * 0.2} strokeWidth={2} className="h-5 w-10 text-rose" />
              )}
            </Fragment>
          ))}
        </Reveal>

        <Reveal delay={0.25} className="mt-14 flex flex-wrap items-center gap-x-10 gap-y-8">
          <Magnetic strength={0.2}>
            <a
              href={`mailto:${SITE.email}`}
              {...openCursor}
              className="group relative inline-block font-display text-2xl text-cream transition-colors duration-500 hover:text-rose md:text-4xl"
            >
              {SITE.email}
              <Doodle shape="underline" strokeWidth={3} className="absolute -bottom-4 left-0 h-4 w-full text-rose" />
            </a>
          </Magnetic>
          <Button href={`mailto:${SITE.email}`} arrow size="lg">
            {CONTACT.cta}
          </Button>
        </Reveal>

        <Reveal delay={0.35} className="mt-16">
          <p className="text-script-md mb-4 text-muted">{CONTACT.socialsNote}</p>
          <div className="flex flex-wrap gap-4">
            {SOCIAL_LINKS.map((social, i) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                {...openCursor}
                aria-label={`${social.label} — ${social.handle}`}
              >
                <Sticker tone={i % 2 === 0 ? "cream" : "rose"} tilt={tiltAt(i) * 2} size="lg">
                  {social.label} ↗
                </Sticker>
              </a>
            ))}
          </div>
        </Reveal>

        <div className="mt-28 flex flex-col gap-10 border-t border-dashed border-blush/20 pt-10 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-script-lg text-cream">
              {SITE.shortName}
              <span className="text-rose">.</span>
            </p>
            <p className="mt-2 max-w-xs text-sm leading-relaxed text-muted">{CONTACT.colophon}</p>
          </div>

          <nav aria-label="Footer" className="flex flex-wrap gap-x-8 gap-y-3">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                {...openCursor}
                className="text-sm text-blush transition-colors duration-300 hover:text-rose"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <p className="text-xs text-muted">
            © {year} {SITE.name}
          </p>
        </div>
      </div>
    </footer>
  );
}
