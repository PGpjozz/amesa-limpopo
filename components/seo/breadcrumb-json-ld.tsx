import { jsonLdScript, breadcrumbJsonLd } from "@/lib/seo";

export function BreadcrumbJsonLd({
  items,
}: {
  items: { name: string; path: string }[];
}) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={jsonLdScript(breadcrumbJsonLd(items))}
    />
  );
}
