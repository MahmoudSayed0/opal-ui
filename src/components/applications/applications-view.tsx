"use client";

import { useMemo, useState } from "react";
import { Briefcase, Check, MapPin, Phone, Tag, UserPlus, X, Image as ImageIcon } from "@phosphor-icons/react";
import { toast } from "sonner";
import { ConfirmDialog, type ConfirmOptions } from "@/components/admin/confirm-dialog";
import { EmptyState, Field, PersonAvatar, Pill } from "@/components/admin/primitives";
import { Segmented } from "@/components/admin/segmented";
import { Button } from "@/components/ui/button";
import { applications as seed, categoryName, placeName } from "@/lib/mock-data";
import { applicationTone, timeAgo } from "@/lib/format";
import { useI18n } from "@/lib/i18n/client";
import type { Application, ApplicationStatus } from "@/lib/types";
import { cn } from "@/lib/utils";

const MONTHS = [1, 3, 6, 12];

export function ApplicationsView() {
  const { t, locale } = useI18n();
  const d = t.applications;
  const [items, setItems] = useState<Application[]>(seed);
  const [tab, setTab] = useState<ApplicationStatus>("pending");
  const [selectedId, setSelectedId] = useState<string | null>(
    seed.find((a) => a.status === "pending")?.id ?? null,
  );
  const [months, setMonths] = useState(1);
  const [confirm, setConfirm] = useState<ConfirmOptions | null>(null);

  const list = useMemo(() => items.filter((a) => a.status === tab), [items, tab]);
  const selected = list.find((a) => a.id === selectedId) ?? list[0] ?? null;
  const count = (s: ApplicationStatus) => items.filter((a) => a.status === s).length;

  const decide = (a: Application, status: ApplicationStatus, note = "") => {
    setItems((prev) => prev.map((x) => (x.id === a.id ? { ...x, status, reviewNote: note } : x)));
    const next = items.find((x) => x.status === "pending" && x.id !== a.id);
    setSelectedId(next?.id ?? null);
  };

  const approve = (a: Application) =>
    setConfirm({
      title: d.approveTitle(a.name),
      description: d.approveDescription(d.monthsOption(months)),
      confirmLabel: d.approve,
      onConfirm: () => {
        decide(a, "approved");
        toast.success(d.toastApproved(a.name));
      },
    });

  const reject = (a: Application) =>
    setConfirm({
      title: d.rejectTitle(a.name),
      description: d.rejectDescription,
      confirmLabel: d.reject,
      tone: "danger",
      reasonLabel: d.rejectReason,
      reasonPlaceholder: d.rejectPlaceholder,
      onConfirm: (reason) => {
        decide(a, "rejected", reason);
        toast.success(d.toastRejected(a.name));
      },
    });

  return (
    <>
      <Segmented
        label={d.filterLabel}
        value={tab}
        onChange={(v) => {
          setTab(v);
          setSelectedId(null);
        }}
        segments={(["pending", "approved", "rejected"] as const).map((s) => ({
          value: s,
          label: t.status.application[s],
          count: count(s),
        }))}
      />

      {list.length === 0 ? (
        <section className="pane rise-in">
          <EmptyState icon={<UserPlus className="size-6" />} title={d.emptyTitle} description={d.emptyDescription} />
        </section>
      ) : (
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-5">
          <ul className="flex flex-col gap-2 lg:col-span-2" aria-label={d.title}>
            {list.map((a) => {
              const active = selected?.id === a.id;
              return (
                <li key={a.id}>
                  <button
                    type="button"
                    onClick={() => setSelectedId(a.id)}
                    aria-current={active ? "true" : undefined}
                    className={cn(
                      "press flex w-full items-center gap-3 pane rise-in p-4 text-start outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
                      active ? "bg-glass-3 shadow-[inset_0_0_0_1.5px_var(--op-text)]" : "hover:bg-glass-3",
                    )}
                  >
                    <PersonAvatar name={a.name} />
                    <div className="min-w-0 flex-1">
                      <p className="body-4 truncate text-ink">{a.name}</p>
                      <p className="caption-5 truncate text-muted-foreground">
                        {categoryName(a.categoryId, locale)} · {placeName(a.area, locale)}
                      </p>
                    </div>
                    <span className="caption-5 shrink-0 text-muted-foreground">
                      {timeAgo(a.submittedAt, locale)}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>

          {selected ? (
            <section className="flex flex-col gap-6 pane rise-in p-6 lg:col-span-3">
              <div className="flex items-start gap-4">
                <PersonAvatar name={selected.name} size="lg" />
                <div className="flex min-w-0 flex-1 flex-col gap-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="heading-6 text-ink">{selected.name}</h2>
                    <Pill tone={applicationTone[selected.status]}>
                      {t.status.application[selected.status]}
                    </Pill>
                  </div>
                  <p className="caption-2 text-muted-foreground">
                    {d.submitted(timeAgo(selected.submittedAt, locale))} · {d.experience(selected.experienceYears)}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-5">
                <figure className="flex flex-col gap-2 sm:col-span-2">
                  <div className="grid aspect-[4/5] place-items-center well rounded-[16px]">
                    <div className="flex flex-col items-center gap-2 text-muted-foreground">
                      <ImageIcon className="size-8" />
                      <span className="caption-5">{d.photo}</span>
                    </div>
                  </div>
                  <figcaption className="caption-5 text-muted-foreground">{d.photoHint}</figcaption>
                </figure>

                <dl className="flex flex-col gap-4 sm:col-span-3">
                  <Field label={d.category}>
                    <span className="inline-flex items-center gap-1.5">
                      <Tag className="size-4 text-muted-foreground" />
                      {categoryName(selected.categoryId, locale)}
                    </span>
                  </Field>
                  <Field label={d.location}>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="size-4 text-muted-foreground" />
                      {placeName(selected.area, locale)}, {placeName(selected.governorate, locale)}
                    </span>
                  </Field>
                  <Field label={d.phone}>
                    <a href={`tel:${selected.phone}`} dir="ltr" className="num inline-flex items-center gap-1.5 text-primary hover:underline">
                      <Phone className="size-4" />
                      {selected.phone}
                    </a>
                  </Field>
                  <Field label={d.bio}>
                    <span className="inline-flex items-start gap-1.5">
                      <Briefcase className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
                      <span className="body-6" dir="auto">{selected.bio}</span>
                    </span>
                  </Field>
                  {selected.status === "rejected" && selected.reviewNote && (
                    <Field label={d.reviewNote}>
                      <span className="body-6 text-danger" dir="auto">{selected.reviewNote}</span>
                    </Field>
                  )}
                </dl>
              </div>

              {selected.status === "pending" && (
                <div className="flex flex-col gap-4 rounded-[16px] well p-4">
                  <div className="flex flex-col gap-2">
                    <p className="title-4 text-ink">{d.months}</p>
                    <div role="radiogroup" aria-label={d.months} className="flex flex-wrap gap-2">
                      {MONTHS.map((m) => (
                        <button
                          key={m}
                          type="button"
                          role="radio"
                          aria-checked={months === m}
                          onClick={() => setMonths(m)}
                          className={cn(
                            "press h-8 rounded-full px-[13px] text-[12.5px] font-semibold",
                            months === m ? "bg-pill text-on-pill" : "bg-glass-2 shadow-[inset_0_0_0_1px_var(--op-line)] hover:bg-glass-3",
                          )}
                        >
                          {d.monthsOption(m)}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <Button onClick={() => approve(selected)}>
                      <Check className="size-4" />
                      {d.approve}
                    </Button>
                    <Button variant="destructive" onClick={() => reject(selected)}>
                      <X className="size-4" />
                      {d.reject}
                    </Button>
                  </div>
                </div>
              )}
            </section>
          ) : (
            <section className="well grid place-items-center rounded-[22px] p-12 lg:col-span-3">
              <p className="body-6 text-muted-foreground">{d.selectHint}</p>
            </section>
          )}
        </div>
      )}

      <ConfirmDialog options={confirm} onClose={() => setConfirm(null)} />
    </>
  );
}
