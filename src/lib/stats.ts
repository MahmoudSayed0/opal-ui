import { applications, categories, daily, NOW, orders, providers } from "./mock-data";
import { daysUntil } from "./format";

const DAY = 86_400_000;
const since = (days: number) => NOW.getTime() - days * DAY;
const isAfter = (iso: string, ms: number) => new Date(iso).getTime() >= ms;

const todayStart = new Date(NOW);
todayStart.setHours(0, 0, 0, 0);

export function overviewStats() {
  const today = daily[daily.length - 1];
  const yesterday = daily[daily.length - 2];
  const last7 = daily.slice(-7);
  const prev7 = daily.slice(-14, -7);
  const sum = (pts: typeof daily, k: "requests" | "accepted" | "completed") =>
    pts.reduce((a, p) => a + p[k], 0);

  const open = orders.filter((o) => o.status === "awaiting_offers");
  const openNoOffers = open.filter((o) => o.offers.length === 0);

  const firstOfferMinutes = orders
    .filter((o) => o.offers.length > 0 && isAfter(o.createdAt, since(7)))
    .map((o) => {
      const first = Math.min(...o.offers.map((f) => new Date(f.createdAt).getTime()));
      return (first - new Date(o.createdAt).getTime()) / 60_000;
    });
  const avgFirstOffer =
    firstOfferMinutes.reduce((a, b) => a + b, 0) / Math.max(1, firstOfferMinutes.length);

  const withOffers = orders.filter((o) => o.offers.length > 0);
  const avgOffers =
    withOffers.reduce((a, o) => a + o.offers.length, 0) / Math.max(1, withOffers.length);

  return {
    requestsToday: today.requests,
    requestsDelta: (today.requests - yesterday.requests) / Math.max(1, yesterday.requests),
    openNow: open.length,
    openNoOffers: openNoOffers.length,
    acceptRate: sum(last7, "accepted") / Math.max(1, sum(last7, "requests")),
    acceptRatePrev: sum(prev7, "accepted") / Math.max(1, sum(prev7, "requests")),
    avgFirstOfferMinutes: Math.round(avgFirstOffer),
    avgOffers,
    completedWeek: sum(last7, "completed"),
  };
}

export function attentionItems() {
  const staleOpen = orders.filter(
    (o) =>
      o.status === "awaiting_offers" &&
      o.offers.length === 0 &&
      NOW.getTime() - new Date(o.createdAt).getTime() > 20 * 60_000,
  );
  const pendingCancellations = orders.filter((o) => o.cancellation?.status === "pending");
  const endingSubs = providers.filter((p) => {
    const d = daysUntil(p.subscriptionExpiresAt);
    return p.isActive && d >= 0 && d <= 5;
  });
  const pendingApps = applications.filter((a) => a.status === "pending");
  return { staleOpen, pendingCancellations, endingSubs, pendingApps };
}

/** Demand vs supply per category for the last 7 days. */
export function categoryHealth() {
  return categories
    .map((c) => {
      const recent = orders.filter((o) => o.categoryId === c.id && isAfter(o.createdAt, since(7)));
      const active = providers.filter(
        (p) => p.categoryId === c.id && p.isActive && daysUntil(p.subscriptionExpiresAt) >= 0,
      );
      const offered = recent.filter((o) => o.offers.length > 0);
      const avgOffers =
        offered.reduce((a, o) => a + o.offers.length, 0) / Math.max(1, recent.length);
      return {
        id: c.id,
        name: c.name,
        requests: recent.length,
        providers: active.length,
        avgOffers,
        coverage: recent.length === 0 ? 1 : offered.length / recent.length,
      };
    })
    .filter((c) => c.requests > 0 || c.providers > 0)
    .sort((a, b) => b.requests - a.requests);
}

/** Share of requests that got at least one offer, this week vs last week (0–100). */
export function coverageScore() {
  const window = (from: number, to: number) =>
    orders.filter((o) => {
      const t = new Date(o.createdAt).getTime();
      return t >= since(to) && t < since(from);
    });
  const score = (list: typeof orders) =>
    list.length === 0 ? 100 : Math.round((list.filter((o) => o.offers.length > 0).length / list.length) * 100);
  const now = score(window(0, 7));
  const before = score(window(7, 14));
  return { score: now, delta: now - before };
}

/** Values for the tiles' small charts. */
export function tileSeries() {
  const acceptRates = daily.slice(-8).map((d) => d.accepted / Math.max(1, d.requests));
  const last10 = daily.slice(-10).map((d) => d.requests);
  const peak = Math.max(...last10);
  const open = orders.filter((o) => o.status === "awaiting_offers");
  return {
    last3: daily.slice(-3).map((d) => d.requests),
    acceptRates,
    eq: last10.map((v) => v / peak),
    openWithOffers: open.length ? open.filter((o) => o.offers.length > 0).length / open.length : 0,
  };
}
