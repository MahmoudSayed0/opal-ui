import { cn } from "@/lib/utils";

const STAR = "M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6L2.5 9.4l6.6-.8z";

/** Five stars filled to the value (halves included), with an optional review count. */
export function Rating({ value, count, className }: { value: number; count?: number; className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-1.5 text-sm", className)} aria-label={`${value.toFixed(1)} out of 5${count !== undefined ? `, ${count} reviews` : ""}`}>
      <span className="relative inline-flex" aria-hidden>
        <span className="flex gap-0.5">
          {Array.from({ length: 5 }, (_, i) => (
            <svg key={i} viewBox="0 0 24 24" className="size-4 fill-[var(--op-well)]"><path d={STAR} /></svg>
          ))}
        </span>
        <span className="absolute inset-0 flex gap-0.5 overflow-hidden" style={{ width: `${(Math.max(0, Math.min(5, value)) / 5) * 100}%` }}>
          {Array.from({ length: 5 }, (_, i) => (
            <svg key={i} viewBox="0 0 24 24" className="size-4 flex-none fill-[var(--op-c5)]"><path d={STAR} /></svg>
          ))}
        </span>
      </span>
      <b className="font-semibold tabular-nums">{value.toFixed(1)}</b>
      {count !== undefined && <span className="text-muted-foreground tabular-nums">({count})</span>}
    </span>
  );
}
