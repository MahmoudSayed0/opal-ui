import Link from "next/link";
import { GithubLogo } from "@phosphor-icons/react/dist/ssr";
import { OpalMark } from "@/components/admin/logo";
import { docs, REPO_URL } from "@/lib/docs/components";
import { DocsNav } from "./docs-nav";
import { DocsThemeToggle } from "./theme";

export const metadata = { title: { default: "Opal UI", template: "%s | Opal UI" } };

export default function DocsLayout({ children }: LayoutProps<"/docs">) {
  const groups = [...new Set(docs.map((d) => d.group))];
  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-[90rem] flex-col">
      <header className="sticky top-0 z-30 flex items-center gap-4 px-4 py-3 backdrop-blur-[14px] sm:px-6">
        <Link href="/docs" className="inline-flex items-center gap-2.5">
          <OpalMark className="size-8" />
          <b className="text-[17px] font-bold tracking-[-0.02em]">Opal UI</b>
          <span className="rounded-full bg-brand-soft px-2 py-0.5 text-[11px] font-semibold text-accent-foreground">0.1</span>
        </Link>
        <nav className="ms-auto flex items-center gap-1 text-[13.5px] font-semibold">
          <Link href="/docs" className="rounded-full px-3 py-2 transition-colors hover:bg-well max-sm:hidden">Docs</Link>
          <Link href="/" className="rounded-full px-3 py-2 transition-colors hover:bg-well max-sm:hidden">Example dashboard</Link>
          <a href={REPO_URL} target="_blank" rel="noreferrer" aria-label="GitHub" className="grid size-10 place-items-center rounded-full transition-colors hover:bg-well">
            <GithubLogo className="size-[18px]" />
          </a>
          <DocsThemeToggle />
        </nav>
      </header>
      <div className="flex flex-1 gap-8 px-4 pb-16 sm:px-6">
        <aside className="sticky top-[72px] hidden h-[calc(100dvh-96px)] w-56 flex-none overflow-y-auto lg:block">
          <DocsNav groups={groups} items={docs.map(({ slug, title, group }) => ({ slug, title, group }))} />
        </aside>
        <main id="main" className="min-w-0 flex-1">{children}</main>
      </div>
    </div>
  );
}
