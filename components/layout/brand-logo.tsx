import Image from "next/image";
import { siteImages } from "@/lib/images";
import { cn } from "@/lib/utils";

type BrandLogoProps = {
  /** light = on pale backgrounds; dark = on navy/red surfaces */
  variant?: "light" | "dark";
  size?: "sm" | "md" | "lg";
  className?: string;
  showWordmark?: boolean;
};

const sizes = {
  sm: { height: 32, text: "text-base" },
  md: { height: 40, text: "text-lg" },
  lg: { height: 52, text: "text-2xl" },
} as const;

export function BrandLogo({
  variant = "light",
  size = "md",
  className,
  showWordmark = true,
}: BrandLogoProps) {
  const dims = sizes[size];

  return (
    <span
      className={cn("inline-flex items-center gap-2.5", className)}
      aria-label="AMESA Limpopo"
    >
      <Image
        src={siteImages.logo}
        alt="AMESA"
        width={dims.height}
        height={dims.height}
        className={cn(
          "w-auto object-contain object-left",
          size === "sm" && "h-8",
          size === "md" && "h-10",
          size === "lg" && "h-12",
          variant === "dark" && "brightness-0 invert",
        )}
        priority={size !== "sm"}
      />
      {showWordmark ? (
        <span
          className={cn(
            "font-heading font-bold tracking-tight",
            dims.text,
            variant === "light" ? "text-amesa-secondary" : "text-white",
          )}
        >
          Limpopo
        </span>
      ) : null}
    </span>
  );
}
