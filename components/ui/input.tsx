import { cn } from "@/lib/utils";
import type { InputHTMLAttributes, TextareaHTMLAttributes, SelectHTMLAttributes } from "react";

export function Label({
  className,
  ...props
}: React.LabelHTMLAttributes<HTMLLabelElement>) {
  return (
    <label
      className={cn("mb-1.5 block text-sm font-medium text-amesa-ink", className)}
      {...props}
    />
  );
}

export function Input({
  className,
  ...props
}: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={cn(
        "h-11 w-full rounded-xl border border-amesa-border bg-white px-3 text-sm text-amesa-ink outline-none transition placeholder:text-slate-400 focus:border-amesa-primary focus:ring-2 focus:ring-amesa-primary/20",
        className,
      )}
      {...props}
    />
  );
}

export function Textarea({
  className,
  ...props
}: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      className={cn(
        "min-h-28 w-full rounded-xl border border-amesa-border bg-white px-3 py-2.5 text-sm text-amesa-ink outline-none transition placeholder:text-slate-400 focus:border-amesa-primary focus:ring-2 focus:ring-amesa-primary/20",
        className,
      )}
      {...props}
    />
  );
}

export function Select({
  className,
  children,
  ...props
}: SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select
      className={cn(
        "h-11 w-full rounded-xl border border-amesa-border bg-white px-3 text-sm text-amesa-ink outline-none transition focus:border-amesa-primary focus:ring-2 focus:ring-amesa-primary/20",
        className,
      )}
      {...props}
    >
      {children}
    </select>
  );
}
