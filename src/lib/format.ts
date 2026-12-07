import { NOW } from "./mock-data";
import { dictionaries, type Locale } from "./i18n/dictionaries";
import type { ApplicationStatus, OfferStatus, OrderStatus } from "./types";

// Western digits in both languages: easier to scan in dense tables.
const intl = (locale: Locale) => (locale === "ar" ? "ar-EG-u-nu-latn" : "en-GB");
const TZ = "Africa/Cairo";

export const formatNumber = (n: number, locale: Locale) =>
  new Intl.NumberFormat(intl(locale)).format(n);

export const formatMoney = (n: number, locale: Locale) =>
  `${formatNumber(n, locale)} ${dictionaries[locale].common.egp}`;

export const formatPercent = (ratio: number, locale: Locale) =>
  `${new Intl.NumberFormat(intl(locale), { maximumFractionDigits: 1 }).format(ratio * 100)}%`;

export const formatDate = (iso: string, locale: Locale) =>
  new Intl.DateTimeFormat(intl(locale), { day: "numeric", month: "short", timeZone: TZ }).format(
    new Date(iso),
  );

export const formatDateTime = (iso: string, locale: Locale) =>
  new Intl.DateTimeFormat(intl(locale), {
    day: "numeric",
    month: "short",
    hour: "numeric",
    minute: "2-digit",
    timeZone: TZ,
  }).format(new Date(iso));

export const formatTime = (iso: string, locale: Locale) =>
  new Intl.DateTimeFormat(intl(locale), { hour: "numeric", minute: "2-digit", timeZone: TZ }).format(
    new Date(iso),
  );

/** Short relative time ("12m ago" / "منذ 12 د") against the preview clock. */
export function timeAgo(iso: string, locale: Locale) {
  const c = dictionaries[locale].common;
  const minutes = Math.round((NOW.getTime() - new Date(iso).getTime()) / 60_000);
  if (minutes < 1) return c.now;
  const space = locale === "ar" ? " " : "";
  if (minutes < 60) return c.ago(`${minutes}${space}${c.min}`);
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return c.ago(`${hours}${space}${c.hours}`);
  return c.ago(`${Math.floor(hours / 24)}${space}${c.days}`);
}

export function daysUntil(iso: string) {
  return Math.ceil((new Date(iso).getTime() - NOW.getTime()) / 86_400_000);
}

export type Tone = "brand" | "success" | "warning" | "danger" | "info" | "neutral";

export const orderTone: Record<OrderStatus, Tone> = {
  awaiting_offers: "brand",
  sent: "info",
  accepted: "info",
  on_the_way: "info",
  in_progress: "warning",
  completed: "success",
  cancelled: "danger",
  expired: "neutral",
};

export const offerTone: Record<OfferStatus, Tone> = {
  active: "brand",
  accepted: "success",
  declined: "neutral",
  withdrawn: "neutral",
};

export const applicationTone: Record<ApplicationStatus, Tone> = {
  pending: "warning",
  approved: "success",
  rejected: "danger",
};

export const initials = (name: string) =>
  name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join(" ");
