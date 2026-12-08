"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { EnvelopeSimple, Phone, Trophy } from "@phosphor-icons/react";
import { OpalMark } from "@/components/admin/logo";
import { useInitialAppearance } from "@/lib/appearance-client";
import {
  PALETTE_COOKIE,
  palettes,
  paletteSwatches,
  savePref,
  type Palette,
} from "@/lib/prefs";
import { ActivityFeed } from "@/registry/opal/activity-feed";
import { BarChart } from "@/registry/opal/bar-chart";
import { Gauge } from "@/registry/opal/gauge";
import { KpiTile, MiniBars, Sparkline } from "@/registry/opal/kpi-tile";
import { PalettePicker as Picker } from "@/registry/opal/palette-picker";
import {
  PipelineBoard,
  type PipelineCard,
} from "@/registry/opal/pipeline-board";

const CALM = [0.22, 1, 0.36, 1] as const;
const EXPO = [0.16, 1, 0.3, 1] as const;

/**
 * The hero's giant opal ring, on the right and cut by the edge. It blooms in,
 * keeps turning its wavy edge like the logo, floats, and its blur breathes so
 * it reads like light behind glass. It also drifts slower than the page on scroll.
 */
export function HeroLogo() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);
  // Pointer parallax: the ring leans a little toward the cursor inside the hero.
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const spring = { stiffness: 60, damping: 18, mass: 0.8 };
  const mx = useSpring(useTransform(px, [-1, 1], [-36, 36]), spring);
  const my = useSpring(useTransform(py, [-1, 1], [-24, 24]), spring);
  const tilt = useSpring(useTransform(px, [-1, 1], [-6, 6]), spring);
  useEffect(() => {
    const hero = ref.current?.parentElement;
    if (!hero || reduce || !matchMedia("(pointer: fine)").matches) return;
    const move = (e: PointerEvent) => {
      const r = hero.getBoundingClientRect();
      px.set(((e.clientX - r.left) / r.width) * 2 - 1);
      py.set(((e.clientY - r.top) / r.height) * 2 - 1);
    };
    const leave = () => {
      px.set(0);
      py.set(0);
    };
    hero.addEventListener("pointermove", move);
    hero.addEventListener("pointerleave", leave);
    return () => {
      hero.removeEventListener("pointermove", move);
      hero.removeEventListener("pointerleave", leave);
    };
  }, [reduce, px, py]);
  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
    >
      <motion.div
        style={reduce ? undefined : { y, scale }}
        className="absolute -end-[22%] top-[8%] sm:-end-[14%] lg:-end-[8%] lg:top-1/2 lg:-translate-y-1/2"
      >
        <motion.div
          initial={
            reduce
              ? { opacity: 0 }
              : { opacity: 0, scale: 0.7, rotate: -30, filter: "blur(30px)" }
          }
          animate={{ opacity: 1, scale: 1, rotate: 0, filter: "blur(0px)" }}
          transition={{ duration: 1.8, ease: EXPO, delay: 0.1 }}
        >
          <motion.div
            style={reduce ? undefined : { x: mx, y: my, rotate: tilt }}
          >
            <motion.div
              animate={
                reduce
                  ? undefined
                  : {
                      y: [0, -26, 0, 18, 0],
                      filter: [
                        "blur(3px)",
                        "blur(9px)",
                        "blur(4px)",
                        "blur(10px)",
                        "blur(3px)",
                      ],
                    }
              }
              transition={{
                duration: 12,
                ease: "easeInOut",
                repeat: Infinity,
                delay: 1.8,
              }}
            >
              <OpalMark className="size-[min(96vw,860px)] opacity-90 drop-shadow-[0_40px_120px_rgba(169,159,248,.45)]" />
            </motion.div>
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  );
}

/** One dashboard card that lands (fade, rise, settle) in reading order when it scrolls into view. */
function Land({
  i,
  className,
  children,
}: {
  i: number;
  className?: string;
  children: React.ReactNode;
}) {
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

/** Rises into view once, when the block scrolls into the viewport. */
export function Reveal({
  children,
  className,
  delay = 0,
  now = false,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  /** Animate on load instead of on scroll (for the first screen). */ now?: boolean;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? { opacity: 0 } : { opacity: 0, y: 32 }}
      {...(now
        ? { animate: { opacity: 1, y: 0 } }
        : { whileInView: { opacity: 1, y: 0 } })}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, ease: CALM, delay }}
    >
      {children}
    </motion.div>
  );
}

const daily = [12, 9, 14, 7, 11, 16, 13, 18, 15, 17, 10, 21, 19, 24].map(
  (v, i) => {
    const d = 25 + i > 30 ? 25 + i - 30 : 25 + i;
    return {
      label: `${d} ${25 + i > 30 ? "Dec" : "Nov"}`,
      short: String(d),
      value: v,
      details: [{ label: "Won", value: Math.round(v * 0.21) }],
    };
  },
);

/** Bento grid of live components: everything here is the real component. */
export function Bento() {
  const [cards, setCards] = useState<PipelineCard[]>([
    {
      id: "b1",
      column: "qualified",
      title: "Bloom Dental",
      subtitle: "Demo Thursday",
      value: 9300,
    },
    {
      id: "b2",
      column: "proposal",
      title: "Northwind Clinics",
      subtitle: "Sent Monday",
      value: 18400,
    },
    {
      id: "b3",
      column: "won",
      title: "Kestrel Labs",
      subtitle: "Signed Dec 2",
      value: 27100,
    },
  ]);
  const cell = "pane grid min-w-0 content-start gap-4 overflow-hidden p-5";
  const caption = (t: string, d: string) => (
    <div className="grid gap-1">
      <h3 className="font-semibold">{t}</h3>
      <p className="text-sm text-muted-foreground">{d}</p>
    </div>
  );
  return (
    <div className="grid gap-4 lg:grid-cols-6">
      <Land i={0} className={`${cell} lg:col-span-4`}>
        {caption(
          "Bar chart",
          "Hover the bars: a lens follows you and the card shows that day.",
        )}
        <BarChart points={daily} valueLabel="New deals" height={200} />
      </Land>
      <Land i={1} className={`${cell} lg:col-span-2`}>
        {caption("Gauge", "One number out of 100 that sweeps into place.")}
        <Gauge
          value={74}
          delta={5}
          label="Pipeline health"
          caption="out of 100"
        />
      </Land>
      <Land i={2} className={`${cell} lg:col-span-2`}>
        {caption("KPI tiles", "Count up, show the change and a mini chart.")}
        <div className="grid grid-cols-2 gap-3">
          <KpiTile
            index={0}
            tone="sky"
            label="New leads today"
            value={48}
            delta={0.214}
            note="vs yesterday"
            chart={<MiniBars values={[31, 39, 48]} />}
          />
          <KpiTile
            index={1}
            tone="mint"
            label="Win rate"
            value={0.372}
            format={(n) => `${(n * 100).toFixed(1)}%`}
            delta={-0.018}
            deltaPoints
            note="vs last week"
            chart={<Sparkline values={[0.41, 0.36, 0.39, 0.35, 0.38, 0.37]} />}
          />
        </div>
      </Land>
      <Land i={3} className={`${cell} lg:col-span-4`}>
        {caption(
          "Pipeline board",
          "Drag a deal to another stage. Counts and totals roll live.",
        )}
        <PipelineBoard
          columns={[
            { id: "qualified", title: "Qualified", tone: "var(--op-sky)" },
            { id: "proposal", title: "Proposal", tone: "var(--op-lemon)" },
            { id: "won", title: "Won", tone: "var(--op-mint)" },
          ]}
          cards={cards}
          onMove={(id, column) =>
            setCards((cs) =>
              cs.map((c) => (c.id === id ? { ...c, column } : c)),
            )
          }
        />
      </Land>
      <Land i={4} className={`${cell} lg:col-span-6`}>
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] lg:items-center">
          {caption(
            "Activity feed",
            "Calls, emails and moves on a calm timeline, staggered in as it loads.",
          )}
          <ActivityFeed
            items={[
              {
                id: "a1",
                icon: <Trophy className="size-4" weight="bold" />,
                tone: "var(--op-mint)",
                title: (
                  <>
                    <b>Kestrel Labs</b> moved to Won
                  </>
                ),
                meta: "$27,100, annual plan",
                time: "9:42",
              },
              {
                id: "a2",
                icon: <Phone className="size-4" weight="bold" />,
                tone: "var(--op-sky)",
                title: (
                  <>
                    Call with <b>Atlas Freight</b>
                  </>
                ),
                meta: "34 min, follow up Friday",
                time: "8:15",
              },
              {
                id: "a3",
                icon: <EnvelopeSimple className="size-4" weight="bold" />,
                tone: "var(--op-lemon)",
                title: (
                  <>
                    Proposal sent to <b>Northwind Clinics</b>
                  </>
                ),
                time: "Mon",
              },
            ]}
          />
        </div>
      </Land>
    </div>
  );
}

const paletteLabel: Record<Palette, string> = {
  opal: "Opal",
  mono: "Mono",
  pastel: "Pastel",
  ocean: "Ocean",
  sage: "Sage",
  teal: "Teal",
};

/** Switches the whole site's palette live, using the kit's palette picker. */
export function PalettePicker() {
  const [current, setCurrent] = useState<string>(
    useInitialAppearance().palette,
  );
  return (
    <Picker
      value={current}
      onChange={(p) => {
        document.documentElement.dataset.palette = p;
        savePref(PALETTE_COOKIE, p);
        setCurrent(p);
      }}
      options={palettes.map((p) => ({
        id: p,
        label: paletteLabel[p],
        colors: paletteSwatches[p],
      }))}
    />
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
      const progress =
        (innerHeight * 0.85 - r.top) / (r.height + innerHeight * 0.35);
      setLit(
        Math.max(
          0,
          Math.min(words.length, Math.round(progress * words.length)),
        ),
      );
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
    <p
      ref={ref}
      className="mx-auto max-w-[880px] text-center text-4xl font-semibold leading-tight tracking-[-0.03em] text-balance sm:text-5xl"
    >
      {words.map((w, i) => (
        <motion.span
          key={i}
          className="inline-block pe-[0.25em]"
          initial={false}
          animate={{ opacity: reduce || i < lit ? 1 : 0.28 }}
          transition={{ duration: 0.5, ease: CALM }}
        >
          {w}
        </motion.span>
      ))}
    </p>
  );
}
