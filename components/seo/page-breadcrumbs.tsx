import { BreadcrumbJsonLd } from "@/components/seo/breadcrumb-json-ld";
import { BreadcrumbNav } from "@/components/seo/breadcrumb-nav";

export function PageBreadcrumbs({
  items,
  variant = "dark",
}: {
  items: { name: string; path: string }[];
  variant?: "dark" | "light";
}) {
  return (
    <>
      <BreadcrumbJsonLd items={items} />
      <BreadcrumbNav items={items} variant={variant} className="mb-4" />
    </>
  );
}
