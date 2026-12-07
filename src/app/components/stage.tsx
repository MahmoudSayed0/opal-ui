"use client";

import { useState, type ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowCounterClockwise, Code, Eye } from "@phosphor-icons/react";
import { cn } from "@/lib/utils";
import { CodeBlock } from "./code-block";

const ease = [0.22, 1, 0.36, 1] as const;

/**
 * The showcase for one component: a soft glass stage with the live preview,
 * a Code tab with the source, and a replay button that remounts the preview
 * so its entrance animation plays again.
 */
export function Stage({ children, files }: { children: ReactNode; files: { name: string; code: string }[] }) {
  const [tab, setTab] = useState<"preview" | "code">("preview");
  const [run, setRun] = useState(0);
  const reduce = useReducedMotion();
  const tabs = [
    { id: "preview" as const, label: "Preview", icon: Eye },
    { id: "code" as const, label: "Code", icon: Code },
  ];
  return (
    <div className="grid gap-3">
      <div className="flex items-center justify-between gap-3">
        <div role="tablist" aria-label="View" className="inline-flex gap-1 rounded-full bg-glass-2 p-1 shadow-[inset_0_0_0_1px_var(--op-line-2)]">
          {tabs.map(({ id, label, icon: I }) => {
            const on = tab === id;
            return (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={on}
                onClick={() => setTab(id)}
                className={cn(
                  "relative inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm font-semibold outline-none transition-colors duration-300 focus-visible:ring-2 focus-visible:ring-[var(--op-primary)]",
                  on ? "text-on-pill" : "text-muted-foreground hover:text-ink",
                )}
              >
                {on && (
                  <motion.span
                    layoutId="stage-tab"
                    aria-hidden
                    className="absolute inset-0 rounded-full bg-pill"
                    transition={reduce ? { duration: 0 } : { duration: 0.45, ease }}
                  />
                )}
                <I className="relative size-4" weight="bold" />
                <span className="relative">{label}</span>
              </button>
            );
          })}
        </div>
        {tab === "preview" && (
          <button
            type="button"
            onClick={() => setRun((n) => n + 1)}
            className="inline-flex items-center gap-1.5 rounded-full bg-glass-2 px-3.5 py-1.5 text-sm font-semibold text-muted-foreground shadow-[inset_0_0_0_1px_var(--op-line-2)] transition-[color,transform] duration-300 hover:text-ink active:scale-[0.98]"
          >
            <ArrowCounterClockwise className="size-4" weight="bold" />
            Replay
          </button>
        )}
      </div>

      {tab === "preview" ? (
        <div className="relative isolate overflow-hidden rounded-[28px] bg-glass-2 shadow-[inset_0_0_0_1px_var(--op-line-2),0_24px_60px_-40px_rgba(29,27,46,.55)]">
          {/* Opal glow: three soft colour fields behind a faint dot grid */}
          <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
            <span className="absolute -start-16 -top-20 size-72 rounded-full opacity-60 blur-3xl" style={{ background: "var(--op-sky)" }} />
            <span className="absolute -bottom-24 end-0 size-80 rounded-full opacity-50 blur-3xl" style={{ background: "var(--op-coral)" }} />
            <span className="absolute -bottom-10 start-1/3 size-56 rounded-full opacity-45 blur-3xl" style={{ background: "var(--op-mint)" }} />
            <span
              className="absolute inset-0 opacity-60"
              style={{
                backgroundImage: "radial-gradient(color-mix(in srgb, var(--op-text) 14%, transparent) 1px, transparent 1px)",
                backgroundSize: "18px 18px",
                maskImage: "radial-gradient(ellipse at center, black 40%, transparent 80%)",
              }}
            />
          </div>
          <div key={run} className="flex min-h-[360px] items-center justify-center overflow-x-auto p-6 sm:p-12">
            {children}
          </div>
        </div>
      ) : (
        <div className="grid gap-3">
          {files.map((f) => (
            <CodeBlock key={f.name} title={f.name} code={f.code} />
          ))}
        </div>
      )}
    </div>
  );
}
