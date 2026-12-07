"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useReducedMotion } from "motion/react";
import { docIcon, groupTone } from "@/lib/docs/icons";
import { cn } from "@/lib/utils";

type Item = { slug: string; title: string; group: string };

const ease = [0.22, 1, 0.36, 1] as const;

/** Opal shimmer used for the active item: the palette's tile colours, softened. */
const shimmer =
  "linear-gradient(120deg, color-mix(in srgb, var(--op-sky) 55%, transparent), color-mix(in srgb, var(--op-mint) 45%, transparent) 55%, color-mix(in srgb, var(--op-coral) 50%, transparent))";

export function DocsNav({ groups, items, variant = "side" }: { groups: string[]; items: Item[]; variant?: "side" | "bar" }) {
  const path = usePathname();
  const reduce = useReducedMotion();
  const all = [{ slug: "installation", title: "Installation", group: "Getting started", href: "/components" }].concat(
    items.map((i) => ({ ...i, href: `/components/${i.slug}` })),
  );

  if (variant === "bar") {
    return (
      <nav aria-label="Components" className="thin-scroll -mx-4 flex gap-2 overflow-x-auto px-4 pb-1">
        {all.map((i) => {
          const on = path === i.href;
          const I = docIcon[i.slug];
          return (
            <Link
              key={i.href}
              href={i.href}
              aria-current={on ? "page" : undefined}
              className={cn(
                "inline-flex flex-none items-center gap-2 rounded-full px-3.5 py-2 text-sm font-semibold transition-colors duration-300",
                on ? "text-ink shadow-[inset_0_0_0_1px_var(--op-line-2)]" : "bg-glass-2 text-muted-foreground",
              )}
              style={on ? { background: shimmer } : undefined}
            >
              {I && <I className="size-4" weight="duotone" />}
              {i.title}
            </Link>
          );
        })}
      </nav>
    );
  }

  const section = (g: string, list: typeof all) => (
    <div key={g} className="grid gap-1">
      <p className="flex items-center gap-2 px-2.5 pb-1 text-xs font-semibold text-faint">
        <span className="size-1.5 rounded-full" style={{ background: groupTone[g as keyof typeof groupTone] }} aria-hidden />
        {g}
      </p>
      {list.map((i) => {
        const on = path === i.href;
        const I = docIcon[i.slug];
        return (
          <Link
            key={i.href}
            href={i.href}
            aria-current={on ? "page" : undefined}
            className={cn(
              "group relative flex items-center gap-2.5 rounded-[16px] p-1.5 pe-3 text-sm outline-none transition-colors duration-300 focus-visible:ring-2 focus-visible:ring-[var(--op-primary)]",
              on ? "font-semibold text-ink" : "text-muted-foreground hover:bg-glass-2 hover:text-ink",
            )}
          >
            {on && (
              <motion.span
                layoutId="docs-active"
                aria-hidden
                className="absolute inset-0 rounded-[16px] shadow-[inset_0_0_0_1px_var(--op-line-2),0_10px_24px_-16px_rgba(29,27,46,.45)]"
                style={{ background: shimmer }}
                transition={reduce ? { duration: 0 } : { duration: 0.5, ease }}
              />
            )}
            <span
              className="relative grid size-8 flex-none place-items-center rounded-[11px] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
              style={{ background: on ? "color-mix(in srgb, white 60%, transparent)" : `color-mix(in srgb, ${groupTone[i.group as keyof typeof groupTone]} 38%, transparent)` }}
            >
              {I && <I className="size-[17px] text-ink" weight="duotone" />}
            </span>
            <span className="relative truncate">{i.title}</span>
          </Link>
        );
      })}
    </div>
  );

  return (
    <nav aria-label="Components" className="pane grid gap-5 p-3">
      <div className="flex items-center justify-between px-2.5 pt-1">
        <span className="text-base font-semibold">Components</span>
        <span className="rounded-full bg-well px-2 py-0.5 text-xs font-semibold text-muted-foreground">{items.length}</span>
      </div>
      {section("Getting started", all.slice(0, 1))}
      {groups.map((g) => section(g, all.filter((i) => i.group === g)))}
    </nav>
  );
}
