"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";

export interface ConfirmOptions {
  title: string;
  description: string;
  confirmLabel: string;
  cancelLabel?: string;
  tone?: "default" | "danger";
  /** When set, a reason field is shown and required (at least 3 characters). */
  reasonLabel?: string;
  reasonPlaceholder?: string;
  reasonError?: string;
  onConfirm: (reason: string) => void;
}

/**
 * One dialog for every "are you sure?" moment. Open it by passing options,
 * close it by setting them back to null.
 */
export function ConfirmDialog({ options, onClose }: { options: ConfirmOptions | null; onClose: () => void }) {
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
      setError(options.reasonError ?? "Write a short reason.");
      return;
    }
    options.onConfirm(reason.trim());
    close();
  };

  return (
    <Dialog open={!!options} onOpenChange={(open) => !open && close()}>
      <DialogContent className="gap-6 rounded-2xl p-6 sm:max-w-md">
        <DialogHeader className="gap-1 text-start">
          <DialogTitle className="text-xl font-semibold text-ink">{options?.title}</DialogTitle>
          <DialogDescription className="text-sm text-muted-foreground">{options?.description}</DialogDescription>
        </DialogHeader>
        {options?.reasonLabel && (
          <div className="flex flex-col gap-2">
            <label htmlFor="opal-confirm-reason" className="text-sm font-medium text-ink">
              {options.reasonLabel}
            </label>
            <textarea
              id="opal-confirm-reason"
              rows={3}
              value={reason}
              onChange={(e) => {
                setReason(e.target.value);
                if (error) setError(null);
              }}
              placeholder={options.reasonPlaceholder}
              aria-invalid={!!error}
              className="w-full resize-none rounded-[14px] border-0 bg-glass-2 px-3.5 py-2.5 text-[13.5px] shadow-[inset_0_0_0_1px_var(--op-line-2)] outline-none transition-shadow placeholder:text-faint focus:shadow-[inset_0_0_0_1.5px_var(--op-text)] aria-invalid:shadow-[inset_0_0_0_1.5px_var(--op-down)]"
            />
            {error && <p className="text-xs text-danger">{error}</p>}
          </div>
        )}
        <div className="flex flex-wrap justify-end gap-2">
          <Button variant="ghost" onClick={close}>
            {options?.cancelLabel ?? "Cancel"}
          </Button>
          <Button variant={options?.tone === "danger" ? "destructive" : "default"} onClick={submit}>
            {options?.confirmLabel}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
