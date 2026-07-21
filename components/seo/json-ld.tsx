import { siteConfig } from "@/lib/constants";
import { siteImages } from "@/lib/images";

export function JsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    name: siteConfig.name,
    alternateName: siteConfig.fullName,
    url: siteConfig.url,
    logo: `${siteConfig.url}${siteImages.logo}`,
    image: `${siteConfig.url}${siteImages.heroBanner}`,
    description: siteConfig.description,
    email: siteConfig.email,
    telephone: siteConfig.phone,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Polokwane",
      addressRegion: "Limpopo",
      addressCountry: "ZA",
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
