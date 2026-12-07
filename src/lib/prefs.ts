// Appearance preferences shared by server and client.
export const palettes = ["opal", "mono", "pastel", "ocean", "sage", "teal"] as const;
export type Palette = (typeof palettes)[number];
export type Theme = "light" | "dark";

export const THEME_COOKIE = "opal-theme";
export const PALETTE_COOKIE = "opal-palette";
export const DEFAULT_PALETTE: Palette = "opal";

/** Four tile colours per palette, for the picker swatches. */
export const paletteSwatches: Record<Palette, string[]> = {
  opal: ["#1d1b2e", "#a99ff8", "#7fe0d6", "#ffb3cc"],
  mono: ["#121212", "#ffffff", "#e2e2de", "#a6a6a1"],
  pastel: ["#a9d2f1", "#a7e1ca", "#f1e08f", "#f6b4a3"],
  ocean: ["#173f5f", "#9fcbef", "#9fdce0", "#8fc6d6"],
  sage: ["#234a3a", "#bfe0c4", "#ece2a8", "#e9c9a7"],
  teal: ["#102a43", "#00b8d4", "#b6e8d8", "#f3e39a"],
};

export function parsePalette(v: string | undefined): Palette {
  return palettes.includes(v as Palette) ? (v as Palette) : DEFAULT_PALETTE;
}
export function parseTheme(v: string | undefined): Theme {
  return v === "dark" ? "dark" : "light";
}

/** Client side: apply at once and remember for the next load. */
export function savePref(name: string, value: string) {
  document.cookie = `${name}=${value}; path=/; max-age=31536000; samesite=lax`;
}
