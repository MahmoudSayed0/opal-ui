import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { initials, type Tone } from "@/lib/format";
import { PageTitle } from "./page-title";

const toneClass: Record<Tone, string> = {
  brand: "bg-brand-soft text-accent-foreground",
  success: "bg-success-soft text-success",
  warning: "bg-warning-soft text-warning",
  danger: "bg-danger-soft text-danger",
  info: "bg-info-soft text-info",
  neutral: "bg-neutral-soft text-muted-foreground",
};

const dotClass: Record<Tone, string> = {
  brand: "bg-brand",
  success: "bg-success",
  warning: "bg-warning",
  danger: "bg-danger",
  info: "bg-info",
  neutral: "bg-muted-foreground/60",
};

/** Status label with a dot: meaning never relies on color alone. */
export function Pill({
  tone,
  children,
  className,
}: {
  tone: Tone;
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex h-6 shrink-0 items-center gap-1.5 rounded-full px-2 caption-4 whitespace-nowrap",
        toneClass[tone],
        className,
      )}
    >
      <span aria-hidden className={cn("size-1.5 rounded-full", dotClass[tone])} />
      {children}
    </span>
  );
}

export function PageHeader({
  title,
  description,
  actions,
}: {
  title: string;
  description?: string;
  actions?: ReactNode;
}) {
  return (
    <div className="mb-1 flex min-h-12 flex-wrap items-center gap-x-[clamp(20px,2.4vw,36px)] gap-y-3">
      <div className="flex min-w-0 flex-col gap-1">
        <PageTitle text={title} />
        {description && <p className="caption-2 max-w-2xl text-muted-foreground">{description}</p>}
      </div>
      {actions && <div className="ms-auto flex flex-wrap items-center gap-2">{actions}</div>}
    </div>
  );
}

export function Panel({
  title,
  description,
  action,
  children,
  className,
  bodyClassName,
}: {
  title?: ReactNode;
  description?: ReactNode;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
  bodyClassName?: string;
}) {
  return (
    <section className={cn("pane rise-in", className)}>
      {(title || action) && (
        <header className="flex min-h-8 items-start justify-between gap-4 px-5 pt-5">
          <div className="flex flex-col gap-1">
            {title && <h2 className="text-[15px] font-semibold">{title}</h2>}
            {description && (
              <p className="caption-2 text-faint">{description}</p>
            )}
          </div>
          {action}
        </header>
      )}
      <div className={cn("p-5", bodyClassName)}>{children}</div>
    </section>
  );
}

export function EmptyState({
  icon,
  title,
  description,
  action,
}: {
  icon: ReactNode;
  title: string;
  description: string;
  action?: ReactNode;
}) {
  return (
    <div className="flex flex-col items-center gap-3 px-6 py-12 text-center">
      <span className="well grid size-12 place-items-center rounded-2xl text-muted-foreground">
        {icon}
      </span>
      <div className="flex max-w-sm flex-col gap-1">
        <p className="font-semibold">{title}</p>
        <p className="caption-2 text-faint">{description}</p>
      </div>
      {action}
    </div>
  );
}

export function PersonAvatar({
  name,
  size = "md",
}: {
  name: string;
  size?: "sm" | "md" | "lg";
}) {
  const hash = [...name].reduce((a, c) => a + c.charCodeAt(0), 0);
  return (
    <span
      aria-hidden
      className={cn(
        "av",
        size === "sm" && "size-7 text-[11px]",
        size === "md" && "size-9 text-xs",
        size === "lg" && "size-14 text-base",
      )}
      style={{ ["--h" as string]: String((hash * 47) % 360) }}
    >
      {initials(name)}
    </span>
  );
}

/** Status as a coloured dot and a label, used in tables. */
export function StatusDot({ tone, children }: { tone: Tone; children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1.5 whitespace-nowrap text-[12.5px] font-semibold">
      <span aria-hidden className={cn("size-2 rounded-full", dotClass[tone])} />
      {children}
    </span>
  );
}

export function Rating({
  value,
  count,
  newLabel,
}: {
  value: number;
  count: number;
  newLabel: string;
}) {
  if (count === 0) {
    return <Pill tone="brand">{newLabel}</Pill>;
  }
  return (
    <span className="inline-flex items-center gap-1 caption-1">
      <svg viewBox="0 0 24 24" aria-hidden className="size-4 fill-[var(--op-c5)]">
        <path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6L2.5 9.4l6.6-.8z" />
      </svg>
      <span className="num">{value.toFixed(1)}</span>
      <span className="caption-5 text-muted-foreground">
        (<span className="num">{count}</span>)
      </span>
    </span>
  );
}

export function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-1">
      <dt className="caption-4 text-muted-foreground">{label}</dt>
      <dd className="body-5 text-ink">{children}</dd>
    </div>
  );
}
