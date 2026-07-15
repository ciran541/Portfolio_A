"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Register GSAP plugins exactly once, client-side only.
 * Import { gsap, ScrollTrigger } from here — never from "gsap" directly —
 * so every consumer shares the same registered instance.
 */
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export { gsap, ScrollTrigger };
