"use client";

import { useState, type ReactNode } from "react";
import { ArrowCounterClockwise } from "@phosphor-icons/react";
import { cn } from "@/lib/utils";
import { CodeBlock } from "./code-block";

/** One component's showcase: a calm panel with the live preview, or its source. */
export function Stage({ children, files }: { children: ReactNode; files: { name: string; code: string }[] }) {
  const [tab, setTab] = useState<"preview" | "code">("preview");
  const [run, setRun] = useState(0);
  return (
    <div className="grid gap-3">
      <div role="tablist" aria-label="View" className="flex items-center gap-5 text-sm font-semibold">
        {(["preview", "code"] as const).map((id) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={tab === id}
            onClick={() => setTab(id)}
            className={cn(
              "rounded-md py-1 capitalize outline-none transition-colors duration-300 focus-visible:ring-2 focus-visible:ring-[var(--op-primary)]",
              tab === id ? "text-ink" : "text-faint hover:text-muted-foreground",
            )}
          >
            {id}
          </button>
        ))}
      </div>
      {tab === "preview" ? (
        <div className="relative rounded-[24px] bg-glass-2 shadow-[inset_0_0_0_1px_var(--op-line-2)]">
          <button
            type="button"
            onClick={() => setRun((n) => n + 1)}
            aria-label="Replay the animation"
            title="Replay"
            className="absolute end-3 top-3 z-10 grid size-9 place-items-center rounded-full text-faint transition-colors duration-300 hover:bg-well hover:text-ink"
          >
            <ArrowCounterClockwise className="size-4" weight="bold" />
          </button>
          <div key={run} className="flex min-h-[320px] items-center justify-center overflow-x-auto p-6 sm:p-12">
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
