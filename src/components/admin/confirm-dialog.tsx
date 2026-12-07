"use client";

import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/lib/i18n/client";

export interface ConfirmOptions {
  title: string;
  description: string;
  confirmLabel: string;
  tone?: "default" | "danger";
  /** When set, a required reason field is shown (min 3 chars). */
  reasonLabel?: string;
  reasonPlaceholder?: string;
  onConfirm: (reason: string) => void;
}

export function ConfirmDialog({
  options,
  onClose,
}: {
  options: ConfirmOptions | null;
  onClose: () => void;
}) {
  const { t } = useI18n();
  const [reason, setReason] = useState("");
  const [error, setError] = useState<string | null>(null);

  const close = () => {
    setReason("");
    setError(null);
    onClose();
  };

  const submit = () => {
    if (!options) return;
    if (options.reasonLabel && reason.trim().length < 3) {
      setError(t.common.reasonRequired);
      return;
    }
    options.onConfirm(reason.trim());
    close();
  };

  return (
    <Dialog open={!!options} onOpenChange={(open) => !open && close()}>
      <DialogContent className="gap-6 rounded-2xl p-6 sm:max-w-md">
        <DialogHeader className="gap-1 text-start">
          <DialogTitle className="heading-6 text-ink">{options?.title}</DialogTitle>
          <DialogDescription className="body-6 text-muted-foreground">
            {options?.description}
          </DialogDescription>
        </DialogHeader>

        {options?.reasonLabel && (
          <div className="flex flex-col gap-2">
            <label htmlFor="confirm-reason" className="title-4 text-ink">
              {options.reasonLabel}
            </label>
            <textarea
              id="confirm-reason"
              rows={3}
              value={reason}
              onChange={(e) => {
                setReason(e.target.value);
                if (error) setError(null);
              }}
              placeholder={options.reasonPlaceholder}
              aria-invalid={!!error}
              aria-describedby={error ? "confirm-reason-error" : undefined}
              className="w-full resize-none rounded-[14px] border-0 bg-glass-2 px-3.5 py-2.5 text-[13.5px] shadow-[inset_0_0_0_1px_var(--cb-line-2)] outline-none transition-shadow placeholder:text-faint focus:shadow-[inset_0_0_0_1.5px_var(--cb-text)] aria-invalid:shadow-[inset_0_0_0_1.5px_var(--cb-down)]"
            />
            {error && (
              <p id="confirm-reason-error" className="caption-2 text-danger">
                {error}
              </p>
            )}
          </div>
        )}

        <div className="flex flex-row gap-2">
          <Button
            onClick={submit}
            className={
              options?.tone === "danger"
                ? "bg-danger text-white hover:bg-[#a82025]"
                : undefined
            }
          >
            {options?.confirmLabel}
          </Button>
          <Button variant="outline" onClick={close}>
            {t.common.back}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
