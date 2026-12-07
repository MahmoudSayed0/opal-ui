import { PageHeader } from "@/components/admin/primitives";
import { ProvidersView, type ProviderFilter } from "@/components/providers/providers-view";
import { getI18n } from "@/lib/i18n/server";

// Reads the language cookie (and later the admin session) on every request.
export const instant = false;

const filters: ProviderFilter[] = ["all", "active", "ending", "expired", "suspended"];

export async function generateMetadata() {
  const { t } = await getI18n();
  return { title: t.providers.title };
}

export default async function ProvidersPage({ searchParams }: PageProps<"/providers">) {
  const { t } = await getI18n();
  const f = (await searchParams).filter;
  const filter = typeof f === "string" && filters.includes(f as ProviderFilter) ? (f as ProviderFilter) : "all";
  return (
    <>
      <PageHeader title={t.providers.title} description={t.providers.description} />
      <ProvidersView key={filter} initialFilter={filter} />
    </>
  );
}
