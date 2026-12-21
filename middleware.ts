import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const JUNK_PARAMS = ["ref", "genre_select", "ga_action"];

export function middleware(request: NextRequest) {
  const { pathname, search, searchParams } = request.nextUrl;

  // 0. Handle malformed legacy path with dashes/spaces
  const decodedPath = decodeURIComponent(pathname);
  if (decodedPath === "/- --/" || pathname === "/-%20--/") {
    return NextResponse.redirect(new URL("/", request.url), 308);
  }

  // 1. Remove polluted roy1 query string completely
  if (search.includes("roy1")) {
    const cleanUrl = request.nextUrl.clone();
    cleanUrl.search = "";
    return NextResponse.redirect(cleanUrl, 308);
  }
  

  // 2. Handle legacy WordPress ?p= URLs on root domain
  if (pathname === "/" && searchParams.has("p")) {
    return NextResponse.redirect(new URL("/", request.url), 308);
  }

  // 3. Strip known tracking/scanner query parameters
  let modified = false;
  const cleanUrl = request.nextUrl.clone();
  for (const param of JUNK_PARAMS) {
    if (cleanUrl.searchParams.has(param)) {
      cleanUrl.searchParams.delete(param);
      modified = true;
    }
  }

  if (modified) {
    return NextResponse.redirect(cleanUrl, 308);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|api/|Admin/).*)",
  ],
};

