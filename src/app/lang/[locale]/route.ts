import { NextResponse, type NextRequest } from "next/server";
import { PALETTE_COOKIE, palettes, THEME_COOKIE } from "@/lib/prefs";

/**
 * /lang/en or /lang/ar: saves the language and returns to ?next= (default "/").
 * Optional ?theme=light|dark and ?palette=mono|pastel|ocean|sage|teal.
 */
export async function GET(request: NextRequest, ctx: RouteContext<"/lang/[locale]">) {
  const { locale } = await ctx.params;
  const next = request.nextUrl.searchParams.get("next") ?? "/";
  // Only allow same site relative paths.
  const target = next.startsWith("/") && !next.startsWith("//") ? next : "/";
  const response = NextResponse.redirect(new URL(target, request.url));
  response.cookies.set("opal-locale", locale === "ar" ? "ar" : "en", {
    path: "/",
    maxAge: 60 * 60 * 24 * 365,
    sameSite: "lax",
  });
  const opts = { path: "/", maxAge: 60 * 60 * 24 * 365, sameSite: "lax" as const };
  const theme = request.nextUrl.searchParams.get("theme");
  if (theme === "light" || theme === "dark") response.cookies.set(THEME_COOKIE, theme, opts);
  const palette = request.nextUrl.searchParams.get("palette");
  if (palette && (palettes as readonly string[]).includes(palette)) response.cookies.set(PALETTE_COOKIE, palette, opts);
  return response;
}
