"use client";

import { useRef } from "react";
import { flushSync } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Moon, Sun } from "@phosphor-icons/react";
import { cn } from "@/lib/utils";

export type Theme = "light" | "dark";

/**
 * Light / dark switch. The new theme grows out of the button as a circle
 * (View Transitions API, falls back to an instant switch); the icon turns.
 * You own the theme state: apply it in `onChange` (class, data attribute, cookie...).
 */
export function ThemeToggle({
  theme,
  onChange,
  label = (next) => `Switch to ${next} mode`,
  className,
}: {
  theme: Theme;
  onChange: (next: Theme) => void;
  label?: (next: Theme) => string;
  className?: string;
}) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLButtonElement>(null);
  const next: Theme = theme === "dark" ? "light" : "dark";

  const toggle = async () => {
    const el = ref.current;
    if (!el || reduce || typeof document.startViewTransition !== "function") return onChange(next);
    const root = document.documentElement;
    root.dataset.themeSwitch = "";
    const vt = document.startViewTransition(() => flushSync(() => onChange(next)));
    try {
      await vt.ready;
      const { top, left, width, height } = el.getBoundingClientRect();
      const x = left + width / 2;
      const y = top + height / 2;
      const r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
      root.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] },
        { duration: 650, easing: "cubic-bezier(0.22, 1, 0.36, 1)", pseudoElement: "::view-transition-new(root)" },
      );
      await vt.finished;
    } finally {
      delete root.dataset.themeSwitch;
    }
  };

  return (
    <button
      ref={ref}
      type="button"
      onClick={toggle}
      aria-label={label(next)}
      title={label(next)}
      className={cn("grid size-10 place-items-center rounded-full transition-colors hover:bg-well", className)}
    >
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={theme}
          className="grid place-items-center"
          initial={reduce ? { opacity: 0 } : { opacity: 0, rotate: -90, scale: 0.5 }}
          animate={{ opacity: 1, rotate: 0, scale: 1 }}
          exit={reduce ? { opacity: 0 } : { opacity: 0, rotate: 90, scale: 0.5 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          {theme === "dark" ? <Sun className="size-[18px]" /> : <Moon className="size-[18px]" />}
        </motion.span>
      </AnimatePresence>
    </button>
  );
}
