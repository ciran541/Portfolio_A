/* ------------------------------------------------------------------ */
/*  Core content types. All site content is data-driven: components   */
/*  render these shapes, never hardcoded copy.                        */
/* ------------------------------------------------------------------ */

export type ProjectCategory =
  | "UI Design"
  | "UX Case Study"
  | "Web Design"
  | "Dashboard Design"
  | "Branding"
  | "Logo Design"
  | "Marketing Creatives"
  | "Social Media Design"
  | "Product Design";

export interface ProjectImage {
  src: string;
  alt: string;
  /** Optional caption shown under gallery images */
  caption?: string;
}

/**
 * A single named phase of the case study narrative
 * (Challenge, Research, Wireframes, UI Design, Prototype, …).
 * The case-study layout renders whichever sections a project provides,
 * in order — so every project type (branding, logo, dashboard)
 * reuses the same layout without custom code.
 */
export interface CaseStudySection {
  id: string;
  label: string;
  heading: string;
  body: string[];
  images?: ProjectImage[];
}

export interface ProjectResult {
  value: string;
  label: string;
}

export interface Project {
  slug: string;
  title: string;
  tagline: string;
  category: ProjectCategory;
  tags: string[];
  year: string;
  timeline: string;
  role: string;
  tools: string[];
  client?: string;

  /** Card + listing imagery */
  thumbnail: ProjectImage;
  /** Full-width case study hero */
  hero: ProjectImage;
  /** Accent color pulled from the project's own art direction */
  accent: string;

  overview: string;
  sections: CaseStudySection[];
  results?: ProjectResult[];
  gallery?: ProjectImage[];
  reflection?: string;

  featured: boolean;
  /** External link (Behance, live site, prototype) */
  externalUrl?: string;
}

export interface SkillGroup {
  title: string;
  description: string;
  skills: string[];
}

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  company: string;
  avatar?: string;
}

export interface ProcessStep {
  index: string;
  title: string;
  description: string;
}

export interface SocialLink {
  label: string;
  href: string;
  handle: string;
}

export interface NavLink {
  label: string;
  href: string;
}

/** States the custom cursor can take over interactive surfaces */
export type CursorVariant =
  | "default"
  | "view"
  | "open"
  | "explore"
  | "drag"
  | "case-study";

export interface FaqItem {
  question: string;
  answer: string;
}
