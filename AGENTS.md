<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Designer Portfolio — Project Rules

Premium UI/UX designer portfolio. Next.js 16 (App Router) + TypeScript + Tailwind v4 (CSS-first config) + GSAP + Lenis + Framer Motion.

## Architecture

- `src/app/` — routes only. Pages compose components; no business logic in pages.
- `src/components/` — `ui/` (Button, Badge, SectionHeading), `layout/` (Header, Footer, Section), `motion/` (TextReveal, Reveal, ClipImage, Magnetic), `cards/`, `cursor/`, `preloader/`, `providers/`.
- `src/data/` — ALL content lives here (projects, skills, testimonials, process). Never hardcode copy or project data in components.
- `src/animations/` — `gsap.ts` (import gsap/ScrollTrigger from here, never from "gsap" directly) and `variants.ts` (shared Framer Motion variants).
- `src/constants/` — `site.ts` (identity, nav, socials), `animation.ts` (easing/duration/stagger — all motion timing comes from here).
- `src/types/index.ts` — content types. `src/hooks/` — useMediaQuery, useMagnetic, useParallax.

## Conventions

- Design tokens are defined once in `src/app/globals.css` under `@theme` (colors: navy/royal/magenta/lavender/mist/ink/electric; fonts: `font-display` = Space Grotesk, `font-sans` = Inter). Use token utilities (`bg-navy`, `text-royal`, `text-display-lg`, `text-eyebrow`, `container-edit`, `section-pad`) — never raw hex or arbitrary font sizes.
- To add a project: append to `src/data/projects.ts`, drop images in `public/images/projects/<slug>/`. Nothing else changes.
- Every animation must respect `prefers-reduced-motion` (use the hooks or CSS fallback already in place) and clean up GSAP via `useGSAP` or effect teardown.
- Motion vocabulary: masked text rises, images rise out of overflow-hidden frames, magnetic hover, parallax drift. No bounce, no spin. **Never animate `clip-path` with framer-motion** — clip-path animations silently never run in framer-motion 12.42 (element stays at initial state, no error); use transform-based masks instead (see `riseReveal`).
- Placeholder assets are branded SVGs in `public/images/`; regenerate or replace in place — paths are referenced only from `src/data/`.
- Verify with `npm run lint` and `npm run build` before finishing. Port 3000 is often taken on this machine; use `npx next start -p 3100`.

## Status

Phase 1 (foundation) and Phase 2 (cinematic homepage) complete. Homepage sections live in `src/components/sections/home/` (Hero, FeaturedWork, Philosophy, ProcessSection, SkillsMarquee, TestimonialsRail); the footer carries the contact CTA (#contact). Identity: Aishwarya K, "Design is Divine" (script accent = Caveat via `font-script`). Remaining TODOs are content: real Behance projects per `docs/ADDING-PROJECTS.md`, production URL / confirmed email / exact social URLs in `src/constants/site.ts`, real portrait and copy.
