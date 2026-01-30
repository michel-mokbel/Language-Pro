import createMiddleware from "next-intl/middleware";
import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { routing } from "./i18n/routing";

const intlMiddleware = createMiddleware(routing);

const isPublicRoute = createRouteMatcher([
  "/",
  "/en",
  "/ar",
  "/api/webhooks/stripe",
]);

export default clerkMiddleware(async (auth, req: NextRequest) => {
  const intlResponse = intlMiddleware(req);
  if (intlResponse) {
    if (intlResponse.status === 307 || intlResponse.status === 308) {
      return intlResponse;
    }
  }
  if (!isPublicRoute(req)) {
    await auth.protect();
  }
  return intlResponse ?? NextResponse.next();
});

export const config = {
  matcher: [
    "/((?!api|_next|_vercel|.*\\..*).*)",
    "/",
    "/(en|ar)/:path*",
  ],
};
