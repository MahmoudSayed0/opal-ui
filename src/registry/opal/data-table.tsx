"use client";

import { useMemo, useState, type ReactNode } from "react";
import { CaretUp } from "@phosphor-icons/react";
import { cn } from "@/lib/utils";

export interface Column<T> {
  key: string;
  header: string;
  /** What the cell shows. Defaults to `row[key]`. */
  cell?: (row: T) => ReactNode;
  /** Value used for sorting. Leave out to make the column unsortable. */
  sort?: (row: T) => string | number;
  align?: "start" | "end";
  className?: string;
}

/** A clean table with sortable columns, row hover and an empty message. */
export function DataTable<T extends { id: string }>({
  rows,
  columns,
  empty = "Nothing here yet.",
  onRowClick,
}: {
  rows: T[];
  columns: Column<T>[];
  empty?: ReactNode;
  onRowClick?: (row: T) => void;
}) {
  const [sort, setSort] = useState<{ key: string; dir: 1 | -1 } | null>(null);
  const sorted = useMemo(() => {
    const col = sort && columns.find((c) => c.key === sort.key);
    if (!col?.sort || !sort) return rows;
    const get = col.sort;
    return [...rows].sort((a, b) => (get(a) > get(b) ? 1 : get(a) < get(b) ? -1 : 0) * sort.dir);
  }, [rows, columns, sort]);

  return (
    <div className="thin-scroll overflow-x-auto">
      <table className="w-full min-w-[560px] border-separate border-spacing-0 text-sm">
        <thead>
          <tr>
            {columns.map((c) => {
              const on = sort?.key === c.key;
              return (
                <th
                  key={c.key}
                  scope="col"
                  aria-sort={on ? (sort!.dir === 1 ? "ascending" : "descending") : undefined}
                  className={cn("border-b border-line-2 px-3 pb-2.5 text-start text-xs font-semibold text-faint", c.align === "end" && "text-end", c.className)}
                >
                  {c.sort ? (
                    <button
                      type="button"
                      onClick={() => setSort((s) => (s?.key === c.key ? { key: c.key, dir: s.dir === 1 ? -1 : 1 } : { key: c.key, dir: 1 }))}
                      className={cn("inline-flex items-center gap-1 rounded-md transition-colors hover:text-ink", on && "text-ink")}
                    >
                      {c.header}
                      <CaretUp weight="bold" className={cn("size-3 transition-transform duration-300", !on && "opacity-30", on && sort!.dir === -1 && "rotate-180")} />
                    </button>
                  ) : (
                    c.header
                  )}
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody>
          {sorted.length === 0 ? (
            <tr>
              <td colSpan={columns.length} className="px-3 py-10 text-center text-muted-foreground">{empty}</td>
            </tr>
          ) : (
            sorted.map((row) => (
              <tr
                key={row.id}
                onClick={onRowClick ? () => onRowClick(row) : undefined}
                className={cn("transition-colors duration-200 hover:bg-well [&:last-child>td]:border-b-0", onRowClick && "cursor-pointer")}
              >
                {columns.map((c) => (
                  <td key={c.key} className={cn("border-b border-line px-3 py-3 first:rounded-s-[12px] last:rounded-e-[12px]", c.align === "end" && "text-end tabular-nums", c.className)}>
                    {c.cell ? c.cell(row) : String((row as Record<string, unknown>)[c.key] ?? "")}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
