import NextAuth from "next-auth";
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { authConfig } from "@/lib/auth.config";
import {
  PRODUCTION_SITE_URL,
  shouldRedirectToCanonicalHost,
} from "@/lib/site-url";

const { auth } = NextAuth(authConfig);

function redirectToCanonicalHost(request: NextRequest) {
  if (process.env.VERCEL_ENV !== "production") return null;

  const forwarded = request.headers.get("x-forwarded-host");
  const host = forwarded?.split(",")[0]?.trim() ?? request.headers.get("host") ?? "";
  const hostname = host.split(":")[0].toLowerCase();

  if (!shouldRedirectToCanonicalHost(hostname)) return null;

  const destination = new URL(request.nextUrl.pathname + request.nextUrl.search, PRODUCTION_SITE_URL);
  return NextResponse.redirect(destination, 308);
}

export default auth((request) => {
  const redirect = redirectToCanonicalHost(request);
  if (redirect) return redirect;
  return NextResponse.next();
});

export const config = {
  matcher: [
    /*
     * Redirect vercel.app / apex → www before page render.
     * Skip static assets so images/PDFs still load during migration.
     */
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico|pdf|woff2?)$).*)",
  ],
};
