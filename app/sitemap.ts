import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/constants";
import { getAllEvents, getAllNews } from "@/lib/data";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = siteConfig.url;
  const [news, events] = await Promise.all([getAllNews(), getAllEvents()]);

  const staticRoutes = [
    "",
    "/about",
    "/committee",
    "/events",
    "/olympiads",
    "/membership",
    "/resources",
    "/downloads",
    "/gallery",
    "/news",
    "/contact",
    "/privacy",
  ].map((route) => ({
    url: `${base}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1 : 0.8,
  }));

  const newsRoutes = news.map((item) => ({
    url: `${base}/news/${item.slug}`,
    lastModified: item.updatedAt,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const eventRoutes = events.map((item) => ({
    url: `${base}/events/${item.slug}`,
    lastModified: item.updatedAt,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [...staticRoutes, ...newsRoutes, ...eventRoutes];
}
