import type { Project } from "@/types";

/* ------------------------------------------------------------------ */
/*  Project data — the single place where work is added or edited.    */
/*                                                                     */
/*  Images are currently hotlinked from the Behance CDN (allow-listed */
/*  in next.config.ts). See docs/ADDING-PROJECTS.md — for long-term   */
/*  reliability, migrate key projects to self-hosted images in        */
/*  /public/images/projects/<slug>/.                                  */
/*                                                                     */
/*  Copy note: Behance pages carry little text, so overviews below    */
/*  are short and descriptive. Expand them with real process notes,   */
/*  research and results whenever you have them.                      */
/* ------------------------------------------------------------------ */

const cdn = (path: string) =>
  `https://mir-s3-cdn-cf.behance.net/project_modules/${path}`;

export const PROJECTS: Project[] = [
  {
    slug: "indeva-athleisure-logo",
    title: "InDeva Athleisure",
    tagline: "A real-client logo built on clarity, balance and brand purpose",
    category: "Logo Design",
    tags: ["Logo", "Brand Identity", "Real Client"],
    year: "2026",
    timeline: "February 2026",
    role: "Logo Designer",
    tools: ["Figma", "Adobe Photoshop"],
    client: "InDeva Athleisure",
    thumbnail: {
      src: cdn("1400_webp/dd1c87243357189.69805bcf93296.png"),
      alt: "InDeva Athleisure logo presentation",
    },
    hero: {
      src: cdn("1400_webp/dd1c87243357189.69805bcf93296.png"),
      alt: "InDeva Athleisure logo design",
    },
    accent: "#8B3DFF",
    overview:
      "A commissioned logo design now in real-world use by the athleisure brand InDeva. The mark was crafted for clarity and balance — a symbol that works as hard on a garment tag as it does on a storefront.",
    sections: [
      {
        id: "showcase",
        label: "01 — The Mark",
        heading: "Crafted with clarity, balance and brand purpose",
        body: [
          "Athleisure lives between performance and style, and the identity had to hold both: confident geometry with enough warmth to feel wearable. The final mark survives one-colour reproduction, small-scale embroidery and large-format signage alike.",
        ],
        images: [
          {
            src: cdn("1400_webp/dd1c87243357189.69805bcf93296.png"),
            alt: "InDeva Athleisure full logo presentation board",
          },
        ],
      },
    ],
    featured: true,
    externalUrl:
      "https://www.behance.net/gallery/243357189/InDeva-Athleisure-Logo-Design(Real-Time-Project)",
  },
  {
    slug: "jewelry-collections-website",
    title: "Jewelry Collections",
    tagline: "An elegant e-commerce concept for fine jewelry",
    category: "Web Design",
    tags: ["Website", "E-commerce", "Luxury"],
    year: "2025",
    timeline: "May 2025",
    role: "Web Designer",
    tools: ["Figma"],
    thumbnail: {
      src: cdn("1400_webp/27d0a0225170533.6818cbdd5c5c8.png"),
      alt: "Jewelry Collections website design",
    },
    hero: {
      src: cdn("1400_webp/27d0a0225170533.6818cbdd5c5c8.png"),
      alt: "Jewelry Collections website hero",
    },
    accent: "#D54EFF",
    overview:
      "A website concept for fine jewelry collections, where the product is the hero: restrained layout, generous white space and typography that stays quiet so the pieces can shine.",
    sections: [
      {
        id: "showcase",
        label: "01 — The Design",
        heading: "Luxury is restraint",
        body: [
          "Every layout decision defers to the photography. The grid gives each collection room to breathe, while an editorial type treatment carries the brand's sense of occasion from landing page to product detail.",
        ],
        images: [
          {
            src: cdn("1400_webp/27d0a0225170533.6818cbdd5c5c8.png"),
            alt: "Jewelry Collections website full design board",
          },
        ],
      },
    ],
    featured: true,
    externalUrl:
      "https://www.behance.net/gallery/225170533/Jewelry-Collections-website",
  },
  {
    slug: "analytics-dashboard",
    title: "Analytics Screen",
    tagline: "A dashboard concept that puts hierarchy before charts",
    category: "Dashboard Design",
    tags: ["Dashboard", "SaaS", "Data Visualization"],
    year: "2025",
    timeline: "May 2025",
    role: "UI Designer",
    tools: ["Figma"],
    thumbnail: {
      src: cdn("1400_webp/0cca34225029529.6815eb3a961a9.png"),
      alt: "Analytics dashboard screen design",
    },
    hero: {
      src: cdn("1400_webp/0cca34225029529.6815eb3a961a9.png"),
      alt: "Analytics dashboard design",
    },
    accent: "#4F8BFF",
    overview:
      "An analytics dashboard exploration focused on what data-dense screens usually get wrong: hierarchy. Key metrics lead, supporting charts follow, and nothing competes for attention it hasn't earned.",
    sections: [
      {
        id: "showcase",
        label: "01 — The Screen",
        heading: "Structure that makes numbers readable",
        body: [
          "The layout ranks information by decision value — headline metrics first, trends second, drill-downs on demand — with consistent spacing and a restrained palette keeping the density comfortable.",
        ],
        images: [
          {
            src: cdn("1400_webp/0cca34225029529.6815eb3a961a9.png"),
            alt: "Analytics dashboard full design board",
          },
        ],
      },
    ],
    featured: false,
    externalUrl: "https://www.behance.net/gallery/225029529/Analytics-screen",
  },
  {
    slug: "music-mobile-app",
    title: "Music Mobile App",
    tagline: "A music player concept tuned for flow and focus",
    category: "UI Design",
    tags: ["Mobile App", "Music", "Dark UI"],
    year: "2025",
    timeline: "May 2025",
    role: "UI Designer",
    tools: ["Figma"],
    thumbnail: {
      src: cdn("1400_webp/989741224992261.6815002b72644.png"),
      alt: "Music mobile app design",
    },
    hero: {
      src: cdn("1400_webp/989741224992261.6815002b72644.png"),
      alt: "Music mobile app screens",
    },
    accent: "#8B3DFF",
    overview:
      "A mobile music app concept where the interface gets out of the way of the listening: album art leads, controls stay where thumbs expect them, and the visual rhythm matches the medium.",
    sections: [
      {
        id: "showcase",
        label: "01 — The Screens",
        heading: "Designed around the listening, not the library",
        body: [
          "The player screen treats artwork as the centrepiece and builds the control system around one-thumb reach. Navigation stays shallow so the music is never more than a tap away.",
        ],
        images: [
          {
            src: cdn("1400_webp/989741224992261.6815002b72644.png"),
            alt: "Music mobile app full design board",
          },
        ],
      },
    ],
    featured: false,
    externalUrl: "https://www.behance.net/gallery/224992261/Music-Mobile-App",
  },
  {
    slug: "coursera-landing",
    title: "Coursera",
    tagline: "A landing page exploration for the world's classroom",
    category: "Web Design",
    tags: ["Landing Page", "EdTech", "Redesign Concept"],
    year: "2024",
    timeline: "December 2024",
    role: "Web Designer",
    tools: ["Figma", "Adobe Photoshop"],
    thumbnail: {
      src: cdn("1400_webp/64e0f8214173659.6753018b604c8.png"),
      alt: "Coursera landing page concept",
    },
    hero: {
      src: cdn("1400_webp/64e0f8214173659.6753018b604c8.png"),
      alt: "Coursera landing page design",
    },
    accent: "#4F8BFF",
    overview:
      "An unofficial landing page concept for Coursera, exploring how an education platform can feel both credible and inviting — clear value proposition first, course discovery a scroll away.",
    sections: [
      {
        id: "showcase",
        label: "01 — The Page",
        heading: "Making learning feel within reach",
        body: [
          "The hierarchy walks a visitor from promise to proof to action: a confident headline, social trust signals, then curated course entry points — each section answering the next natural question.",
        ],
        images: [
          {
            src: cdn("1400_webp/64e0f8214173659.6753018b604c8.png"),
            alt: "Coursera landing page full design board",
          },
        ],
      },
    ],
    featured: false,
    externalUrl: "https://www.behance.net/gallery/214173659/Coursera",
  },
  {
    slug: "healthhub-mobile-app",
    title: "HealthHub",
    tagline: "A healthcare companion that makes care feel approachable",
    category: "Product Design",
    tags: ["Mobile App", "Healthcare", "UI/UX"],
    year: "2024",
    timeline: "December 2024",
    role: "UI/UX Designer",
    tools: ["Figma", "Adobe Photoshop"],
    thumbnail: {
      src: cdn("max_3840_webp/b0f4fb214129911.67522105df56d.png"),
      alt: "HealthHub healthcare mobile application design",
    },
    hero: {
      src: cdn("max_3840_webp/b0f4fb214129911.67522105df56d.png"),
      alt: "HealthHub healthcare app screens",
    },
    accent: "#D54EFF",
    overview:
      "HealthHub is a healthcare mobile application concept designed to lower the anxiety of managing health: appointments, records and guidance organised around the patient, not the provider.",
    sections: [
      {
        id: "showcase",
        label: "01 — The App",
        heading: "Care, organised around the patient",
        body: [
          "Healthcare interfaces earn trust through calm: soft hierarchy, plain language and predictable patterns. The flows keep critical actions — booking, records, reminders — within two taps of home.",
        ],
        images: [
          {
            src: cdn("max_3840_webp/b0f4fb214129911.67522105df56d.png"),
            alt: "HealthHub full design board",
          },
        ],
      },
    ],
    featured: true,
    externalUrl:
      "https://www.behance.net/gallery/214129911/HealthHub-HealthCare-Mobile-Application",
  },
  {
    slug: "wellness-smartwatch-app",
    title: "Wellness, Always On",
    tagline: "Health tracking designed for the wrist",
    category: "Product Design",
    tags: ["Smartwatch", "Wearable", "Health"],
    year: "2024",
    timeline: "November 2024",
    role: "UI/UX Designer",
    tools: ["Figma", "Adobe Photoshop"],
    thumbnail: {
      src: cdn("1400_webp/4b9996211989913.672cef29dfbfb.png"),
      alt: "Wellness smartwatch app design",
    },
    hero: {
      src: cdn("1400_webp/4b9996211989913.672cef29dfbfb.png"),
      alt: "Wellness smartwatch app screens",
    },
    accent: "#8B3DFF",
    overview:
      "A smartwatch wellness app concept built for glanceability: the screen is small, the moments are short, and every pixel has to justify its place on your wrist.",
    sections: [
      {
        id: "showcase",
        label: "01 — The Watch Faces",
        heading: "Designing for the two-second glance",
        body: [
          "Wearable UI is ruthless editing. Each screen commits to one job — a metric, a nudge, a confirmation — using bold type and high-contrast color that stays legible mid-movement.",
        ],
        images: [
          {
            src: cdn("1400_webp/4b9996211989913.672cef29dfbfb.png"),
            alt: "Wellness smartwatch app full design board",
          },
        ],
      },
    ],
    featured: false,
    externalUrl:
      "https://www.behance.net/gallery/211989913/Wellness-Always-On-Smartwatch-App",
  },
  {
    slug: "theatre-seat-booking",
    title: "Theatre Seat Booking",
    tagline: "Picking the perfect seat, minus the friction",
    category: "UI Design",
    tags: ["Mobile App", "Booking Flow", "Entertainment"],
    year: "2024",
    timeline: "October 2024",
    role: "UI Designer",
    tools: ["Figma", "Adobe Photoshop"],
    thumbnail: {
      src: cdn("1400_webp/f2682d210425067.6710e1bd8b4f8.png"),
      alt: "Theatre seat booking app design",
    },
    hero: {
      src: cdn("1400_webp/f2682d210425067.6710e1bd8b4f8.png"),
      alt: "Theatre seat booking app screens",
    },
    accent: "#D54EFF",
    overview:
      "A theatre seat booking app concept that treats seat selection as the heart of the experience — a clear, tactile seat map instead of the cramped grids booking apps usually settle for.",
    sections: [
      {
        id: "showcase",
        label: "01 — The Flow",
        heading: "From showtime to seat in seconds",
        body: [
          "The booking flow strips the journey to its essentials: pick a show, see the house, choose a seat, pay. The seat map uses colour and scale to make availability legible at a glance.",
        ],
        images: [
          {
            src: cdn("1400_webp/f2682d210425067.6710e1bd8b4f8.png"),
            alt: "Theatre seat booking app full design board",
          },
        ],
      },
    ],
    featured: false,
    externalUrl:
      "https://www.behance.net/gallery/210425067/Theatre-Seat-Booking-App",
  },
  {
    slug: "coffee-app-rework",
    title: "Coffee App",
    tagline: "A coffee ordering experience, reworked shot by shot",
    category: "UI Design",
    tags: ["Mobile App", "Food & Beverage", "Rework"],
    year: "2024",
    timeline: "October 2024",
    role: "UI Designer",
    tools: ["Figma", "Adobe Photoshop"],
    thumbnail: {
      src: cdn("1400_webp/2c5f39210016319.67096cbc8d712.png"),
      alt: "Coffee ordering app design",
    },
    hero: {
      src: cdn("1400_webp/2c5f39210016319.67096cbc8d712.png"),
      alt: "Coffee app screens",
    },
    accent: "#8B3DFF",
    overview:
      "A rework of a coffee ordering app — revisiting an earlier design with sharper hierarchy, warmer art direction and a smoother path from craving to checkout.",
    sections: [
      {
        id: "showcase",
        label: "01 — The Rework",
        heading: "Same order, better journey",
        body: [
          "Reworking your own designs is the honest test of growth. This pass tightens the ordering flow, gives product photography more stage, and replaces decoration with hierarchy.",
        ],
        images: [
          {
            src: cdn("1400_webp/2c5f39210016319.67096cbc8d712.png"),
            alt: "Coffee app full design board",
          },
        ],
      },
    ],
    featured: false,
    externalUrl:
      "https://www.behance.net/gallery/210016319/Coffee-app-(rework)",
  },
  {
    slug: "business-management-app",
    title: "Business Management App",
    tagline: "Daily operations, reworked for clarity",
    category: "Dashboard Design",
    tags: ["Mobile App", "Productivity", "Rework"],
    year: "2024",
    timeline: "October 2024",
    role: "UI Designer",
    tools: ["Figma", "Adobe Photoshop"],
    thumbnail: {
      src: cdn("1400_webp/256524209684169.670418716e302.png"),
      alt: "Business management app design",
    },
    hero: {
      src: cdn("1400_webp/256524209684169.670418716e302.png"),
      alt: "Business management app screens",
    },
    accent: "#4F8BFF",
    overview:
      "A rework of a business management app concept: dashboards, tasks and team activity reorganised so a busy owner can read the state of their business in one scroll.",
    sections: [
      {
        id: "showcase",
        label: "01 — The Rework",
        heading: "An operations hub that respects attention",
        body: [
          "The redesign leads with what changed since you last looked — key numbers, pending tasks, team activity — and keeps management actions one level deep.",
        ],
        images: [
          {
            src: cdn("1400_webp/256524209684169.670418716e302.png"),
            alt: "Business management app main design board",
          },
        ],
      },
    ],
    gallery: [
      {
        src: cdn("1400_webp/acb34e209684169.670418716f31a.png"),
        alt: "Business management app additional screens",
      },
      {
        src: cdn("1400_webp/4f6ef9209684169.670418716e942.png"),
        alt: "Business management app detail views",
      },
    ],
    featured: true,
    externalUrl:
      "https://www.behance.net/gallery/209684169/Business-Management-App(Rework)",
  },
];

/* Derived helpers — import these, never re-filter in components. */

export const FEATURED_PROJECTS = PROJECTS.filter((p) => p.featured);

export const PROJECT_CATEGORIES = [
  ...new Set(PROJECTS.map((p) => p.category)),
];

export function getProject(slug: string): Project | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}

export function getAdjacentProjects(slug: string): {
  prev: Project;
  next: Project;
} {
  const i = PROJECTS.findIndex((p) => p.slug === slug);
  const len = PROJECTS.length;
  return {
    prev: PROJECTS[(i - 1 + len) % len],
    next: PROJECTS[(i + 1) % len],
  };
}
