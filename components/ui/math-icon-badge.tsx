import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export function MathIconBadge({
  icon: Icon,
  className,
  size = "md",
}: {
  icon: LucideIcon;
  className?: string;
  size?: "sm" | "md" | "lg";
}) {
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-xl bg-amesa-accent/10 text-amesa-accent",
        size === "sm" && "h-10 w-10",
        size === "md" && "h-11 w-11",
        size === "lg" && "h-12 w-12",
        className,
      )}
    >
      <Icon className={cn(size === "sm" && "h-4 w-4", size === "md" && "h-5 w-5", size === "lg" && "h-5 w-5")} />
    </span>
  );
}
