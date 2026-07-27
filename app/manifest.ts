import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/constants";
import { siteImages } from "@/lib/images";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: siteConfig.fullName,
    short_name: siteConfig.name,
    description: siteConfig.description,
    start_url: "/",
    display: "standalone",
    background_color: "#F4F7FB",
    theme_color: "#C8102E",
    lang: "en-ZA",
    icons: [
      {
        src: siteImages.logo,
        sizes: "192x192",
        type: "image/jpeg",
        purpose: "any",
      },
      {
        src: siteImages.logo,
        sizes: "512x512",
        type: "image/jpeg",
        purpose: "any",
      },
    ],
  };
}
