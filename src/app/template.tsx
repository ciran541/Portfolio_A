"use client";

import { motion } from "framer-motion";
import { pageTransition } from "@/animations/variants";

/**
 * App Router template — remounts on navigation, giving every route
 * a consistent, subtle entrance. Heavier cinematic transitions can
 * replace this in Phase 2 without touching pages.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <motion.div initial="hidden" animate="visible" variants={pageTransition}>
      {children}
    </motion.div>
  );
}
