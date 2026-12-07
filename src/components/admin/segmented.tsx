"use client";

import { motion } from "motion/react";
import { useI18n } from "@/lib/i18n/client";
import { cn } from "@/lib/utils";
import { EXPO } from "./motion";

export interface Segment<T extends string> {
  value: T;
  label: string;
  count?: number;
}

/** Equal column segmented control in a well; the pill slides between items. */
export function Segmented<T extends string>({
  value,
  onChange,
  segments,
  label,
  small = false,
}: {
  value: T;
  onChange: (v: T) => void;
  segments: Segment<T>[];
  label: string;
  small?: boolean;
}) {
  const { locale } = useI18n();
  const dirSign = locale === "ar" ? -1 : 1;
  const i = Math.max(0, segments.findIndex((s) => s.value === value));

  return (
    <div className="noscroll -m-[3px] max-w-full overflow-x-auto p-[3px]">
      <div
        role="tablist"
        aria-label={label}
        onKeyDown={(e) => {
          const fwd = locale === "ar" ? "ArrowLeft" : "ArrowRight";
          const back = locale === "ar" ? "ArrowRight" : "ArrowLeft";
          if (e.key !== fwd && e.key !== back) return;
          e.preventDefault();
          const n = (i + (e.key === fwd ? 1 : segments.length - 1)) % segments.length;
          onChange(segments[n].value);
          e.currentTarget.querySelectorAll("button")[n]?.focus();
        }}
        className="well relative inline-grid min-w-max auto-cols-fr grid-flow-col rounded-full p-[3px]"
      >
        <span
          className="pointer-events-none absolute inset-y-[3px] start-[3px]"
          style={{ width: `calc((100% - 6px) / ${segments.length})` }}
          aria-hidden="true"
        >
          <motion.span
            className="block h-full rounded-full bg-glass-3 shadow-[0_2px_8px_rgba(20,40,56,.1)] dark:bg-white/15"
            initial={false}
            animate={{ x: `${i * 100 * dirSign}%` }}
            transition={{ duration: 0.5, ease: EXPO }}
          />
        </span>
        {segments.map((s) => {
          const on = s.value === value;
          return (
            <button
              key={s.value}
              type="button"
              role="tab"
              aria-selected={on}
              tabIndex={on ? 0 : -1}
              onClick={() => onChange(s.value)}
              className={cn(
                "relative z-[1] inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-full font-semibold transition-colors",
                small ? "h-7 px-[11px] text-xs" : "h-8 px-3.5 text-[12.5px]",
                on ? "text-ink" : "text-muted-foreground hover:text-ink",
              )}
            >
              {s.label}
              {s.count !== undefined && (
                <span
                  className={cn(
                    "min-w-5 rounded-full px-1.5 text-center text-[11px] font-semibold leading-[18px] transition-colors",
                    on ? "bg-brand-soft text-accent-foreground" : "well text-faint",
                  )}
                >
                  {s.count}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
