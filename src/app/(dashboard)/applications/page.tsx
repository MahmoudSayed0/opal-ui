import { PageHeader, Pill } from "@/components/admin/primitives";
import { ApplicationsView } from "@/components/applications/applications-view";
import { applications } from "@/lib/mock-data";
import { getI18n } from "@/lib/i18n/server";

// Reads the language cookie (and later the admin session) on every request.
export const instant = false;

export async function generateMetadata() {
  const { t } = await getI18n();
  return { title: t.applications.title };
}

export default async function ApplicationsPage() {
  const { t } = await getI18n();
  const pending = applications.filter((a) => a.status === "pending").length;
  return (
    <>
      <PageHeader
        title={t.applications.title}
        description={t.applications.description}
        actions={<Pill tone="warning">{t.applications.pendingCount(pending)}</Pill>}
      />
      <ApplicationsView />
    </>
  );
}
