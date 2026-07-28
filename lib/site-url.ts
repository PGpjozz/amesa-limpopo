/** Canonical public origin used in metadata, sitemap, robots, and JSON-LD. */
export const PRODUCTION_SITE_URL = "https://www.amesalimpopo.org.za";

/**
 * Prefer the www host so canonical URLs match Vercel's apex → www redirect
 * and avoid duplicate apex/www indexing.
 */
export function normalizeSiteUrl(raw: string) {
  const trimmed = raw.trim().replace(/\/$/, "");
  if (!trimmed) return PRODUCTION_SITE_URL;

  const withProtocol = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;

  try {
    const url = new URL(withProtocol);
    if (url.hostname === "amesalimpopo.org.za") {
      url.hostname = "www.amesalimpopo.org.za";
    }
    url.protocol = "https:";
    url.pathname = "";
    url.search = "";
    url.hash = "";
    return url.origin;
  } catch {
    return trimmed;
  }
}

/** Resolve the public site origin for canonical URLs, sitemap, and JSON-LD. */
export function getSiteUrl() {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicit && !explicit.includes("localhost")) {
    return normalizeSiteUrl(explicit);
  }

  if (process.env.VERCEL_ENV === "production") {
    return PRODUCTION_SITE_URL;
  }

  const production = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (production) {
    return normalizeSiteUrl(production);
  }

  const vercel = process.env.VERCEL_URL?.trim();
  if (vercel) {
    return normalizeSiteUrl(vercel);
  }

  if (explicit) {
    return explicit.replace(/\/$/, "");
  }

  return "http://localhost:3000";
}
