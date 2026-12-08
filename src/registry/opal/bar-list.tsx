"use client";

import { motion, useReducedMotion } from "motion/react";

export interface BarListItem {
  label: string;
  value: number;
  /** Optional text on the right instead of the number, e.g. "$12.4k". */
  display?: string;
}

/** Ranked horizontal bars: sources, channels, top products. Bars grow in one after another. */
export function BarList({ items, max }: { items: BarListItem[]; max?: number }) {
  const reduce = useReducedMotion();
  const top = max ?? Math.max(1, ...items.map((i) => i.value));
  return (
    <ul className="grid gap-2">
      {items.map((it, i) => (
        <li key={it.label} className="relative flex h-9 items-center justify-between gap-3 overflow-hidden rounded-[12px] px-3 text-sm">
          <motion.span
            aria-hidden
            className="absolute inset-y-0 start-0 rounded-[12px]"
            style={{ background: "color-mix(in srgb, var(--op-c1) 28%, transparent)" }}
            initial={{ width: reduce ? `${(it.value / top) * 100}%` : "0%" }}
            animate={{ width: `${(it.value / top) * 100}%` }}
            transition={{ duration: 0.9, delay: 0.1 + i * 0.07, ease: [0.22, 1, 0.36, 1] }}
          />
          <span className="relative truncate font-medium">{it.label}</span>
          <span className="relative font-semibold tabular-nums">{it.display ?? it.value.toLocaleString()}</span>
        </li>
      ))}
    </ul>
  );
}
