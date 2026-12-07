"use client";

import { useI18n } from "@/lib/i18n/client";
import { RiseTitle } from "./motion";

export function PageTitle({ text }: { text: string }) {
  const { locale } = useI18n();
  return <RiseTitle key={text} text={text} arabic={locale === "ar"} />;
}
