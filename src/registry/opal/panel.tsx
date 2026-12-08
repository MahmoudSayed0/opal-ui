import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** A glass card with an optional title, description and action in its header. */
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
    <section className={cn("pane", className)}>
      {(title || action) && (
        <header className="flex min-h-8 items-start justify-between gap-4 px-5 pt-5">
          <div className="grid gap-1">
            {title && <h2 className="text-[15px] font-semibold">{title}</h2>}
            {description && <p className="text-[12.5px] text-faint">{description}</p>}
          </div>
          {action}
        </header>
      )}
      <div className={cn("p-5", bodyClassName)}>{children}</div>
    </section>
  );
}
