"use client";

import { useRouter, usePathname, useSearchParams } from "next/navigation";
import { Search } from "lucide-react";
import { Input, Select } from "@/components/ui/input";

export function AdminSearchBar({
  placeholder = "Search…",
  filters,
  sorts,
}: {
  placeholder?: string;
  filters?: { name: string; label: string; options: { value: string; label: string }[] }[];
  sorts?: { name: string; label: string; options: { value: string; label: string }[] };
}) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  function update(key: string, value: string) {
    const params = new URLSearchParams(searchParams.toString());
    if (!value || value === "all") params.delete(key);
    else params.set(key, value);
    if (key !== "page") params.delete("page");
    params.delete("flash");
    const qs = params.toString();
    router.push(qs ? `${pathname}?${qs}` : pathname);
  }

  return (
    <div className="flex flex-col gap-3 rounded-2xl border border-amesa-border bg-white p-4 lg:flex-row lg:items-center">
      <div className="relative min-w-0 flex-1">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-amesa-muted" />
        <Input
          className="pl-9"
          placeholder={placeholder}
          defaultValue={searchParams.get("q") ?? ""}
          onChange={(e) => {
            const value = e.target.value;
            window.clearTimeout((window as unknown as { __adminSearchTimer?: number }).__adminSearchTimer);
            (window as unknown as { __adminSearchTimer?: number }).__adminSearchTimer = window.setTimeout(
              () => update("q", value.trim()),
              300,
            );
          }}
        />
      </div>
      <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        {filters?.map((filter) => (
          <Select
            key={filter.name}
            aria-label={filter.label}
            defaultValue={searchParams.get(filter.name) ?? "all"}
            className="sm:w-44"
            onChange={(e) => update(filter.name, e.target.value)}
          >
            <option value="all">{filter.label}</option>
            {filter.options.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </Select>
        ))}
        {sorts ? (
          <Select
            aria-label={sorts.label}
            defaultValue={searchParams.get(sorts.name) ?? sorts.options[0]?.value ?? ""}
            className="sm:w-48"
            onChange={(e) => update(sorts.name, e.target.value)}
          >
            {sorts.options.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </Select>
        ) : null}
      </div>
    </div>
  );
}
