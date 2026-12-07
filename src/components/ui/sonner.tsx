"use client";

import { Check, Warning, XCircle, Info, CircleNotch } from "@phosphor-icons/react";
import { Toaster as Sonner, type ToasterProps } from "sonner";

/** Toasts as dark pills with a mint check. */
const Toaster = (props: ToasterProps) => (
  <Sonner
    className="toaster group"
    icons={{
      success: (
        <span className="grid size-[26px] place-items-center rounded-full bg-mint text-[#14202a]">
          <Check weight="bold" className="size-3.5" />
        </span>
      ),
      info: <Info className="size-4" />,
      warning: <Warning className="size-4" />,
      error: <XCircle className="size-4" />,
      loading: <CircleNotch className="size-4 animate-spin" />,
    }}
    toastOptions={{
      unstyled: true,
      classNames: {
        toast:
          "pointer-events-auto flex w-max max-w-[min(420px,calc(100vw-36px))] items-center gap-2.5 rounded-full bg-pill py-2.5 ps-2.5 pe-4 text-[13.5px] font-semibold text-on-pill shadow-[var(--cb-shadow-pop)] font-sans",
        title: "text-[13.5px] font-semibold",
        description: "text-xs opacity-75",
        icon: "flex-none",
      },
    }}
    {...props}
  />
);

export { Toaster };
