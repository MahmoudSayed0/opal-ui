"use client";

import { useState } from "react";
import { useInitialAppearance } from "@/lib/appearance-client";
import { savePref, THEME_COOKIE, type Theme } from "@/lib/prefs";
import { ThemeToggle } from "@/registry/opal/theme-toggle";

/** The registry ThemeToggle wired to this site's cookie and data-theme attribute. */
export function DocsThemeToggle({ className }: { className?: string }) {
  const [theme, setTheme] = useState<Theme>(useInitialAppearance().theme);
  return (
    <ThemeToggle
      className={className}
      theme={theme}
      onChange={(next) => {
        document.documentElement.dataset.theme = next;
        savePref(THEME_COOKIE, next);
        setTheme(next);
      }}
    />
  );
}
