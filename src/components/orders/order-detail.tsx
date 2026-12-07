"use client";

import {
  Bell,
  CheckCircle,
  Clock,
  MapPin,
  Package,
  Phone,
  Prohibit,
  Star,
  User,
} from "@phosphor-icons/react";
import { Sheet, SheetContent, SheetDescription, SheetTitle } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Field, Pill, PersonAvatar, Rating } from "@/components/admin/primitives";
import { categoryName, placeName, providerById } from "@/lib/mock-data";
import {
  formatDateTime,
  formatMoney,
  formatTime,
  offerTone,
  orderTone,
  timeAgo,
} from "@/lib/format";
import { useI18n } from "@/lib/i18n/client";
import type { Order } from "@/lib/types";
import { cn } from "@/lib/utils";

export function OrderDetail({
  order,
  onClose,
  onCancel,
  onResolveCancellation,
  onNudge,
}: {
  order: Order | null;
  onClose: () => void;
  onCancel: (o: Order) => void;
  onResolveCancellation: (o: Order, approve: boolean) => void;
  onNudge: (o: Order) => void;
}) {
  const { t, locale } = useI18n();
  const d = t.orders;
  const provider = order ? providerById(order.providerId) : null;
  const preferred = order ? providerById(order.preferredProviderId) : null;
  const live = order && !["completed", "cancelled", "expired"].includes(order.status);
  const offers = order
    ? [...order.offers].sort((a, b) =>
        a.status === "accepted" ? -1 : b.status === "accepted" ? 1 : a.price - b.price,
      )
    : [];

  const eventLabel = (o: Order, e: Order["timeline"][number]) => {
    if (e.status === "offer") {
      const f = o.offers.find((x) => x.id === e.offerId);
      const p = providerById(f?.providerId ?? null);
      return t.status.offerEvent(p?.name ?? "", formatMoney(f?.price ?? 0, locale));
    }
    return t.status.timeline[e.status];
  };

  return (
    <Sheet open={!!order} onOpenChange={(open) => !open && onClose()}>
      <SheetContent
        side={locale === "ar" ? "left" : "right"}
        className="w-full gap-0 overflow-y-auto p-0 data-[side=left]:sm:max-w-xl data-[side=right]:sm:max-w-xl"
      >
        {order && (
          <>
            <div className="sticky top-0 z-10 flex flex-col gap-2 border-b bg-float/95 px-[22px] pb-4 pt-5 backdrop-blur">
              <div className="flex items-center gap-2 pe-10">
                <span className="num caption-3 text-muted-foreground">{order.code}</span>
                <Pill tone={orderTone[order.status]}>{t.status.order[order.status]}</Pill>
              </div>
              <SheetTitle className="heading-6 text-ink">
                {categoryName(order.categoryId, locale)} · {placeName(order.area, locale)}
              </SheetTitle>
              <SheetDescription className="caption-2 text-muted-foreground">
                {d.publishedAt(timeAgo(order.createdAt, locale), formatDateTime(order.createdAt, locale))}
              </SheetDescription>
            </div>

            <div className="flex flex-col gap-6 p-6">
              {order.cancellation?.status === "pending" && (
                <div className="flex flex-col gap-3 rounded-[16px] bg-warning-soft p-4">
                  <div className="flex items-start gap-3">
                    <Prohibit className="mt-0.5 size-5 shrink-0 text-warning" />
                    <div className="flex flex-col gap-1">
                      <p className="body-4 text-ink">{d.cancelRequestFrom(order.cancellation.requestedBy)}</p>
                      <p className="body-6 text-foreground/80" dir="auto">
                        “{order.cancellation.reason}”
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <Button size="sm" onClick={() => onResolveCancellation(order, true)}>
                      {d.approveCancel}
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => onResolveCancellation(order, false)}>
                      {d.rejectCancel}
                    </Button>
                  </div>
                </div>
              )}

              <section className="flex flex-col gap-3">
                <h3 className="title-4 text-muted-foreground">{d.problem}</h3>
                <p className="body-3 text-ink" dir="auto">
                  {order.problem}
                </p>
                <div className="flex flex-wrap gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full well px-3 py-1 caption-4">
                    <Clock className="size-3.5" />
                    <bdi>{order.scheduledDate} · {order.scheduledTime}</bdi>
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full well px-3 py-1 caption-4">
                    <MapPin className="size-3.5" />
                    {placeName(order.area, locale)}, {placeName(order.governorate, locale)}
                  </span>
                </div>
              </section>

              <dl className="grid grid-cols-1 gap-4 rounded-[16px] well p-4 sm:grid-cols-2">
                <Field label={d.customer}>
                  <span className="inline-flex items-center gap-1.5">
                    <User className="size-4 text-muted-foreground" />
                    {order.customerName}
                  </span>
                </Field>
                <Field label={d.customerPhone}>
                  <a
                    href={`tel:${order.customerPhone}`}
                    dir="ltr"
                    className="num inline-flex items-center gap-1.5 text-primary hover:underline"
                  >
                    <Phone className="size-4" />
                    {order.customerPhone}
                  </a>
                </Field>
                <Field label={d.assigned}>
                  {provider ? provider.name : <span className="text-muted-foreground">{d.notAssigned}</span>}
                </Field>
                <Field label={d.agreedPrice}>
                  {order.agreedPrice ? (
                    <span className="num">{formatMoney(order.agreedPrice, locale)}</span>
                  ) : (
                    <span className="text-muted-foreground">—</span>
                  )}
                </Field>
                {preferred && (
                  <div className="sm:col-span-2">
                    <Field label={d.preferred}>
                      <span className="inline-flex items-center gap-1.5">
                        <Star weight="fill" className="size-4 text-[#f5a524]" />
                        {d.preferredNote(preferred.name)}
                      </span>
                    </Field>
                  </div>
                )}
              </dl>

              <section className="flex flex-col gap-3">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="title-4 text-muted-foreground">
                    {d.offers} (<span className="num">{order.offers.length}</span>)
                  </h3>
                  {order.status === "awaiting_offers" && (
                    <span className="caption-5 text-muted-foreground">
                      {d.closesAt(formatDateTime(order.offersCloseAt, locale))}
                    </span>
                  )}
                </div>

                {offers.length === 0 ? (
                  <div className="well flex flex-col items-center gap-3 rounded-[16px] p-6 text-center">
                    <Package className="size-6 text-muted-foreground" />
                    <p className="body-6 text-muted-foreground">{d.noOffersYet}</p>
                    {order.status === "awaiting_offers" && (
                      <Button size="sm" variant="outline" onClick={() => onNudge(order)}>
                        <Bell className="size-4" />
                        {d.nudge}
                      </Button>
                    )}
                  </div>
                ) : (
                  <ul className="flex flex-col gap-2">
                    {offers.map((f) => {
                      const p = providerById(f.providerId);
                      const eta = d.eta(f.etaMinutes);
                      return (
                        <li
                          key={f.id}
                          className={cn(
                            "flex flex-col gap-3 rounded-[16px] bg-glass-2 p-4 shadow-[inset_0_0_0_1px_var(--cb-line)]",
                            f.status === "accepted" && "bg-success-soft shadow-[inset_0_0_0_1.5px_var(--cb-up)]",
                            (f.status === "withdrawn" || f.status === "declined") && "opacity-70",
                          )}
                        >
                          <div className="flex items-center gap-3">
                            <PersonAvatar name={p?.name ?? "?"} size="sm" />
                            <div className="min-w-0 flex-1">
                              <p className="body-5 truncate text-ink">{p?.name}</p>
                              {p && <Rating value={p.rating} count={p.reviewsCount} newLabel={t.common.newBadge} />}
                            </div>
                            <div className="flex flex-col items-end gap-1">
                              <span className="num title-2 text-ink">{formatMoney(f.price, locale)}</span>
                              <Pill tone={offerTone[f.status]}>{t.status.offer[f.status]}</Pill>
                            </div>
                          </div>
                          <p className="body-6 text-foreground/80" dir="auto">
                            {f.note}
                          </p>
                          <div className="flex flex-wrap gap-x-4 gap-y-1 caption-5 text-muted-foreground">
                            <span>
                              {eta.before}
                              <span className="num">{eta.value}</span>
                              {eta.after}
                            </span>
                            <span>{f.includesMaterials ? d.withMaterials : d.withoutMaterials}</span>
                            <span className="num">{formatTime(f.createdAt, locale)}</span>
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </section>

              <section className="flex flex-col gap-3">
                <h3 className="title-4 text-muted-foreground">{d.timeline}</h3>
                <ol className="flex flex-col">
                  {order.timeline.map((e, i) => {
                    const last = i === order.timeline.length - 1;
                    return (
                      <li key={i} className="flex gap-3">
                        <div className="flex flex-col items-center">
                          <span
                            className={cn(
                              "mt-1 grid size-5 place-items-center rounded-full",
                              e.status === "cancelled"
                                ? "bg-danger-soft text-danger"
                                : e.status === "offer"
                                  ? "bg-muted text-muted-foreground"
                                  : "bg-brand-soft text-accent-foreground",
                            )}
                          >
                            <CheckCircle weight="fill" className="size-3.5" />
                          </span>
                          {!last && <span className="my-1 w-px flex-1 bg-border" />}
                        </div>
                        <div className={cn("flex flex-1 items-start justify-between gap-3", !last && "pb-4")}>
                          <p className={cn(e.status === "offer" ? "body-6" : "body-5", "text-ink")}>
                            {eventLabel(order, e)}
                          </p>
                          <span className="num caption-5 shrink-0 text-muted-foreground">
                            {formatDateTime(e.at, locale)}
                          </span>
                        </div>
                      </li>
                    );
                  })}
                </ol>
              </section>

              {live && (
                <div className="flex flex-col gap-2 rounded-[16px] bg-glass-2 p-4 shadow-[inset_0_0_0_1px_var(--cb-line)]">
                  <p className="title-4 text-ink">{d.adminActions}</p>
                  <p className="caption-2 text-muted-foreground">{d.adminActionsHint}</p>
                  <div>
                    <Button variant="destructive" size="sm" onClick={() => onCancel(order)}>
                      <Prohibit className="size-4" />
                      {d.cancelOrder}
                    </Button>
                  </div>
                </div>
              )}
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
