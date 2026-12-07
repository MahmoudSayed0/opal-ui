"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

export function DocsNav({ groups, items }: { groups: string[]; items: { slug: string; title: string; group: string }[] }) {
  const path = usePathname();
  const link = (href: string, label: string) => (
    <Link
      key={href}
      href={href}
      aria-current={path === href ? "page" : undefined}
      className={cn(
        "block rounded-full px-3 py-1.5 text-[13.5px] transition-colors",
        path === href ? "bg-pill font-semibold text-on-pill" : "text-muted-foreground hover:bg-well hover:text-ink",
      )}
    >
      {label}
    </Link>
  );
  return (
    <nav aria-label="Docs" className="grid gap-5 pt-2">
      <div className="grid gap-0.5">
        <p className="px-3 pb-1 text-[11px] font-semibold uppercase tracking-[0.06em] text-faint">Getting started</p>
        {link("/components", "Installation")}
      </div>
      {groups.map((g) => (
        <div key={g} className="grid gap-0.5">
          <p className="px-3 pb-1 text-[11px] font-semibold uppercase tracking-[0.06em] text-faint">{g}</p>
          {items.filter((i) => i.group === g).map((i) => link(`/components/${i.slug}`, i.title))}
        </div>
      ))}
    </nav>
  );
}
