# Aishwarya K — Designer Portfolio

A premium UI/UX designer portfolio built like a creative studio site. **Design is Divine — turning visions into reality.**

Phase 1 delivered the production foundation (design system, animation framework, data-driven project architecture); Phase 2 added the cinematic homepage: full-viewport hero with the handwritten "Divine" gesture and parallax orbs, scroll-ignited philosophy manifesto, staggered featured-work grid, counter-scrolling skills marquees and a draggable testimonial rail. See `docs/ADDING-PROJECTS.md` for dropping in real Behance case studies.

## Stack

Next.js 16 (App Router) · TypeScript · Tailwind CSS v4 · GSAP + ScrollTrigger · Lenis smooth scroll · Framer Motion · Three.js (reserved for Phase 2 ambient effects) · React Icons

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build (all routes prerender statically)
npm run lint
```

## Adding a project

1. Append an object to `src/data/projects.ts` (the `Project` type in `src/types/index.ts` documents every field: overview, challenge, research, wireframes, UI design, prototype, results, gallery, reflection…).
2. Drop its images in `public/images/projects/<slug>/`.

That's it — the work index, project cards, sitemap and the case-study page at `/work/<slug>` all render from data. Sections are optional and order-preserving, so a one-image logofolio and a six-phase UX case study share the same layout.

## Design system

- **Tokens** live in `src/app/globals.css` (`@theme`): the brand palette (Deep Navy `#12163D`, Royal Purple `#8B3DFF`, Bright Magenta `#D54EFF`, Lavender, Electric Blue), fluid editorial type scale, section rhythm and easing curves.
- **Typography**: Space Grotesk (display) + Inter (body), loaded via `next/font`.
- **Motion vocabulary** (`src/animations/`): masked text reveals, clip-path image wipes, magnetic hover, parallax, staggered entrances — one shared set of variants and timings, used everywhere. Everything respects `prefers-reduced-motion`.
- **Experience layer**: session preloader, custom cursor with VIEW / OPEN / EXPLORE / DRAG / CASE STUDY states, floating nav that condenses on scroll, animated mobile menu, page transitions.
- Living reference at `/styleguide` (noindex).

## Structure

```
src/
├── app/            routes (/, /work, /work/[slug], /about, /styleguide) + sitemap, robots
├── components/     ui · layout · motion · cards · cursor · preloader · providers
├── animations/     gsap setup · shared Framer Motion variants
├── constants/      site identity · motion timing
├── data/           projects · skills · testimonials · process  ← all content
├── hooks/          useMediaQuery · useMagnetic · useParallax
├── lib/            cn() · SEO metadata builder
└── types/          content types
```

## Replacing placeholder content

All copy, projects and imagery are placeholders. Swap them by editing `src/data/*` and `src/constants/site.ts` (set the production `url`, Behance/social links) and replacing the SVGs in `public/images/` with real exports — no component changes required.
