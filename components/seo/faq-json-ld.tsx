import { jsonLdScript, faqJsonLd } from "@/lib/seo";

export function FaqJsonLd({
  faqs,
}: {
  faqs: { question: string; answer: string }[];
}) {
  if (faqs.length === 0) return null;

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={jsonLdScript(faqJsonLd(faqs))}
    />
  );
}
