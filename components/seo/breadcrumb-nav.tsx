import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

export function BreadcrumbNav({
  items,
  variant = "dark",
  className,
}: {
  items: { name: string; path: string }[];
  variant?: "dark" | "light";
  className?: string;
}) {
  if (items.length <= 1) return null;

  return (
    <nav aria-label="Breadcrumb" className={cn("text-sm", className)}>
      <ol className="flex flex-wrap items-center gap-1.5">
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <li key={item.path} className="flex items-center gap-1.5">
              {index > 0 ? (
                <ChevronRight
                  className={cn(
                    "h-3.5 w-3.5 shrink-0",
                    variant === "dark" ? "text-white/50" : "text-amesa-muted",
                  )}
                  aria-hidden
                />
              ) : null}
              {isLast ? (
                <span
                  className={cn(
                    "font-medium",
                    variant === "dark" ? "text-white" : "text-amesa-ink",
                  )}
                  aria-current="page"
                >
                  {item.name}
                </span>
              ) : (
                <Link
                  href={item.path}
                  className={cn(
                    "transition hover:underline",
                    variant === "dark"
                      ? "text-blue-100/90 hover:text-white"
                      : "text-amesa-muted hover:text-amesa-primary",
                  )}
                >
                  {item.name}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
