"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useReducedMotion } from "motion/react";
import { docIcon } from "@/lib/docs/icons";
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
    <div key={g} className="grid gap-0.5">
      <p className="px-3 pb-1.5 text-xs font-semibold text-faint">{g}</p>
      {list.map((i) => {
        const on = path === i.href;
        return (
          <Link
            key={i.href}
            href={i.href}
            aria-current={on ? "page" : undefined}
            className={cn(
              "relative block rounded-[10px] px-3 py-1.5 text-sm outline-none transition-colors duration-300 focus-visible:ring-2 focus-visible:ring-[var(--op-primary)]",
              on ? "font-semibold text-ink" : "text-muted-foreground hover:text-ink",
            )}
          >
            {on && (
              <motion.span
                layoutId="docs-active"
                aria-hidden
                className="absolute inset-y-1.5 start-0 w-[3px] rounded-full"
                style={{ background: "linear-gradient(180deg, var(--op-sky), var(--op-mint), var(--op-coral))" }}
                transition={reduce ? { duration: 0 } : { duration: 0.45, ease }}
              />
            )}
            {i.title}
          </Link>
        );
      })}
    </div>
  );

  return (
    <nav aria-label="Components" className="grid gap-6 pt-3">
      {section("Getting started", all.slice(0, 1))}
      {groups.map((g) => section(g, all.filter((i) => i.group === g)))}
    </nav>
  );
}
