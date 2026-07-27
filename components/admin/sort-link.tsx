"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { ArrowDown, ArrowUp, ArrowUpDown } from "lucide-react";
import { cn } from "@/lib/utils";

export function SortLink({
  field,
  label,
  className,
}: {
  field: string;
  label: string;
  className?: string;
}) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const currentSort = searchParams.get("sort") || "";
  const currentDir = searchParams.get("dir") || "desc";
  const active = currentSort === field;
  const nextDir = active && currentDir === "desc" ? "asc" : "desc";

  const params = new URLSearchParams(searchParams.toString());
  params.set("sort", field);
  params.set("dir", nextDir);
  params.delete("page");
  params.delete("flash");

  return (
    <Link
      href={`${pathname}?${params.toString()}`}
      className={cn(
        "inline-flex items-center gap-1 font-semibold text-amesa-ink hover:text-amesa-primary",
        active && "text-amesa-primary",
        className,
      )}
    >
      {label}
      {active ? (
        currentDir === "asc" ? (
          <ArrowUp className="h-3.5 w-3.5" aria-hidden />
        ) : (
          <ArrowDown className="h-3.5 w-3.5" aria-hidden />
        )
      ) : (
        <ArrowUpDown className="h-3.5 w-3.5 opacity-40" aria-hidden />
      )}
    </Link>
  );
}
