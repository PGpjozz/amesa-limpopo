"use client";

import { useState, useTransition } from "react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function ConfirmDeleteButton({
  action,
  label = "Delete",
  confirmLabel = "Confirm delete",
}: {
  action: () => Promise<void>;
  label?: string;
  confirmLabel?: string;
}) {
  const [confirming, setConfirming] = useState(false);
  const [pending, startTransition] = useTransition();

  if (!confirming) {
    return (
      <button
        type="button"
        className={cn(buttonVariants({ variant: "danger", size: "sm" }))}
        onClick={() => setConfirming(true)}
      >
        {label}
      </button>
    );
  }

  return (
    <div className="flex items-center gap-2">
      <button
        type="button"
        disabled={pending}
        className={cn(buttonVariants({ variant: "danger", size: "sm" }))}
        onClick={() =>
          startTransition(async () => {
            await action();
            setConfirming(false);
          })
        }
      >
        {pending ? "Deleting…" : confirmLabel}
      </button>
      <button
        type="button"
        className={cn(buttonVariants({ variant: "outline", size: "sm" }))}
        onClick={() => setConfirming(false)}
        disabled={pending}
      >
        Cancel
      </button>
    </div>
  );
}
