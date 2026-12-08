"use client";

import { CountUp } from "./count-up";

/** A mint pill with a pulsing dot for live numbers: "12 online now". */
export function LivePill({ value, label }: { value: number; label: string }) {
  return (
    <span className="inline-flex h-[34px] items-center gap-2 rounded-full bg-mint pe-3.5 ps-3 text-[13.5px] font-semibold text-[#14202a]">
      <span className="relative flex size-2" aria-hidden>
        <span className="absolute inset-0 animate-ping rounded-full bg-current opacity-50 motion-reduce:animate-none" />
        <span className="relative size-2 rounded-full bg-current" />
      </span>
      <CountUp value={value} format={(n) => String(Math.round(n))} />
      <span className="font-medium">{label}</span>
    </span>
  );
}
