<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Designer Portfolio — Project Rules

Premium UI/UX designer portfolio. Next.js 16 (App Router) + TypeScript + Tailwind v4 (CSS-first config) + GSAP + Lenis + Framer Motion.

## Architecture

- `src/app/` — routes only. Pages compose components; no business logic in pages.
- `src/components/` — `ui/` (Button, Badge, SectionHeading, Sticker, Tape, Polaroid, TornEdge), `doodles/` (Doodle — hand-drawn SVG marks), `layout/` (Header, Footer, Section), `motion/` (TextReveal, Reveal, ClipImage, Magnetic, Marquee, CountUp), `cards/`, `cursor/`, `preloader/`, `providers/`.
- `src/data/` — ALL content lives here (projects, skills, testimonials, process, faq, and `home.ts` for page copy). Never hardcode copy or project data in components. In copy, `*word*` marks emphasis (rose wonky italic) — parsed by `src/lib/emphasis.ts`.
- `src/animations/` — `gsap.ts` (import gsap/ScrollTrigger from here, never from "gsap" directly) and `variants.ts` (shared Framer Motion variants).
- `src/constants/` — `site.ts` (identity, nav, socials), `animation.ts` (easing/duration/stagger — all motion timing comes from here).
- `src/types/index.ts` — content types. `src/hooks/` — useMediaQuery, useMagnetic, useParallax, usePointerDrift.

## Conventions

- Design tokens are defined once in `src/app/globals.css` under `@theme`. Warm after-dark palette — grounds: espresso/cocoa/oxblood/wine/berry; ink: cream (headings, paper), blush (body), dusk/`muted`, rose (accent), bark (text on paper), butter (sticky notes, sparingly). Fonts: `font-display` = Fraunces (SOFT/WONK axes), `font-sans` = Bricolage Grotesque, `font-script` = Caveat. Use token utilities (`text-cream`, `bg-ember`, `bg-notebook`, `text-display-lg`, `text-script-md`, `emph`, `container-edit`, `section-pad`) — never raw hex or arbitrary font sizes. Custom type utilities must be registered in `cn()`'s tailwind-merge config (`src/lib/utils.ts`) or they get stripped as "colors".
- Visual language: the page should feel hand-made. Paper things (cards, polaroids, notes) are cream with `shadow-(--shadow-paper)`, sit at a slight tilt from `tiltAt(i)` (deterministic — no Math.random) and straighten on hover. Section labels are handwritten notes; doodles are `<Doodle>` paths, never icon-font glyphs. Film grain is global (`body::after`).
- To add a project: append to `src/data/projects.ts`, drop images in `public/images/projects/<slug>/`. Nothing else changes.
- Every animation must respect `prefers-reduced-motion` (use the hooks or CSS fallback already in place) and clean up GSAP via `useGSAP` or effect teardown.
- Motion vocabulary: masked text rises, images rise out of overflow-hidden frames, paper is set down (`placeIn`) and straightens on hover, doodles draw in (`drawIn` — SVG pathLength), stickers sway gently, the hero leans toward the pointer (`usePointerDrift`), magnetic hover, parallax drift. Springs are heavily damped. No bounce, no spin. **Never animate `clip-path` with framer-motion** — clip-path animations silently never run in framer-motion 12.42 (element stays at initial state, no error); use transform-based masks instead (see `riseReveal`).
- Placeholder assets are branded SVGs in `public/images/`; regenerate or replace in place — paths are referenced only from `src/data/`.
- Verify with `npm run lint` and `npm run build` before finishing. Port 3000 is often taken on this machine; use `npx next start -p 3100`.

## Status

Phase 1 (foundation), Phase 2 (cinematic homepage) and Phase 3 ("human-made" redesign — warm dark palette, inspired by the mood of binshiya.in) complete. Homepage sections live in `src/components/sections/home/` (Hero, MarqueeBands, Intro, FeaturedWork, Philosophy, ProcessSection, Toolbox, TestimonialsRail, Faq); the footer carries the contact CTA (#contact). Intro stats are derived from project data — never invent numbers. Identity: Aishwarya K, "Design is Divine" (script accent = Caveat via `font-script`). Remaining TODOs are content: real Behance projects per `docs/ADDING-PROJECTS.md`, production URL / confirmed email / exact social URLs in `src/constants/site.ts`, real portrait (`public/images/avatar.svg` placeholder), real about-page bio (`ABOUT.bio` in `src/data/home.ts`), real testimonials, and confirming the FAQ answers in `src/data/faq.ts`.
