import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const pollutedPaths = [
  "/news/event-tent-rental/",
  "/news/tent-rental/", // مثال لأي مسار تاني يظهر
];

export function middleware(request: NextRequest) {
  const { pathname, search } = request.nextUrl;

  if (pollutedPaths.includes(pathname) && search.includes("roy1")) {
    return NextResponse.redirect(new URL(pathname, request.url), 308);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/news/event-tent-rental/", "/news/tent-rental/"],
};