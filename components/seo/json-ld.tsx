import { jsonLdScript, globalJsonLdGraph } from "@/lib/seo";

export function JsonLd() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={jsonLdScript(globalJsonLdGraph())}
    />
  );
}
