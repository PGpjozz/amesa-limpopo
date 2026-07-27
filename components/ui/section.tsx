import { cn } from "@/lib/utils";
import type { HTMLAttributes } from "react";
import { MathHeroPattern } from "@/components/ui/math-pattern";
import { PageBreadcrumbs } from "@/components/seo/page-breadcrumbs";

export function Card({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-amesa-border bg-amesa-surface shadow-sm shadow-slate-200/50 transition-shadow duration-300",
        className,
      )}
      {...props}
    />
  );
}

export function Section({
  className,
  children,
  mathGrid = false,
  ...props
}: HTMLAttributes<HTMLElement> & { mathGrid?: boolean }) {
  return (
    <section
      className={cn("relative py-16 md:py-20", mathGrid && "bg-math-grid", className)}
      {...props}
    >
      {children}
    </section>
  );
}

export function Container({
  className,
  children,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn("mx-auto w-full max-w-6xl px-4 sm:px-6", className)} {...props}>
      {children}
    </div>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}) {
  return (
    <div className={cn("mb-10 max-w-2xl", align === "center" && "mx-auto text-center")}>
      {eyebrow ? (
        <p className="mb-2 font-mono text-sm font-medium uppercase tracking-[0.15em] text-amesa-accent">
          {eyebrow}
        </p>
      ) : null}
      <h2 className="font-heading text-3xl font-bold tracking-tight text-amesa-ink md:text-4xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-3 text-base leading-relaxed text-amesa-muted md:text-lg">
          {description}
        </p>
      ) : null}
    </div>
  );
}

export function PageHero({
  title,
  description,
  eyebrow,
  breadcrumbs,
}: {
  title: string;
  description?: string;
  eyebrow?: string;
  breadcrumbs?: { name: string; path: string }[];
}) {
  return (
    <div className="relative overflow-hidden bg-amesa-hero">
      <MathHeroPattern />
      <div
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "radial-gradient(circle at 18% 25%, rgba(30,79,168,0.55) 0%, transparent 42%), radial-gradient(circle at 88% 10%, rgba(200,16,46,0.28) 0%, transparent 38%)",
        }}
      />
      <Container className="relative py-16 md:py-20">
        {breadcrumbs ? <PageBreadcrumbs items={breadcrumbs} variant="dark" /> : null}
        {eyebrow ? (
          <p className="mb-2 font-mono text-sm font-medium uppercase tracking-[0.15em] text-white/80">
            {eyebrow}
          </p>
        ) : null}
        <h1 className="font-heading max-w-3xl text-4xl font-bold tracking-tight text-white md:text-5xl">
          {title}
        </h1>
        {description ? (
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-blue-100">
            {description}
          </p>
        ) : null}
      </Container>
    </div>
  );
}
