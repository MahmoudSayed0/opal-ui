"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Bug, Lightbulb, PencilSimple } from "@phosphor-icons/react";
import { cn } from "@/lib/utils";

/** Right rail on component pages: section links that follow the scroll, plus GitHub contribute links. */
export function OnThisPage({
  sections,
  issueUrl,
  featureUrl,
  editUrl,
}: {
  sections: { id: string; label: string }[];
  issueUrl: string;
  featureUrl: string;
  editUrl: string;
}) {
  const [active, setActive] = useState(sections[0]?.id);
  const reduce = useReducedMotion();
  useEffect(() => {
    const ids = sections.map((x) => x.id);
    let raf = 0;
    // The active section is the last one whose top has passed a line under the
    // header. At the very bottom of the page the last section wins, so short
    // final sections still get selected; scrolling back up reselects earlier ones.
    const update = () => {
      raf = 0;
      const line = 140;
      let current = ids[0];
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top - line <= 0) current = id;
      }
      if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) current = ids[ids.length - 1];
      setActive(current);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    return () => {
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [sections]);

  const ext = "inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors duration-300 hover:text-ink";
  return (
    <div className="grid gap-8 text-sm">
      <nav aria-label="On this page" className="grid gap-3">
        <p className="font-semibold">On this page</p>
        <ul className="grid gap-2.5 border-s border-line-2 ps-4">
          {sections.map((s) => (
            <li key={s.id} className="relative">
              {active === s.id && (
                <motion.span
                  layoutId="toc-line"
                  aria-hidden
                  className="absolute -start-[17px] inset-y-0.5 w-[2px] rounded-full"
                  style={{ background: "linear-gradient(180deg, var(--op-sky), var(--op-mint), var(--op-coral))" }}
                  transition={reduce ? { duration: 0 } : { duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                />
              )}
              <a
                href={`#${s.id}`}
                onClick={() => setActive(s.id)}
                className={cn("transition-colors duration-300", active === s.id ? "font-semibold text-ink" : "text-muted-foreground hover:text-ink")}
              >
                {s.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <div className="grid gap-3">
        <p className="font-semibold">Contribute</p>
        <a href={issueUrl} target="_blank" rel="noreferrer" className={ext}>
          <Bug className="size-4" />
          Report an issue
        </a>
        <a href={featureUrl} target="_blank" rel="noreferrer" className={ext}>
          <Lightbulb className="size-4" />
          Request a feature
        </a>
        <a href={editUrl} target="_blank" rel="noreferrer" className={ext}>
          <PencilSimple className="size-4" />
          Edit this page
        </a>
      </div>
    </div>
  );
}
