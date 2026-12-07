import { Suspense } from "react";
import Link from "next/link";
import { GithubLogo, Star } from "@phosphor-icons/react/dist/ssr";
import { formatStars, getStars } from "@/lib/github";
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
          <a
            href={REPO_URL}
            target="_blank"
            rel="noreferrer"
            aria-label="Opal UI on GitHub"
            className="inline-flex h-10 items-center gap-2 rounded-full bg-glass-2 ps-3 pe-1.5 shadow-[inset_0_0_0_1px_var(--op-line-2)] transition-colors duration-300 hover:bg-glass-3"
          >
            <GithubLogo className="size-[18px]" weight="fill" />
            <Suspense fallback={<span className="pe-1.5 max-sm:hidden">GitHub</span>}>
              <StarCount />
            </Suspense>
          </a>
          <DocsThemeToggle />
        </nav>
      </div>
    </header>
  );
}

async function StarCount() {
  const stars = await getStars();
  if (stars === null) return <span className="pe-1.5 max-sm:hidden">GitHub</span>;
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-well px-2.5 py-1 text-xs font-semibold tabular-nums">
      <Star className="size-3.5 text-[#e8b84a]" weight="fill" />
      {formatStars(stars)}
    </span>
  );
}
