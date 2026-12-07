import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** What a list shows when there is nothing in it: an icon, one line, one hint, an optional action. */
export function EmptyState({
  icon,
  title,
  description,
  action,
  className,
}: {
  icon: ReactNode;
  title: string;
  description?: string;
  action?: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col items-center gap-3 px-6 py-12 text-center", className)}>
      <span className="well grid size-12 place-items-center rounded-2xl text-muted-foreground">{icon}</span>
      <div className="flex max-w-sm flex-col gap-1">
        <p className="font-semibold">{title}</p>
        {description && <p className="text-sm text-faint">{description}</p>}
      </div>
      {action}
    </div>
  );
}
