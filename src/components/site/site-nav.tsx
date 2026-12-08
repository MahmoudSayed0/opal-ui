"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const links = [
  { href: "/components", label: "Components" },
  { href: "/templates", label: "Templates" },
];

/** The site's main links: plain text, the current section in full colour. */
export function SiteNav() {
  const path = usePathname();
  return (
    <nav aria-label="Site" className="flex items-center gap-1">
      {links.map((l) => {
        const on = path.startsWith(l.href);
        return (
          <Link
            key={l.href}
            href={l.href}
            aria-current={on ? "page" : undefined}
            className={cn("rounded-full px-3 py-2 text-sm font-semibold transition-colors duration-300", on ? "text-ink" : "text-muted-foreground hover:text-ink")}
          >
            {l.label}
          </Link>
        );
      })}
    </nav>
  );
}
