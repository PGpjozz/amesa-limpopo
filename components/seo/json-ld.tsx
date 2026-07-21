import { jsonLdScript, organizationJsonLd, websiteJsonLd } from "@/lib/seo";

export function JsonLd() {
  const graph = [organizationJsonLd(), websiteJsonLd()];

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={jsonLdScript(graph)}
    />
  );
}
