"use client";

import { usePathname } from "next/navigation";
import { motion, useReducedMotion } from "motion/react";

/**
 * Each component page lands like a dashboard card when you move between
 * them (fade, small rise and scale), while the sidebar stays put.
 * Keyed by the address so every page gets a fresh entrance.
 */
export default function ComponentsTemplate({ children }: { children: React.ReactNode }) {
  const reduce = useReducedMotion();
  const path = usePathname();
  return (
    <motion.div
      key={path}
      initial={reduce ? { opacity: 0 } : { opacity: 0, y: 26, scale: 0.985 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}
