import { LockSimple } from "@phosphor-icons/react/dist/ssr";
import { PageHeader, Pill } from "@/components/admin/primitives";
import { audit } from "@/lib/mock-data";
import { formatDateTime, type Tone } from "@/lib/format";
import { getI18n } from "@/lib/i18n/server";
import type { AuditEntry } from "@/lib/types";

// Reads the language cookie (and later the admin session) on every request.
export const instant = false;

const tone: Record<AuditEntry["action"], Tone> = {
  "application.approved": "success",
  "application.rejected": "danger",
  "provider.suspended": "danger",
  "provider.reactivated": "success",
  "subscription.extended": "brand",
  "order.cancelled": "warning",
  "cancellation.resolved": "info",
};

export async function generateMetadata() {
  const { t } = await getI18n();
  return { title: t.audit.title };
}

export default async function AuditPage() {
  const { t, locale } = await getI18n();
  const d = t.audit;
  return (
    <>
      <PageHeader title={d.title} description={d.description} />
      <div className="pane flex items-center gap-2 px-4 py-3 caption-2 text-muted-foreground">
        <LockSimple className="size-4 shrink-0" />
        {d.note}
      </div>
      <section className="overflow-hidden pane rise-in">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px]">
            <thead className="bg-surface-2">
              <tr className="caption-4 text-muted-foreground">
                <th className="px-6 py-3 text-start font-medium">{d.colWhen}</th>
                <th className="px-3 py-3 text-start font-medium">{d.colAction}</th>
                <th className="px-3 py-3 text-start font-medium">{d.colTarget}</th>
                <th className="px-3 py-3 text-start font-medium">{d.colDetail}</th>
                <th className="px-6 py-3 text-start font-medium">{d.colActor}</th>
              </tr>
            </thead>
            <tbody>
              {audit.map((e) => (
                <tr key={e.id} className="border-t">
                  <td className="num px-6 py-4 caption-2 whitespace-nowrap text-muted-foreground">
                    {formatDateTime(e.at, locale)}
                  </td>
                  <td className="px-3 py-4">
                    <Pill tone={tone[e.action]}>{d.actions[e.action]}</Pill>
                  </td>
                  <td className="px-3 py-4 body-5 text-ink">{e.target}</td>
                  <td className="px-3 py-4 body-6" dir="auto">{e.detail}</td>
                  <td className="px-6 py-4 body-6">{t.nav.adminName}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}
