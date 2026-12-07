import { SiteHeader } from "@/components/site/site-header";
import { docs } from "@/lib/docs/components";
import { DocsNav } from "./docs-nav";

export const metadata = { title: { default: "Components", template: "%s | Opal UI" } };

export default function DocsLayout({ children }: LayoutProps<"/components">) {
  const groups = [...new Set(docs.map((d) => d.group))];
  return (
    <div className="flex min-h-dvh w-full flex-col">
      <SiteHeader />
      <div className="mx-auto flex w-full max-w-[90rem] flex-1 gap-8 px-4 pb-16 sm:px-6">
        <aside className="sticky top-[72px] hidden h-[calc(100dvh-96px)] w-56 flex-none overflow-y-auto lg:block">
          <DocsNav groups={groups} items={docs.map(({ slug, title, group }) => ({ slug, title, group }))} />
        </aside>
        <main id="main" className="min-w-0 flex-1">{children}</main>
      </div>
    </div>
  );
}
