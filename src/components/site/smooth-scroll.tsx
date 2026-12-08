"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

/**
 * Smooth, weighted page scrolling (Lenis). Lists, dialogs and code blocks
 * that scroll on their own keep native scrolling; anchor links glide to
 * their target. Off for people who prefer reduced motion.
 */
export function SmoothScroll() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({
      autoRaf: true,
      lerp: 0.11,
      allowNestedScroll: true,
      anchors: { offset: -88 },
      prevent: (node) => !!node.closest("[role=dialog], [data-lenis-prevent]"),
    });
    return () => lenis.destroy();
  }, []);
  return null;
}
