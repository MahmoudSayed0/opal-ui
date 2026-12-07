import type { ReactNode } from "react";
import type { Icon } from "@phosphor-icons/react";
import { cn } from "@/lib/utils";

export type StatusTone = "brand" | "success" | "warning" | "danger" | "info" | "neutral";

const soft: Record<StatusTone, string> = {
  brand: "bg-brand-soft text-accent-foreground",
  success: "bg-success-soft text-success",
  warning: "bg-warning-soft text-warning",
  danger: "bg-danger-soft text-danger",
  info: "bg-info-soft text-info",
  neutral: "bg-neutral-soft text-muted-foreground",
};
const dot: Record<StatusTone, string> = {
  brand: "bg-brand",
  success: "bg-success",
  warning: "bg-warning",
  danger: "bg-danger",
  info: "bg-info",
  neutral: "bg-muted-foreground/60",
};

/** A tinted status label with a dot or an icon, so meaning never relies on colour alone. */
export function StatusPill({ tone, icon: I, children, className }: { tone: StatusTone; icon?: Icon; children: ReactNode; className?: string }) {
  return (
    <span className={cn("inline-flex h-6 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-2 text-xs font-medium", soft[tone], className)}>
      {I ? <I weight="bold" aria-hidden className="size-3.5 shrink-0" /> : <span aria-hidden className={cn("size-1.5 rounded-full", dot[tone])} />}
      {children}
    </span>
  );
}

/** A status for tables: an icon in a tinted circle (or a dot) and a label. */
export function StatusDot({ tone, icon: I, children }: { tone: StatusTone; icon?: Icon; children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 whitespace-nowrap text-[12.5px] font-semibold">
      {I ? (
        <span aria-hidden className={cn("grid size-6 shrink-0 place-items-center rounded-full", soft[tone])}>
          <I weight="bold" className="size-3.5" />
        </span>
      ) : (
        <span aria-hidden className={cn("size-2 rounded-full", dot[tone])} />
      )}
      {children}
    </span>
  );
}
