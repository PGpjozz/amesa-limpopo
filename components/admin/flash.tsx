"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { CheckCircle2, X } from "lucide-react";
import { cn } from "@/lib/utils";

const messages: Record<string, string> = {
  created: "Created successfully.",
  updated: "Saved successfully.",
  deleted: "Deleted successfully.",
  saved: "Settings saved.",
  marked: "Status updated.",
  approved: "Registration approved.",
  rejected: "Registration rejected.",
  reviewing: "Marked as under review.",
};

export function AdminFlash() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const flash = searchParams.get("flash");
  const [visible, setVisible] = useState(Boolean(flash));

  useEffect(() => {
    setVisible(Boolean(flash));
    if (!flash) return;
    const timer = setTimeout(() => {
      setVisible(false);
      const params = new URLSearchParams(searchParams.toString());
      params.delete("flash");
      const qs = params.toString();
      router.replace(qs ? `${pathname}?${qs}` : pathname);
    }, 4000);
    return () => clearTimeout(timer);
  }, [flash, pathname, router, searchParams]);

  if (!flash || !visible) return null;

  return (
    <div
      role="status"
      className={cn(
        "mb-6 flex items-center justify-between gap-3 rounded-2xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-900",
      )}
    >
      <span className="inline-flex items-center gap-2">
        <CheckCircle2 className="h-4 w-4 shrink-0" />
        {messages[flash] || "Done."}
      </span>
      <button
        type="button"
        aria-label="Dismiss"
        className="rounded-lg p-1 hover:bg-green-100"
        onClick={() => setVisible(false)}
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  );
}
