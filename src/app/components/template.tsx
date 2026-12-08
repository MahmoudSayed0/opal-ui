"use client";

import { usePathname } from "next/navigation";
import { motion, useReducedMotion } from "motion/react";

/**
 * Each component page fades in (with a slight rise) when you move between
 * them, while the sidebar stays put.
 */
export default function ComponentsTemplate({ children }: { children: React.ReactNode }) {
  const reduce = useReducedMotion();
  // Keyed by the address so every component page gets a fresh fade.
  const path = usePathname();
  return (
    <motion.div
      key={path}
      initial={{ opacity: 0, y: reduce ? 0 : 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
