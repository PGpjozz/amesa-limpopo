import type { Metadata } from "next";
import { siteConfig } from "@/lib/constants";
import { siteImages } from "@/lib/images";

export const siteKeywords = [
  "AMESA Limpopo",
  "AMESA",
  "amesalimpopo.org.za",
  "Association for Mathematics Education of South Africa",
  "mathematics education Limpopo",
  "maths education South Africa",
  "Limpopo mathematics olympiad",
  "maths olympiad Limpopo",
  "mathematics olympiad South Africa",
  "mathematics teacher workshops Limpopo",
  "mathematics conference Limpopo",
  "Polokwane mathematics teachers",
  "AMESA question papers",
  "mathematics circulars Limpopo",
  "mathematics publications Limpopo",
  "mathematics presentations Limpopo",
  "AMESA membership Limpopo",
  "FET mathematics Limpopo",
  "University of Limpopo AMESA",
] as const;

const DEFAULT_OG_IMAGE_PATH = "/opengraph-image";

type PageSeoInput = {
  title: string;
  description: string;
  path?: string;
  image?: string;
  imageAlt?: string;
  keywords?: string[];
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  authors?: string[];
  noIndex?: boolean;
};

function absoluteUrl(path = "/") {
  const base = siteConfig.url.replace(/\/$/, "");
  if (!path || path === "/") return base;
  return `${base}${path.startsWith("/") ? path : `/${path}`}`;
}

function defaultOgImageUrl() {
  return absoluteUrl(DEFAULT_OG_IMAGE_PATH);
}

function absoluteImage(image?: string) {
  if (!image) return defaultOgImageUrl();
  if (image.startsWith("http")) return image;
  return absoluteUrl(image);
}

const twitterMeta = {
  site: siteConfig.twitterHandle,
  creator: siteConfig.twitterHandle,
} as const;

export function createPageMetadata({
  title,
  description,
  path = "/",
  image,
  imageAlt,
  keywords = [...siteKeywords],
  type = "website",
  publishedTime,
  modifiedTime,
  authors,
  noIndex = false,
}: PageSeoInput): Metadata {
  const url = absoluteUrl(path);
  const ogImage = absoluteImage(image);
  const fullTitle = title === siteConfig.name ? title : undefined;

  return {
    title: fullTitle ?? title,
    description,
    keywords: [...keywords],
    authors: authors?.map((name) => ({ name })) ?? [{ name: siteConfig.name }],
    creator: siteConfig.name,
    publisher: siteConfig.name,
    category: "Education",
    alternates: {
      canonical: url,
      languages: {
        "en-ZA": url,
        en: url,
        "x-default": url,
      },
    },
    openGraph: {
      type,
      locale: "en_ZA",
      url,
      siteName: siteConfig.name,
      title: fullTitle ?? `${title} | ${siteConfig.name}`,
      description,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: imageAlt ?? title,
          type: ogImage.endsWith(".png") ? "image/png" : undefined,
        },
      ],
      ...(type === "article"
        ? {
            publishedTime,
            modifiedTime,
            authors: authors ?? [siteConfig.name],
          }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      site: twitterMeta.site,
      creator: twitterMeta.creator,
      title: fullTitle ?? `${title} | ${siteConfig.name}`,
      description,
      images: [ogImage],
    },
    robots: noIndex
      ? { index: false, follow: false, nocache: true }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
            "max-video-preview": -1,
          },
        },
  };
}

export function createNotFoundMetadata(title = "Page not found"): Metadata {
  return createPageMetadata({
    title,
    description: "The page you requested could not be found on the AMESA Limpopo website.",
    path: "/404",
    noIndex: true,
  });
}

export function jsonLdScript(data: Record<string, unknown> | Record<string, unknown>[]) {
  return {
    __html: JSON.stringify(data).replace(/</g, "\\u003c"),
  };
}

export function organizationJsonLd() {
  return {
    "@type": "EducationalOrganization",
    "@id": `${absoluteUrl("/")}#organization`,
    name: siteConfig.name,
    alternateName: siteConfig.fullName,
    url: absoluteUrl("/"),
    logo: absoluteImage(siteImages.logo),
    image: absoluteImage(siteImages.heroBanner),
    description: siteConfig.description,
    email: siteConfig.email,
    telephone: siteConfig.phone,
    sameAs: [
      siteConfig.links.facebook,
      siteConfig.links.twitter,
      siteConfig.links.youtube,
      siteConfig.links.linkedin,
      siteConfig.nationalUrl,
    ],
    address: {
      "@type": "PostalAddress",
      streetAddress: "University of Limpopo, Turfloop Campus",
      addressLocality: "Polokwane",
      addressRegion: "Limpopo",
      addressCountry: "ZA",
    },
    areaServed: {
      "@type": "AdministrativeArea",
      name: "Limpopo",
    },
  };
}

export function websiteJsonLd() {
  return {
    "@type": "WebSite",
    "@id": `${absoluteUrl("/")}#website`,
    url: absoluteUrl("/"),
    name: siteConfig.name,
    alternateName: siteConfig.fullName,
    description: siteConfig.description,
    publisher: { "@id": `${absoluteUrl("/")}#organization` },
    inLanguage: "en-ZA",
    copyrightHolder: { "@id": `${absoluteUrl("/")}#organization` },
  };
}

export function globalJsonLdGraph() {
  return {
    "@context": "https://schema.org",
    "@graph": [organizationJsonLd(), websiteJsonLd()],
  };
}

export function faqJsonLd(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function contactPageJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: `Contact ${siteConfig.name}`,
    url: absoluteUrl("/contact"),
    description: `Contact ${siteConfig.name} for olympiads, workshops, membership, and partnership enquiries.`,
    mainEntity: { "@id": `${absoluteUrl("/")}#organization` },
  };
}

export function aboutPageJsonLd(description: string) {
  return {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: `About ${siteConfig.name}`,
    url: absoluteUrl("/about"),
    description,
    about: { "@id": `${absoluteUrl("/")}#organization` },
    isPartOf: { "@id": `${absoluteUrl("/")}#website` },
  };
}

export function itemListJsonLd(input: {
  name: string;
  path: string;
  items: { name: string; path?: string; url?: string }[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: input.name,
    url: absoluteUrl(input.path),
    numberOfItems: input.items.length,
    itemListElement: input.items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      ...(item.url || item.path
        ? { item: item.url ?? absoluteUrl(item.path!) }
        : {}),
    })),
  };
}

export function imageGalleryJsonLd(input: {
  name: string;
  path: string;
  images: { title: string; url: string }[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "ImageGallery",
    name: input.name,
    url: absoluteUrl(input.path),
    associatedMedia: input.images.map((image) => ({
      "@type": "ImageObject",
      name: image.title,
      contentUrl: image.url.startsWith("http") ? image.url : absoluteUrl(image.url),
    })),
  };
}

export function committeeJsonLd(
  members: {
    name: string;
    position: string;
    email?: string | null;
    phone?: string | null;
    photoUrl?: string | null;
  }[],
) {
  return {
    "@context": "https://schema.org",
    "@graph": members.map((member) => ({
      "@type": "Person",
      name: member.name,
      jobTitle: member.position,
      ...(member.email ? { email: member.email } : {}),
      ...(member.phone ? { telephone: member.phone } : {}),
      ...(member.photoUrl
        ? {
            image: member.photoUrl.startsWith("http")
              ? member.photoUrl
              : absoluteUrl(member.photoUrl),
          }
        : {}),
      worksFor: { "@id": `${absoluteUrl("/")}#organization` },
    })),
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function articleJsonLd(input: {
  title: string;
  description: string;
  path: string;
  image?: string | null;
  publishedAt?: Date | null;
  updatedAt?: Date | null;
  author?: string | null;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: input.title,
    description: input.description,
    url: absoluteUrl(input.path),
    image: absoluteImage(input.image || undefined),
    datePublished: input.publishedAt?.toISOString(),
    dateModified: (input.updatedAt ?? input.publishedAt)?.toISOString(),
    author: {
      "@type": "Organization",
      name: input.author || siteConfig.name,
    },
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
      logo: {
        "@type": "ImageObject",
        url: absoluteImage(siteImages.logo),
      },
    },
    mainEntityOfPage: absoluteUrl(input.path),
  };
}

export function eventJsonLd(input: {
  title: string;
  description: string;
  path: string;
  date: Date;
  time?: string | null;
  venue?: string | null;
  image?: string | null;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Event",
    name: input.title,
    description: input.description,
    url: absoluteUrl(input.path),
    startDate: input.date.toISOString(),
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    eventStatus: "https://schema.org/EventScheduled",
    image: absoluteImage(input.image || undefined),
    location: {
      "@type": "Place",
      name: input.venue || "Limpopo, South Africa",
      address: {
        "@type": "PostalAddress",
        addressRegion: "Limpopo",
        addressCountry: "ZA",
      },
    },
    organizer: {
      "@type": "EducationalOrganization",
      name: siteConfig.name,
      url: absoluteUrl("/"),
    },
  };
}

export { absoluteUrl };
