import { Suspense } from "react";
import Link from "next/link";
import { GithubLogo, Star } from "@phosphor-icons/react/dist/ssr";
import { OpalMark } from "@/components/admin/logo";
import { DocsThemeToggle } from "@/app/components/theme";
import { REPO_URL } from "@/lib/docs/components";
import { formatStars, getStars } from "@/lib/github";
import { SiteNav } from "./site-nav";

/**
 * Floating top bar of the public site: logo, the pill navigation (same as the
 * dashboards), GitHub with its star count, and the theme switch.
 */
export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 px-2 pt-3 sm:px-4">
      <div className="mx-auto flex w-full max-w-[90rem] items-center gap-1 rounded-full bg-glass-2 p-1.5 sm:gap-3 shadow-[inset_0_0_0_1px_var(--op-line-2),0_18px_40px_-30px_rgba(29,27,46,.55)] backdrop-blur-[18px]">
        <Link href="/" className="inline-flex flex-none items-center gap-2 rounded-full py-1 pe-1 ps-1 sm:pe-3 sm:ps-2" aria-label="Opal UI home">
          <OpalMark className="size-8" />
          <b className="text-base font-bold tracking-[-0.02em] max-sm:hidden">Opal UI</b>
        </Link>
        <div className="flex min-w-0 flex-1 justify-center">
          <SiteNav />
        </div>
        <div className="flex flex-none items-center gap-1">
          <a
            href={REPO_URL}
            target="_blank"
            rel="noreferrer"
            aria-label="Opal UI on GitHub"
            className="inline-flex h-10 items-center gap-2 rounded-full ps-3 pe-1.5 transition-colors duration-300 hover:bg-well max-sm:hidden"
          >
            <GithubLogo className="size-[18px]" weight="fill" />
            <span className="max-sm:hidden">
              <Suspense fallback={<span className="pe-1.5">GitHub</span>}>
                <StarCount />
              </Suspense>
            </span>
          </a>
          <DocsThemeToggle />
        </div>
      </div>
    </header>
  );
}

async function StarCount() {
  const stars = await getStars();
  if (stars === null) return <span className="pe-1.5">GitHub</span>;
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-well px-2.5 py-1 text-xs font-semibold tabular-nums">
      <Star className="size-3.5 text-[#e8b84a]" weight="fill" />
      {formatStars(stars)}
    </span>
  );
}
