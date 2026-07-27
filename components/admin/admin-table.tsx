import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function AdminTableWrap({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn("overflow-x-auto rounded-2xl border border-amesa-border bg-white", className)}>
      {children}
    </div>
  );
}

export function AdminTable({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <table className={cn("w-full min-w-[640px] border-collapse text-left text-sm", className)}>
      {children}
    </table>
  );
}

export function AdminTableHead({ children }: { children: ReactNode }) {
  return (
    <thead className="border-b border-amesa-border bg-slate-50 text-xs uppercase tracking-wide text-slate-600">
      {children}
    </thead>
  );
}

export function AdminTableBody({ children }: { children: ReactNode }) {
  return <tbody className="divide-y divide-amesa-border">{children}</tbody>;
}

export function AdminTableRow({
  children,
  className,
  highlight,
}: {
  children: ReactNode;
  className?: string;
  highlight?: boolean;
}) {
  return (
    <tr
      className={cn(
        "transition hover:bg-slate-50/80",
        highlight && "bg-amesa-primary/5",
        className,
      )}
    >
      {children}
    </tr>
  );
}

export function AdminTableCell({
  children,
  className,
  colSpan,
}: {
  children: ReactNode;
  className?: string;
  colSpan?: number;
}) {
  return (
    <td colSpan={colSpan} className={cn("px-4 py-3 align-middle text-amesa-ink", className)}>
      {children}
    </td>
  );
}

export function AdminTableHeadCell({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return <th className={cn("px-4 py-3 font-semibold", className)}>{children}</th>;
}

export function AdminListSummary({
  from,
  to,
  total,
}: {
  from: number;
  to: number;
  total: number;
}) {
  if (total === 0) {
    return <p className="text-sm text-amesa-muted">No results</p>;
  }

  return (
    <p className="text-sm text-amesa-muted">
      Showing {from}–{to} of {total} {total === 1 ? "result" : "results"}
    </p>
  );
}
