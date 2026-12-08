"use client";

import { useEffect, useRef, useSyncExternalStore, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { X } from "@phosphor-icons/react";

const CALM = [0.22, 1, 0.36, 1] as const;
const noop = () => () => {};

/**
 * A glass panel that slides in from the side to show one record (a deal, an
 * order, a person) without leaving the list. Escape or the backdrop closes it.
 */
export function DetailDrawer({
  open,
  onClose,
  title,
  description,
  children,
  footer,
  side = "end",
}: {
  open: boolean;
  onClose: () => void;
  title: ReactNode;
  description?: ReactNode;
  children: ReactNode;
  footer?: ReactNode;
  side?: "start" | "end";
}) {
  const panel = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  // True only in the browser, so the portal never renders during server rendering.
  const mounted = useSyncExternalStore(noop, () => true, () => false);
  const fromRight = (side === "end") === (!mounted || document.documentElement.dir !== "rtl");

  useEffect(() => {
    if (!open) return;
    const prev = document.activeElement as HTMLElement | null;
    panel.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
      prev?.focus();
    };
  }, [open, onClose]);

  if (!mounted) return null;
  return createPortal(
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[60]" data-lenis-prevent>
          <motion.div
            className="absolute inset-0 bg-[rgba(12,10,24,.35)] backdrop-blur-[3px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={onClose}
          />
          <motion.div
            ref={panel}
            role="dialog"
            aria-modal="true"
            aria-label={typeof title === "string" ? title : undefined}
            tabIndex={-1}
            className={`float absolute inset-y-2 flex w-[min(460px,calc(100vw-16px))] flex-col overflow-hidden rounded-[26px] text-ink outline-none ${fromRight ? "right-2" : "left-2"}`}
            initial={reduce ? { opacity: 0 } : { x: fromRight ? "105%" : "-105%" }}
            animate={reduce ? { opacity: 1 } : { x: 0 }}
            exit={reduce ? { opacity: 0 } : { x: fromRight ? "105%" : "-105%" }}
            transition={{ duration: 0.5, ease: CALM }}
          >
            <header className="flex items-start justify-between gap-4 border-b border-line px-6 pb-4 pt-5">
              <div className="grid gap-1">
                <h2 className="text-xl font-semibold tracking-[-0.02em]">{title}</h2>
                {description && <p className="text-sm text-muted-foreground">{description}</p>}
              </div>
              <button type="button" onClick={onClose} aria-label="Close" className="grid size-9 flex-none place-items-center rounded-full transition-colors hover:bg-well">
                <X className="size-4" weight="bold" />
              </button>
            </header>
            <div className="thin-scroll flex-1 overflow-y-auto px-6 py-5">{children}</div>
            {footer && <footer className="flex flex-wrap justify-end gap-2 border-t border-line px-6 py-4">{footer}</footer>}
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
