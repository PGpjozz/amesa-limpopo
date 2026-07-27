import Link from "next/link";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";

export function EmptyState({
  title,
  description,
  actionHref,
  actionLabel,
  className,
}: {
  title: string;
  description: string;
  actionHref?: string;
  actionLabel?: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-dashed border-amesa-border bg-math-grid px-6 py-14 text-center",
        className,
      )}
    >
      <h3 className="font-heading text-lg font-semibold text-amesa-ink">{title}</h3>
      <p className="mx-auto mt-2 max-w-md text-sm text-amesa-muted">{description}</p>
      {actionHref && actionLabel ? (
        <Link href={actionHref} className={cn(buttonVariants({ size: "sm" }), "mt-5")}>
          {actionLabel}
        </Link>
      ) : null}
    </div>
  );
}
