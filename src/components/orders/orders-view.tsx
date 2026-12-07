"use client";

import { useMemo, useState } from "react";
import { ClipboardText, Prohibit, Star } from "@phosphor-icons/react";
import { toast } from "sonner";
import { ConfirmDialog, type ConfirmOptions } from "@/components/admin/confirm-dialog";
import { EmptyState, Pill, StatusDot } from "@/components/admin/primitives";
import { SearchInput, SelectInput } from "@/components/admin/search-input";
import { Segmented } from "@/components/admin/segmented";
import { Button } from "@/components/ui/button";
import { categories, categoryName, NOW, orders as seedOrders, placeName, providerById } from "@/lib/mock-data";
import { formatMoney, orderTone, timeAgo } from "@/lib/format";
import { useI18n } from "@/lib/i18n/client";
import type { Order } from "@/lib/types";
import { OrderDetail } from "./order-detail";

export type OrderFilter =
  | "all"
  | "open"
  | "no_offers"
  | "active"
  | "cancellation"
  | "done"
  | "closed";

const matchers: Record<OrderFilter, (o: Order) => boolean> = {
  all: () => true,
  open: (o) => o.status === "awaiting_offers",
  no_offers: (o) => o.status === "awaiting_offers" && o.offers.length === 0,
  active: (o) => ["accepted", "on_the_way", "in_progress", "sent"].includes(o.status),
  cancellation: (o) => o.cancellation?.status === "pending",
  done: (o) => o.status === "completed",
  closed: (o) => o.status === "cancelled" || o.status === "expired",
};

export function OrdersView({
  initialFilter,
  initialId,
}: {
  initialFilter: OrderFilter;
  initialId: string | null;
}) {
  const { t, locale } = useI18n();
  const d = t.orders;
  const [items, setItems] = useState<Order[]>(seedOrders);
  const [filter, setFilter] = useState<OrderFilter>(initialFilter);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [selectedId, setSelectedId] = useState<string | null>(initialId);
  const [confirm, setConfirm] = useState<ConfirmOptions | null>(null);

  const selected = items.find((o) => o.id === selectedId) ?? null;

  const counts = useMemo(() => {
    const c = {} as Record<OrderFilter, number>;
    (Object.keys(matchers) as OrderFilter[]).forEach((k) => {
      c[k] = items.filter(matchers[k]).length;
    });
    return c;
  }, [items]);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter(
      (o) =>
        matchers[filter](o) &&
        (category === "all" || o.categoryId === category) &&
        (!q ||
          o.code.toLowerCase().includes(q) ||
          o.customerName.includes(q) ||
          o.area.includes(q) ||
          placeName(o.area, "en").toLowerCase().includes(q)),
    );
  }, [items, filter, category, query]);

  const update = (id: string, patch: (o: Order) => Order) =>
    setItems((prev) => prev.map((o) => (o.id === id ? patch(o) : o)));

  const cancelOrder = (o: Order) =>
    setConfirm({
      title: d.cancelTitle(o.code),
      description: d.cancelDescription,
      confirmLabel: d.cancelOrder,
      tone: "danger",
      reasonLabel: d.cancelReason,
      reasonPlaceholder: d.cancelReasonPlaceholder,
      onConfirm: (reason) => {
        update(o.id, (x) => ({
          ...x,
          status: "cancelled",
          cancellation: { reason, status: "approved", requestedBy: "customer" },
          offers: x.offers.map((f) => (f.status === "active" ? { ...f, status: "declined" } : f)),
          timeline: [...x.timeline, { status: "cancelled", at: NOW.toISOString() }],
        }));
        toast.success(d.toastCancelled(o.code));
      },
    });

  const resolveCancellation = (o: Order, approve: boolean) => {
    update(o.id, (x) => ({
      ...x,
      status: approve ? "cancelled" : x.status,
      cancellation: x.cancellation && { ...x.cancellation, status: approve ? "approved" : "rejected" },
      timeline: approve ? [...x.timeline, { status: "cancelled", at: NOW.toISOString() }] : x.timeline,
    }));
    toast.success(approve ? d.toastCancelApproved(o.code) : d.toastCancelRejected(o.code));
  };

  const nudge = (o: Order) => toast.success(d.toastNudged(categoryName(o.categoryId, locale)));

  const segments = [
    { value: "all" as const, label: d.fAll, count: counts.all },
    { value: "open" as const, label: d.fOpen, count: counts.open },
    { value: "no_offers" as const, label: d.fNoOffers, count: counts.no_offers },
    { value: "active" as const, label: d.fActive, count: counts.active },
    { value: "cancellation" as const, label: d.fCancellation, count: counts.cancellation },
    { value: "done" as const, label: d.fDone, count: counts.done },
    { value: "closed" as const, label: d.fClosed, count: counts.closed },
  ];

  const flags = (o: Order) => (
    <>
      {o.cancellation?.status === "pending" && (
        <Pill tone="warning">
          <Prohibit className="size-3" />
          {d.cancelFlag}
        </Pill>
      )}
      {o.preferredProviderId && (
        <Pill tone="neutral">
          <Star weight="fill" className="size-3 text-[#f5a524]" />
          {d.preferredFlag}
        </Pill>
      )}
    </>
  );

  const providerCell = (o: Order) => {
    const p = providerById(o.providerId);
    if (!p) return <span className="caption-2 text-muted-foreground">{d.noProvider}</span>;
    return (
      <div className="flex flex-col">
        <span className="body-5 text-ink">{p.name}</span>
        {o.agreedPrice && (
          <span className="num caption-5 text-muted-foreground">{formatMoney(o.agreedPrice, locale)}</span>
        )}
      </div>
    );
  };

  return (
    <>
      <div className="flex flex-col gap-4">
        <Segmented label={d.filterLabel} value={filter} onChange={setFilter} segments={segments} />
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
          <SearchInput value={query} onChange={setQuery} placeholder={d.searchPlaceholder} label={t.common.search} />
          <SelectInput
            value={category}
            onChange={setCategory}
            label={d.allCategories}
            options={[
              { value: "all", label: d.allCategories },
              ...categories.map((c) => ({ value: c.id, label: locale === "en" ? c.nameEn : c.name })),
            ]}
          />
          <p className="caption-2 text-muted-foreground sm:ms-auto">{d.count(visible.length)}</p>
        </div>
      </div>

      <section className="overflow-hidden pane rise-in">
        {visible.length === 0 ? (
          <EmptyState
            icon={<ClipboardText className="size-6" />}
            title={t.common.noResults}
            description={t.common.noResultsHint}
            action={
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  setFilter("all");
                  setCategory("all");
                  setQuery("");
                }}
              >
                {t.common.clearFilters}
              </Button>
            }
          />
        ) : (
          <>
            {/* Desktop table */}
            <div className="hidden overflow-x-auto md:block">
              <table className="w-full min-w-[880px]">
                <thead className="bg-surface-2">
                  <tr className="caption-4 text-muted-foreground">
                    <th className="px-6 py-3 text-start font-medium">{d.colOrder}</th>
                    <th className="px-3 py-3 text-start font-medium">{d.colCustomer}</th>
                    <th className="px-3 py-3 text-start font-medium">{d.colArea}</th>
                    <th className="px-3 py-3 text-start font-medium">{d.colOffers}</th>
                    <th className="px-3 py-3 text-start font-medium">{d.colProvider}</th>
                    <th className="px-3 py-3 text-start font-medium">{d.colStatus}</th>
                    <th className="px-6 py-3 text-start font-medium">{d.colCreated}</th>
                  </tr>
                </thead>
                <tbody>
                  {visible.map((o) => (
                    <tr
                      key={o.id}
                      onClick={() => setSelectedId(o.id)}
                      className="row-hover cursor-pointer border-t"
                    >
                      <td className="max-w-80 px-6 py-4">
                        <button
                          type="button"
                          onClick={() => setSelectedId(o.id)}
                          className="flex flex-col items-start gap-1 text-start outline-none focus-visible:ring-3 focus-visible:ring-ring/50 rounded-md"
                        >
                          <span className="flex items-center gap-2">
                            <span className="num caption-3 text-muted-foreground">{o.code}</span>
                            <span className="body-4 text-ink">{categoryName(o.categoryId, locale)}</span>
                          </span>
                          <span className="caption-5 line-clamp-1 text-muted-foreground" dir="auto">
                            {o.problem}
                          </span>
                          <span className="flex flex-wrap gap-1 empty:hidden">{flags(o)}</span>
                        </button>
                      </td>
                      <td className="px-3 py-4 body-6">{o.customerName}</td>
                      <td className="px-3 py-4 body-6">{placeName(o.area, locale)}</td>
                      <td className="px-3 py-4">
                        <span
                          className={
                            o.offers.length === 0 && o.status === "awaiting_offers"
                              ? "num body-4 text-danger"
                              : "num body-6"
                          }
                        >
                          {o.offers.length}
                        </span>
                      </td>
                      <td className="px-3 py-4">{providerCell(o)}</td>
                      <td className="px-3 py-4">
                        <StatusDot tone={orderTone[o.status]}>{t.status.order[o.status]}</StatusDot>
                      </td>
                      <td className="px-6 py-4 caption-2 whitespace-nowrap text-muted-foreground">
                        {timeAgo(o.createdAt, locale)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile cards */}
            <ul className="flex flex-col md:hidden">
              {visible.map((o, i) => (
                <li key={o.id} className={i > 0 ? "border-t" : undefined}>
                  <button
                    type="button"
                    onClick={() => setSelectedId(o.id)}
                    className="flex w-full flex-col gap-2 p-4 text-start outline-none active:bg-muted/60 focus-visible:ring-3 focus-visible:ring-inset focus-visible:ring-ring/50"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="flex items-center gap-2">
                        <span className="num caption-3 text-muted-foreground">{o.code}</span>
                        <span className="body-4 text-ink">{categoryName(o.categoryId, locale)}</span>
                      </span>
                      <StatusDot tone={orderTone[o.status]}>{t.status.order[o.status]}</StatusDot>
                    </div>
                    <p className="caption-5 line-clamp-2 text-muted-foreground" dir="auto">
                      {o.problem}
                    </p>
                    <p className="caption-4 text-foreground/80">
                      {o.customerName} · {placeName(o.area, locale)} · {t.overview.offersCount(o.offers.length)} ·{" "}
                      {timeAgo(o.createdAt, locale)}
                    </p>
                    <span className="flex flex-wrap gap-1 empty:hidden">{flags(o)}</span>
                  </button>
                </li>
              ))}
            </ul>
          </>
        )}
      </section>

      <OrderDetail
        order={selected}
        onClose={() => setSelectedId(null)}
        onCancel={cancelOrder}
        onResolveCancellation={resolveCancellation}
        onNudge={nudge}
      />
      <ConfirmDialog options={confirm} onClose={() => setConfirm(null)} />
    </>
  );
}
