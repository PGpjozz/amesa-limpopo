import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/constants";
import { getAllEvents, getAllNews } from "@/lib/data";

export const revalidate = 3600;

function safeDate(value?: Date | null) {
  if (!value) return new Date();
  const time = value.getTime();
  return Number.isNaN(time) ? new Date() : value;
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = siteConfig.url.replace(/\/$/, "");
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: base, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${base}/about`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/olympiads`, lastModified: now, changeFrequency: "weekly", priority: 0.95 },
    { url: `${base}/events`, lastModified: now, changeFrequency: "daily", priority: 0.9 },
    { url: `${base}/membership`, lastModified: now, changeFrequency: "monthly", priority: 0.85 },
    { url: `${base}/news`, lastModified: now, changeFrequency: "daily", priority: 0.85 },
    { url: `${base}/resources`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${base}/downloads`, lastModified: now, changeFrequency: "weekly", priority: 0.85 },
    { url: `${base}/gallery`, lastModified: now, changeFrequency: "weekly", priority: 0.7 },
    { url: `${base}/committee`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/contact`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/privacy`, lastModified: now, changeFrequency: "yearly", priority: 0.2 },
  ];

  try {
    const [news, events] = await Promise.all([getAllNews(), getAllEvents()]);

    const newsRoutes: MetadataRoute.Sitemap = news.map((item) => ({
      url: `${base}/news/${item.slug}`,
      lastModified: safeDate(item.updatedAt ?? item.publishedAt),
      changeFrequency: "monthly" as const,
      priority: 0.65,
    }));

    const eventRoutes: MetadataRoute.Sitemap = events.map((item) => ({
      url: `${base}/events/${item.slug}`,
      lastModified: safeDate(item.updatedAt ?? item.date),
      changeFrequency: "weekly" as const,
      priority: 0.75,
    }));

    return [...staticRoutes, ...newsRoutes, ...eventRoutes];
  } catch (error) {
    console.error("[sitemap] dynamic entries failed, serving static routes only:", error);
    return staticRoutes;
  }
}
