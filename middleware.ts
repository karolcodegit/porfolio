import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

/**
 * Legacy `?lang=en` → English path. Path is the primary locale signal.
 */
export function middleware(request: NextRequest) {
  const { pathname, searchParams } = request.nextUrl;
  if (searchParams.get("lang") !== "en") {
    return NextResponse.next();
  }

  const url = request.nextUrl.clone();
  url.searchParams.delete("lang");

  if (pathname === "/ceea-ecosystem") {
    url.pathname = "/en/ceea-ecosystem";
    return NextResponse.redirect(url);
  }

  if (pathname !== "/en" && pathname !== "/en/ceea-ecosystem") {
    url.pathname = "/en";
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/", "/en", "/ceea-ecosystem", "/en/ceea-ecosystem"],
};
