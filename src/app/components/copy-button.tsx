"use client";

import { useState } from "react";
import { Check, Copy } from "@phosphor-icons/react";
import { cn } from "@/lib/utils";

export function CopyButton({ text, className, label = "Copy" }: { text: string; className?: string; label?: string }) {
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      aria-label={done ? "Copied" : label}
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text);
          setDone(true);
          setTimeout(() => setDone(false), 1600);
        } catch {}
      }}
      className={cn("grid size-8 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-well hover:text-ink", className)}
    >
      {done ? <Check className="size-4 text-success" weight="bold" /> : <Copy className="size-4" />}
    </button>
  );
}
