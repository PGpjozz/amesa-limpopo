/** Canonical public origin used in metadata, sitemap, robots, and JSON-LD. */
export const PRODUCTION_SITE_URL = "https://www.amesalimpopo.org.za";

export const CANONICAL_HOST = new URL(PRODUCTION_SITE_URL).host;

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
    if (url.hostname.endsWith(".vercel.app")) {
      return PRODUCTION_SITE_URL;
    }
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

function isLocalhost(url: string) {
  return url.includes("localhost") || url.includes("127.0.0.1");
}

function isVercelPreviewHost(url: string) {
  return url.includes(".vercel.app");
}

/** Resolve the public site origin for canonical URLs, sitemap, and JSON-LD. */
export function getSiteUrl() {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim();

  // Production must always advertise the custom domain — never *.vercel.app.
  if (process.env.VERCEL_ENV === "production") {
    if (explicit && !isLocalhost(explicit) && !isVercelPreviewHost(explicit)) {
      return normalizeSiteUrl(explicit);
    }
    return PRODUCTION_SITE_URL;
  }

  if (explicit && !isLocalhost(explicit)) {
    return normalizeSiteUrl(explicit);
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

export function requestHostname(request: Request) {
  const forwarded = request.headers.get("x-forwarded-host");
  const host = forwarded?.split(",")[0]?.trim() ?? request.headers.get("host") ?? "";
  return host.split(":")[0].toLowerCase();
}

export function shouldRedirectToCanonicalHost(hostname: string) {
  if (!hostname || hostname === CANONICAL_HOST) return false;
  return hostname.endsWith(".vercel.app") || hostname === "amesalimpopo.org.za";
}
