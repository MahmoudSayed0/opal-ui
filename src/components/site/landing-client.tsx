"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { BarChart } from "@/registry/opal/bar-chart";
import { Gauge } from "@/registry/opal/gauge";
import { Equaliser, KpiTile, MiniBars, MiniRing, Sparkline } from "@/registry/opal/kpi-tile";
import { PipelineBoard, type PipelineCard } from "@/registry/opal/pipeline-board";

const CALM = [0.22, 1, 0.36, 1] as const;

/** Rises into view once, when the block scrolls into the viewport. */
export function Reveal({ children, className, delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? { opacity: 0 } : { opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, ease: CALM, delay }}
    >
      {children}
    </motion.div>
  );
}

const daily = [12, 9, 14, 7, 11, 16, 13, 18, 15, 17, 10, 21, 19, 24].map((v, i) => {
  const d = 25 + i > 30 ? 25 + i - 30 : 25 + i;
  return { label: `${d} ${25 + i > 30 ? "Dec" : "Nov"}`, short: String(d), value: v, details: [{ label: "Won", value: Math.round(v * 0.21) }] };
});

const EXPO = [0.16, 1, 0.3, 1] as const;

/** One dashboard card that lands (fade, rise, settle) in reading order once it scrolls into view. */
function Land({ i, className, children }: { i: number; className?: string; children: React.ReactNode }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? { opacity: 0 } : { opacity: 0, y: 26, scale: 0.985 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.9, ease: EXPO, delay: 0.05 + i * 0.08 }}
    >
      {children}
    </motion.div>
  );
}

/**
 * A small live dashboard made of the real components. The cards land one by
 * one like the Opal dashboard; hover the chart, drag a deal.
 */
export function LiveDashboard() {
  const [cards, setCards] = useState<PipelineCard[]>([
    { id: "b1", column: "qualified", title: "Bloom Dental", subtitle: "Demo Thursday", value: 9300 },
    { id: "b4", column: "qualified", title: "Vela Studios", subtitle: "Needs SSO", value: 15750 },
    { id: "b2", column: "proposal", title: "Northwind Clinics", subtitle: "Sent Monday", value: 18400 },
    { id: "b3", column: "won", title: "Kestrel Labs", subtitle: "Signed Dec 2", value: 27100 },
  ]);
  const panel = "pane grid min-w-0 content-start gap-3 p-5";
  return (
    <div className="relative mx-auto w-full max-w-6xl">
      <div aria-hidden className="pointer-events-none absolute inset-x-[10%] -top-8 bottom-24 -z-10 rounded-full opacity-50 blur-[100px]" style={{ background: "linear-gradient(90deg, var(--op-sky), var(--op-mint), var(--op-coral))" }} />
      <div className="grid gap-4 rounded-[32px] bg-glass-2 p-3 shadow-[inset_0_0_0_1px_var(--op-line-2)] sm:p-4 lg:grid-cols-12">
        <div className="grid grid-cols-2 gap-3 lg:col-span-5">
          <Land i={0}>
            <KpiTile index={0} tone="sky" label="New leads" value={48} delta={0.214} note="vs yesterday" chart={<MiniBars values={[31, 39, 48]} />} />
          </Land>
          <Land i={1}>
            <KpiTile index={1} tone="mint" label="Win rate" value={0.372} format={(n) => `${(n * 100).toFixed(1)}%`} delta={-0.018} deltaPoints note="vs last week" chart={<Sparkline values={[0.41, 0.36, 0.39, 0.35, 0.38, 0.37]} />} />
          </Land>
          <Land i={2}>
            <KpiTile index={2} tone="lemon" label="Open tickets" value={17} note="5 waiting on you" chart={<MiniRing share={0.71} />} />
          </Land>
          <Land i={3}>
            <KpiTile index={3} tone="coral" label="First reply" value={23} format={(n) => `${Math.round(n)} min`} note="median" chart={<Equaliser values={[0.4, 0.55, 0.35, 0.7, 0.5, 0.62, 0.45, 0.8]} />} />
          </Land>
        </div>
        <Land i={4} className={`${panel} lg:col-span-7`}>
          <h3 className="text-[15px] font-semibold">New deals</h3>
          <BarChart points={daily} valueLabel="New deals" height={210} />
        </Land>
        <Land i={5} className={`${panel} lg:col-span-4`}>
          <h3 className="text-[15px] font-semibold">Pipeline health</h3>
          <Gauge value={74} delta={5} label="Pipeline health" caption="out of 100" />
        </Land>
        <Land i={6} className={`${panel} lg:col-span-8`}>
          <h3 className="text-[15px] font-semibold">Pipeline</h3>
          <PipelineBoard
            columns={[
              { id: "qualified", title: "Qualified", tone: "var(--op-sky)" },
              { id: "proposal", title: "Proposal", tone: "var(--op-lemon)" },
              { id: "won", title: "Won", tone: "var(--op-mint)" },
            ]}
            cards={cards}
            onMove={(id, column) => setCards((cs) => cs.map((c) => (c.id === id ? { ...c, column } : c)))}
          />
        </Land>
      </div>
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
        <motion.span key={i} className="inline-block pe-[0.25em]" initial={false} animate={{ opacity: reduce || i < lit ? 1 : 0.28 }} transition={{ duration: 0.5, ease: CALM }}>
          {w}
        </motion.span>
      ))}
    </p>
  );
}
