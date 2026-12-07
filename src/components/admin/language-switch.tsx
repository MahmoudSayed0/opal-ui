"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { Translate } from "@phosphor-icons/react";
import { useI18n } from "@/lib/i18n/client";
import { cn } from "@/lib/utils";

export function LanguageSwitch({ className }: { className?: string }) {
  const { locale, t } = useI18n();
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  const toggle = () => {
    const next = locale === "ar" ? "en" : "ar";
    document.cookie = `opal-locale=${next}; path=/; max-age=31536000; samesite=lax`;
    startTransition(() => router.refresh());
  };

  return (
    <button
      type="button"
      onClick={toggle}
      disabled={pending}
      aria-label={t.common.languageLabel}
      lang={locale === "ar" ? "en" : "ar"}
      className={cn(
        "inline-flex h-10 items-center gap-2 rounded-full bg-glass-2 px-4 text-[13.5px] font-semibold shadow-[inset_0_0_0_1px_var(--cb-line-2)] transition-colors hover:bg-glass-3 disabled:opacity-60",
        className,
      )}
    >
      <Translate className="size-5" />
      {t.common.language}
    </button>
  );
}
