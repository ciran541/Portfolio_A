import type { NavLink, SocialLink } from "@/types";

/* ------------------------------------------------------------------ */
/*  Global site configuration — edit here, reflected everywhere.      */
/* ------------------------------------------------------------------ */

export const SITE = {
  name: "Aishwarya K",
  /** First name — used for the logo and compact brand moments */
  shortName: "Aishwarya",
  brand: "Aishwarya designs",
  title: "Aishwarya K — UI/UX Designer",
  tagline: "Design is Divine",
  subTagline: "Turning visions into reality",
  description:
    "Aishwarya K is a UI/UX designer crafting digital experiences across product design, branding, dashboards and the web. Design is not decoration — design is problem solving.",
  url: "https://example.com", // TODO: replace with production domain
  email: "designsbyaishu@gmail.com", // TODO: confirm — inferred from Instagram handle
  location: "India",
  availability: "Available for select projects",
} as const;

export const NAV_LINKS: NavLink[] = [
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Process", href: "/#process" },
  { label: "Contact", href: "/#contact" },
];

export const SOCIAL_LINKS: SocialLink[] = [
  {
    label: "Behance",
    href: "https://www.behance.net/aishwarya_designs",
    handle: "Aishwarya designs",
  },
  {
    label: "Dribbble",
    href: "https://dribbble.com/aishwarya_designs",
    handle: "@aishwarya_designs",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/", // TODO: replace with exact profile URL
    handle: "Aishwarya K",
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/designsbyaishu",
    handle: "@designsbyaishu",
  },
];
