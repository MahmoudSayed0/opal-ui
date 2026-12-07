import Link from "next/link";
import { GithubLogo } from "@phosphor-icons/react/dist/ssr";
import { OpalMark } from "@/components/admin/logo";
import { DocsThemeToggle } from "@/app/components/theme";
import { REPO_URL } from "@/lib/docs/components";

/** Top bar of the public site: logo, Components, Dashboard example, GitHub, theme. */
export function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 backdrop-blur-[14px]">
      <div className="mx-auto flex w-full max-w-[90rem] items-center gap-4 px-4 py-3 sm:px-6">
        <Link href="/" className="inline-flex items-center gap-2.5" aria-label="Opal UI home">
          <OpalMark className="size-9" />
          <b className="text-[17px] font-bold tracking-[-0.02em]">Opal UI</b>
        </Link>
        <nav className="ms-auto flex items-center gap-1 text-sm font-semibold">
          <Link href="/components" className="rounded-full px-3 py-2 transition-colors duration-300 hover:bg-well">
            Components
          </Link>
          <Link href="/dashboard" className="rounded-full px-3 py-2 transition-colors duration-300 hover:bg-well max-sm:hidden">
            Dashboard
          </Link>
          <a href={REPO_URL} target="_blank" rel="noreferrer" aria-label="Opal UI on GitHub" className="grid size-10 place-items-center rounded-full transition-colors duration-300 hover:bg-well">
            <GithubLogo className="size-[18px]" />
          </a>
          <DocsThemeToggle />
        </nav>
      </div>
    </header>
  );
}
