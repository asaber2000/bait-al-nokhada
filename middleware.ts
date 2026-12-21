import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const JUNK_PARAMS = ["ref", "genre_select", "ga_action"];

// خريطة التحويل المباشر لكل المسارات القديمة الظاهرة في الفحص (قفزة واحدة 308 -> 200)
const REDIRECT_MAP: Record<string, string> = {
  // Arabic / Majlis tents
  "/arabic-tent/": "/products/arabic-majlis-tent/",
  "/arabic-majlis-tent/": "/products/arabic-majlis-tent/",
  "/arabic-majlis-tents/": "/products/arabic-majlis-tent/",
  "/ar/arabic-tent/": "/ar/products/arabic-majlis-tent/",
  "/ar/arabic-majlis-tents/": "/ar/products/arabic-majlis-tent/",
  "/fr/produits/luxury-arabic-majlis-tent/": "/products/arabic-majlis-tent/",

  // Event & news
  "/event-tent/": "/solutions/event-tent/",
  "/event-tent-rental/": "/news/event-tent-rental/",
  "/projects/adipec-exhibition-2025/": "/projects/",

  // Products
  "/capsule-tent/": "/products/capsule-tent/",
  "/fr/capsule-tent/": "/products/capsule-tent/",
  "/polygon-tent/": "/products/polygon-tent/",
  "/panoramic-tent/": "/products/panoramic-tent/",
  "/fr/panoramic-tent/": "/products/panoramic-tent/",
  "/double-decker-tent/": "/products/double-decker-tent/",
  "/ar/double-decker-tent/": "/ar/products/double-decker-tent/",
  "/fr/double-decker-tent/": "/products/double-decker-tent/",
  "/arch-tent/": "/products/arch-tent/",
  "/ar/arch-tent/": "/ar/products/arch-tent/",
  "/fr/arch-tent/": "/products/arch-tent/",
  "/pyramid-tent/": "/products/pyramid-tent/",
  "/ar/pyramid-tent/": "/ar/products/pyramid-tent/",
  "/fr/pyramid-tent/": "/products/pyramid-tent/",
  "/ar/pyramid-dome-tent/": "/ar/products/pyramid-dome-tent/",
  "/ar/combo-pyramid-tent/": "/ar/products/pyramid-dome-tent/",
  "/dome-tent/": "/products/dome-tent/",
  "/revolution-tent/": "/products/revolution-tent/",

  // Solutions
  "/ramadan-tent/": "/solutions/ramadan-tent/",
  "/fr/solutions/ramadan-tent/": "/solutions/ramadan-tent/",
  "/fr/solutions/industries-we-serve/": "/solutions/",
  "/wedding-tent/": "/solutions/wedding-tent/",
  "/ar/wedding-tent/": "/ar/solutions/wedding-tent/",
  "/fr/wedding-tent/": "/solutions/wedding-tent/",
  "/aircraft-hangar-tent/": "/solutions/aircraft-hangar-tent/",
  "/exhibition-tents-for-sale/": "/solutions/exhibition-tent/",
  "/ar/exhibition-tent/": "/ar/solutions/exhibition-tent/",
  "/royal-tent/": "/solutions/",
  "/ar/royal-tent/": "/ar/solutions/",
  "/fr/royal-tent/": "/solutions/",
  "/ar/خيمة-ملكية/": "/ar/solutions/",

  // Locale duplicates & legacy junk paths
  "/ar/fr/royal-tent/": "/ar/",
  "/fr/arch-tent/'/": "/",
  "/fr/tents-faqs/'/": "/",
};

function normalizePath(rawPathname: string): string {
  let decoded = rawPathname;
  try {
    decoded = decodeURIComponent(rawPathname);
  } catch {
    decoded = rawPathname;
  }

  let clean = decoded.toLowerCase();

  // إزالة تكرار /ar/ar/ في البداية
  while (clean.startsWith("/ar/ar/")) {
    clean = clean.replace(/^\/ar\/ar\//, "/ar/");
  }
  if (clean === "/ar/ar" || clean === "/ar/ar/") {
    return "/ar/";
  }

  // إزالة شرطة مائلة مكررة وتوحيد النهاية بـ /
  clean = clean.replace(/\/{2,}/g, "/");
  if (!clean.endsWith("/")) {
    clean += "/";
  }

  return clean;
}

export function middleware(request: NextRequest) {
  const { pathname, search, searchParams } = request.nextUrl;

  // 0. Malformed legacy path with dashes/spaces
  const normalized = normalizePath(pathname);
  if (normalized === "/- --/" || pathname === "/-%20--/") {
    return NextResponse.redirect(new URL("/", request.url), 308);
  }

  // 1. Direct single-hop redirect for known legacy/polluted paths
  const directTarget = REDIRECT_MAP[normalized];
  if (directTarget) {
    const targetUrl = request.nextUrl.clone();
    targetUrl.pathname = directTarget;
    targetUrl.search = "";
    return NextResponse.redirect(targetUrl, 308);
  }

  // 2. Clean roy1 or legacy root ?p= in a single 308
  const hasRoy1 = search.includes("roy1");
  const hasRootP = pathname === "/" && searchParams.has("p");
  if (hasRoy1 || hasRootP) {
    const cleanUrl = request.nextUrl.clone();
    cleanUrl.search = "";
    return NextResponse.redirect(cleanUrl, 308);
  }

  // 3. Strip known tracking/scanner query params in a single 308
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