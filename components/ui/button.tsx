import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import type { ButtonHTMLAttributes } from "react";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amesa-primary focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        primary:
          "bg-amesa-primary text-white hover:bg-amesa-primary-hover shadow-sm shadow-amesa-primary/25",
        secondary:
          "bg-amesa-secondary text-white hover:bg-[#0c1a3d] shadow-sm",
        accent:
          "bg-amesa-cta text-white hover:brightness-110 shadow-sm shadow-amesa-primary/20",
        outline:
          "border border-amesa-border bg-white text-amesa-ink hover:border-amesa-primary hover:text-amesa-primary",
        ghost: "text-amesa-ink hover:bg-white/80",
        danger: "bg-red-600 text-white hover:bg-red-700",
      },
      size: {
        sm: "h-9 px-3 text-sm",
        md: "h-11 px-5 text-sm",
        lg: "h-12 px-6 text-base",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  },
);

export interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

export function Button({ className, variant, size, ...props }: ButtonProps) {
  return (
    <button
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  );
}

export { buttonVariants };
