export type SortDirection = "asc" | "desc";

export const ADMIN_PAGE_SIZE = 25;

export function parsePage(page?: string | null): number {
  const n = parseInt(page ?? "1", 10);
  return Number.isFinite(n) && n > 0 ? n : 1;
}

export function paginateArray<T>(items: T[], page: number, pageSize = ADMIN_PAGE_SIZE) {
  const total = items.length;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const safePage = Math.min(Math.max(page, 1), totalPages);
  const start = (safePage - 1) * pageSize;

  return {
    items: items.slice(start, start + pageSize),
    total,
    totalPages,
    page: safePage,
    pageSize,
    from: total === 0 ? 0 : start + 1,
    to: Math.min(start + pageSize, total),
  };
}

export function parseSortDir(dir?: string | null): SortDirection {
  return dir === "asc" ? "asc" : "desc";
}

export function compareForSort(a: unknown, b: unknown, dir: SortDirection): number {
  if (a == null && b == null) return 0;
  if (a == null) return 1;
  if (b == null) return -1;

  let cmp = 0;
  if (a instanceof Date && b instanceof Date) {
    cmp = a.getTime() - b.getTime();
  } else if (typeof a === "number" && typeof b === "number") {
    cmp = a - b;
  } else {
    cmp = String(a).localeCompare(String(b), undefined, { sensitivity: "base" });
  }

  return dir === "asc" ? cmp : -cmp;
}

export function sortRows<T>(
  items: T[],
  sort: string | undefined,
  dir: SortDirection,
  accessors: Record<string, (item: T) => unknown>,
  defaultSort: string,
): T[] {
  const key = sort && accessors[sort] ? sort : defaultSort;
  const accessor = accessors[key];
  return [...items].sort((a, b) => compareForSort(accessor(a), accessor(b), dir));
}

export function matchesQuery(haystack: string, q: string) {
  if (!q.trim()) return true;
  return haystack.toLowerCase().includes(q.trim().toLowerCase());
}

export function adminQueryString(params: Record<string, string | undefined>) {
  const sp = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (value && value !== "all" && value !== "ALL") sp.set(key, value);
  }
  const qs = sp.toString();
  return qs ? `?${qs}` : "";
}
