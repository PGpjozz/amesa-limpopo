import Image from "next/image";
import { siteImages } from "@/lib/images";
import { cn } from "@/lib/utils";

type BrandLogoProps = {
  /** light = on pale backgrounds; dark = on navy/red surfaces (white logo pad) */
  variant?: "light" | "dark";
  size?: "sm" | "md" | "lg";
  className?: string;
  /** Hidden by default — the logo image already includes the Limpopo wordmark */
  showWordmark?: boolean;
};

const sizes = {
  sm: { height: 32, width: 128 },
  md: { height: 40, width: 160 },
  lg: { height: 52, width: 208 },
} as const;

export function BrandLogo({
  variant = "light",
  size = "md",
  className,
  showWordmark = false,
}: BrandLogoProps) {
  const dims = sizes[size];

  return (
    <span
      className={cn(
        "inline-flex items-center gap-2.5",
        variant === "dark" &&
          "rounded-xl bg-white px-3 py-2 shadow-md ring-1 ring-white/20",
        className,
      )}
      aria-label="AMESA Limpopo"
    >
      <Image
        src={siteImages.logo}
        alt="AMESA Limpopo"
        width={dims.width}
        height={dims.height}
        className={cn(
          "w-auto object-contain object-left",
          size === "sm" && "h-8",
          size === "md" && "h-10",
          size === "lg" && "h-[3.25rem]",
        )}
        priority={size !== "sm"}
      />
      {showWordmark ? (
        <span
          className={cn(
            "font-heading text-lg font-bold tracking-tight",
            variant === "light" ? "text-amesa-secondary" : "text-amesa-secondary",
          )}
        >
          Limpopo
        </span>
      ) : null}
    </span>
  );
}
