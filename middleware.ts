import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

/**
 * Legacy `?lang=en` → `/en`. Path is the primary locale signal.
 */
export function middleware(request: NextRequest) {
  const { pathname, searchParams } = request.nextUrl;
  if (searchParams.get("lang") === "en" && pathname !== "/en") {
    const url = request.nextUrl.clone();
    url.pathname = "/en";
    url.searchParams.delete("lang");
    return NextResponse.redirect(url);
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/", "/en"],
};
