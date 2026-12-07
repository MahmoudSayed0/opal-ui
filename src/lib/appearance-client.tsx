"use client";

import { createContext, useContext, type ReactNode } from "react";
import type { Palette, Theme } from "./prefs";

const AppearanceContext = createContext<{ theme: Theme; palette: Palette }>({
  theme: "light",
  palette: "opal",
});

export function AppearanceProvider({
  theme,
  palette,
  children,
}: {
  theme: Theme;
  palette: Palette;
  children: ReactNode;
}) {
  return <AppearanceContext.Provider value={{ theme, palette }}>{children}</AppearanceContext.Provider>;
}

export const useInitialAppearance = () => useContext(AppearanceContext);
