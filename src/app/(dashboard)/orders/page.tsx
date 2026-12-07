import { PageHeader } from "@/components/admin/primitives";
import { OrdersView, type OrderFilter } from "@/components/orders/orders-view";
import { getI18n } from "@/lib/i18n/server";

// Reads the language cookie (and later the admin session) on every request.
export const instant = false;

const filters: OrderFilter[] = ["all", "open", "no_offers", "active", "cancellation", "done", "closed"];

export async function generateMetadata() {
  const { t } = await getI18n();
  return { title: t.orders.title };
}

export default async function OrdersPage({ searchParams }: PageProps<"/orders">) {
  const { t } = await getI18n();
  const sp = await searchParams;
  const f = typeof sp.filter === "string" ? sp.filter : "all";
  const id = typeof sp.id === "string" ? sp.id : null;
  return (
    <>
      <PageHeader title={t.orders.title} description={t.orders.description} />
      <OrdersView
        key={`${f}-${id}`}
        initialFilter={filters.includes(f as OrderFilter) ? (f as OrderFilter) : "all"}
        initialId={id}
      />
    </>
  );
}
