"use client";

import { useI18n } from "@/lib/i18n/client";
import { formatNumber, formatPercent } from "@/lib/format";
import { Equaliser, KpiTile, MiniBars, MiniRing, Spark } from "./widgets";

export interface TilesData {
  requestsToday: number;
  requestsDelta: number;
  acceptRate: number;
  acceptDelta: number;
  openNow: number;
  openNoOffers: number;
  avgFirstOffer: number;
  avgOffers: number;
  last3: number[];
  acceptRates: number[];
  eq: number[];
  openWithOffers: number;
}

export function OverviewTiles({ d }: { d: TilesData }) {
  const { t, locale } = useI18n();
  const o = t.overview;
  const hint = o.kpiOpenHint(d.openNoOffers);
  return (
    <section aria-label={o.title} className="col-span-12 grid grid-cols-2 gap-4 max-sm:gap-2.5 xl:grid-cols-4">
      <KpiTile
        i={0}
        tone="sky"
        label={o.kpiRequests}
        tip={o.kpiRequestsHint}
        value={d.requestsToday}
        format={(n) => formatNumber(Math.round(n), locale)}
        delta={d.requestsDelta}
        deltaNote={o.vsYesterday}
        more={o.seeOrders}
        href="/orders"
      >
        <MiniBars values={d.last3} />
      </KpiTile>
      <KpiTile
        i={1}
        tone="mint"
        label={o.kpiAccept}
        tip={o.kpiAcceptHint}
        value={d.acceptRate}
        format={(n) => formatPercent(n, locale)}
        delta={d.acceptDelta}
        points
        deltaNote={o.vsLastWeek}
        more={o.seeOrders}
        href="/orders?filter=active"
      >
        <Spark values={d.acceptRates} />
      </KpiTile>
      <KpiTile
        i={2}
        tone="lemon"
        label={o.kpiOpen}
        tip={`${hint.before}${hint.value}${hint.after}`}
        value={d.openNow}
        format={(n) => formatNumber(Math.round(n), locale)}
        deltaNote={`${hint.before}${hint.value}${hint.after}`}
        more={o.seeOpen}
        href="/orders?filter=open"
      >
        <MiniRing share={d.openWithOffers} />
      </KpiTile>
      <KpiTile
        i={3}
        tone="coral"
        label={o.kpiFirstOffer}
        tip={o.kpiFirstOfferHint(d.avgOffers.toFixed(1))}
        value={d.avgFirstOffer}
        format={(n) => `${Math.round(n)} ${t.common.minutes}`}
        deltaNote={o.kpiFirstOfferHint(d.avgOffers.toFixed(1))}
        more={o.seeProviders}
        href="/providers"
      >
        <Equaliser values={d.eq} />
      </KpiTile>
    </section>
  );
}
