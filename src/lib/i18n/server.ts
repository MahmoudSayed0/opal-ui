import "server-only";
import { cookies } from "next/headers";
import { dictionaries, type Locale } from "./dictionaries";
import { PALETTE_COOKIE, parsePalette, parseTheme, THEME_COOKIE } from "../prefs";

export const LOCALE_COOKIE = "opal-locale";

export async function getLocale(): Promise<Locale> {
  const value = (await cookies()).get(LOCALE_COOKIE)?.value;
  return value === "en" ? "en" : "ar";
}

export async function getI18n() {
  const locale = await getLocale();
  return { locale, t: dictionaries[locale], dir: locale === "ar" ? "rtl" : "ltr" } as const;
}

export async function getAppearance() {
  const store = await cookies();
  return {
    theme: parseTheme(store.get(THEME_COOKIE)?.value),
    palette: parsePalette(store.get(PALETTE_COOKIE)?.value),
  };
}
