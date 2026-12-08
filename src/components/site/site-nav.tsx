"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { House } from "@phosphor-icons/react";
import { NavPills } from "@/registry/opal/nav-pills";

/** The site's main links as Opal nav pills; the pill follows the current section. */
export function SiteNav() {
  const path = usePathname();
  const value = path.startsWith("/components") ? "components" : path.startsWith("/templates") ? "templates" : path === "/" ? "home" : null;
  return (
    <NavPills
      label="Site"
      value={value}
      linkAs={Link}
      items={[
        { value: "home", label: <><House className="size-4 sm:hidden" weight="bold" /><span className="max-sm:sr-only">Home</span></>, href: "/" },
        { value: "components", label: "Components", href: "/components" },
        { value: "templates", label: "Templates", href: "/templates" },
      ]}
    />
  );
}
