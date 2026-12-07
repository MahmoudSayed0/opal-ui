"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { CheckCircle, HourglassMedium, PaperPlaneTilt, XCircle } from "@phosphor-icons/react";
import { useInitialAppearance } from "@/lib/appearance-client";
import { PALETTE_COOKIE, palettes, paletteSwatches, savePref, type Palette } from "@/lib/prefs";
import { cn } from "@/lib/utils";
import { KpiTile, MiniBars, MiniRing, Sparkline } from "@/registry/opal/kpi-tile";
import { NavPills } from "@/registry/opal/nav-pills";
import { SegmentedControl } from "@/registry/opal/segmented-control";
import { StatusPill } from "@/registry/opal/status-pill";

/** A live slice of the kit, so the hero shows real components, not a picture. */
export function Showcase() {
  const [tab, setTab] = useState("deals");
  const [stage, setStage] = useState<"open" | "won" | "lost">("open");
  return (
    <div className="pane grid min-w-0 gap-5 p-4 sm:p-6">
      <div className="flex min-w-0 flex-wrap items-center justify-between gap-3">
        <NavPills
          value={tab}
          onSelect={setTab}
          items={[
            { value: "overview", label: "Overview" },
            { value: "deals", label: "Deals", badge: 12 },
            { value: "contacts", label: "Contacts" },
            { value: "inbox", label: "Inbox", badge: 3 },
          ]}
        />
        <SegmentedControl
          value={stage}
          onChange={setStage}
          label="Deal stage"
          size="sm"
          segments={[
            { value: "open", label: "Open", count: 41 },
            { value: "won", label: "Won", count: 32 },
            { value: "lost", label: "Lost", count: 13 },
          ]}
        />
      </div>
      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
        <KpiTile index={0} tone="sky" label="New leads today" value={48} delta={0.214} note="vs yesterday" chart={<MiniBars values={[31, 39, 48]} />} />
        <KpiTile index={1} tone="mint" label="Win rate" value={0.372} format={(n) => `${(n * 100).toFixed(1)}%`} delta={-0.018} deltaPoints note="vs last week" chart={<Sparkline values={[0.41, 0.36, 0.39, 0.35, 0.38, 0.37]} />} />
        <KpiTile index={2} tone="coral" label="Open tickets" value={17} note="5 waiting on you" chart={<MiniRing share={0.71} />} className="max-lg:col-span-2" />
      </div>
      <div className="flex flex-wrap gap-2">
        <StatusPill tone="success" icon={CheckCircle}>Won</StatusPill>
        <StatusPill tone="warning" icon={HourglassMedium}>Negotiation</StatusPill>
        <StatusPill tone="info" icon={PaperPlaneTilt}>Proposal sent</StatusPill>
        <StatusPill tone="danger" icon={XCircle}>Lost</StatusPill>
      </div>
    </div>
  );
}

const paletteLabel: Record<Palette, string> = { opal: "Opal", mono: "Mono", pastel: "Pastel", ocean: "Ocean", sage: "Sage", teal: "Teal" };

/** Switches the whole site's palette live. */
export function PalettePicker() {
  const [current, setCurrent] = useState<Palette>(useInitialAppearance().palette);
  return (
    <div role="radiogroup" aria-label="Palette" className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
      {palettes.map((p) => {
        const on = p === current;
        return (
          <button
            key={p}
            type="button"
            role="radio"
            aria-checked={on}
            onClick={() => {
              document.documentElement.dataset.palette = p;
              savePref(PALETTE_COOKIE, p);
              setCurrent(p);
            }}
            className={cn(
              "grid gap-3 rounded-[20px] p-3 text-start transition-[transform,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 active:scale-[0.98]",
              on ? "bg-glass-3 shadow-[inset_0_0_0_2px_var(--op-text)]" : "bg-glass-2 shadow-[inset_0_0_0_1px_var(--op-line-2)]",
            )}
          >
            <span className="grid h-14 grid-cols-4 overflow-hidden rounded-[12px]" aria-hidden>
              {paletteSwatches[p].map((c) => (
                <i key={c} style={{ background: c }} />
              ))}
            </span>
            <span className="px-1 text-sm font-semibold">{paletteLabel[p]}</span>
          </button>
        );
      })}
    </div>
  );
}

/** Large statement whose words light up one by one as it scrolls into view. */
export function TaglineReveal({ text }: { text: string }) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLParagraphElement>(null);
  const [lit, setLit] = useState(0);
  const words = text.split(" ");
  useEffect(() => {
    const el = ref.current;
    if (!el || reduce) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const progress = (innerHeight * 0.85 - r.top) / (r.height + innerHeight * 0.35);
      setLit(Math.max(0, Math.min(words.length, Math.round(progress * words.length))));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    addEventListener("scroll", onScroll, { passive: true });
    return () => {
      removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [reduce, words.length]);
  return (
    <p ref={ref} className="mx-auto max-w-[880px] text-center text-4xl font-semibold leading-tight tracking-[-0.03em] text-balance sm:text-5xl">
      {words.map((w, i) => (
        <motion.span
          key={i}
          className="inline-block pe-[0.25em]"
          initial={false}
          animate={{ opacity: reduce || i < lit ? 1 : 0.28 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          {w}
        </motion.span>
      ))}
    </p>
  );
}
