import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const JUNK_PARAMS = ["ref", "genre_select", "ga_action"];

const SOLUTION_SLUGS = [
  "aircraft-hangar-tent",
  "warehouse-tent",
  "sports-tent",
  "exhibition-tent",
  "wedding-tent",
  "event-tent",
  "ramadan-tent",
];

const PRODUCT_SLUGS = [
  "pyramid-dome-tent",
  "double-decker-tent",
  "wave-tent",
  "geodesic-tent",
  "panoramic-tent",
  "arch-tent",
  "polygon-tent",
  "revolution-tent",
  "dome-tent",
  "pyramid-tent",
  "arabic-majlis-tent",
  "capsule-tent",
];

const REDIRECT_MAP: Record<string, string> = {
  // مسارات قديمة متفرقة
  "/arabic-tent/": "/products/arabic-majlis-tent/",
  "/ar/arabic-tent/": "/ar/products/arabic-majlis-tent/",
  "/fr/arabic-tent/": "/products/arabic-majlis-tent/",
  "/event-tent-rental/": "/news/event-tent-rental/",
  "/ar/event-tent-rental/": "/ar/news/event-tent-rental/",

  "/combo-pyramid-tent/": "/products/pyramid-dome-tent/",
  "/ar/combo-pyramid-tent/": "/ar/products/pyramid-dome-tent/",
  "/fr/combo-pyramid-tent/": "/products/pyramid-dome-tent/",

  "/exhibition-tents-for-sale/": "/solutions/exhibition-tent/",
  "/ar/exhibition-tents-for-sale/": "/ar/solutions/exhibition-tent/",
  "/fr/exhibition-tents-for-sale/": "/solutions/exhibition-tent/",
  "/fr/produits/luxury-arabic-majlis-tent/": "/products/arabic-majlis-tent/",
  "/fr/solutions/industries-we-serve/": "/solutions/",

  "/royal-tent/": "/solutions/",
  "/ar/royal-tent/": "/ar/solutions/",
  "/fr/royal-tent/": "/solutions/",
  "/ar/fr/royal-tent/": "/ar/",
  "/خيمة-ملكية/": "/ar/solutions/",
  "/ar/خيمة-ملكية/": "/ar/solutions/",

  "/projects/adipec-exhibition-2025/": "/projects/",
  "/ar/projects/adipec-exhibition-2025/": "/ar/projects/",

  // /ar/ar/خيمة-القبة/ بعد التطبيع بتبقى دي
  "/خيمة-القبة/": "/ar/products/dome-tent/",
  "/ar/خيمة-القبة/": "/ar/products/dome-tent/",
  "/خيمة-هرميه/": "/ar/products/pyramid-tent/",
  "/ar/خيمة-هرميه/": "/ar/products/pyramid-tent/",

  // روابط junk
  "/fr/arch-tent/'/": "/",
  "/fr/tents-faqs/'/": "/",
};

// توليد الخريطة من قوائم الـ slugs
for (const slug of SOLUTION_SLUGS) {
  REDIRECT_MAP[`/${slug}/`] = `/solutions/${slug}/`;
  REDIRECT_MAP[`/ar/${slug}/`] = `/ar/solutions/${slug}/`;
  REDIRECT_MAP[`/fr/${slug}/`] = `/solutions/${slug}/`;
  REDIRECT_MAP[`/fr/solutions/${slug}/`] = `/solutions/${slug}/`;
  REDIRECT_MAP[`/${slug}s/`] = `/solutions/${slug}/`;
  REDIRECT_MAP[`/ar/${slug}s/`] = `/ar/solutions/${slug}/`;
}

for (const slug of PRODUCT_SLUGS) {
  REDIRECT_MAP[`/${slug}/`] = `/products/${slug}/`;
  REDIRECT_MAP[`/ar/${slug}/`] = `/ar/products/${slug}/`;
  REDIRECT_MAP[`/fr/${slug}/`] = `/products/${slug}/`;
  REDIRECT_MAP[`/fr/produits/${slug}/`] = `/products/${slug}/`;
  // الجمع (-tents)
  REDIRECT_MAP[`/${slug}s/`] = `/products/${slug}/`;
  REDIRECT_MAP[`/ar/${slug}s/`] = `/ar/products/${slug}/`;
}

// /2024/08/27/ أو /ar/2025/01/05/
const DATE_ARCHIVE_RE = /^\/(ar\/)?(2024|2025|2026)\/[^/]+\/[^/]+\/$/;

function normalizePath(rawPathname: string): string {
  let p = rawPathname;
  try {
    p = decodeURIComponent(rawPathname);
  } catch {
    p = rawPathname;
  }

  p = p.toLowerCase().replace(/\/{2,}/g, "/");

  // /ar/ar/... (أي عدد مرات) -> /ar/...
  p = p.replace(/^(\/ar)+(?=\/|$)/, "/ar");

  if (!p.endsWith("/")) p += "/";
  return p;
}

export function proxy(request: NextRequest) {
  const { pathname, search, searchParams } = request.nextUrl;
  const normalized = normalizePath(pathname);

  // 0. مسار تالف
  if (normalized === "/- --/" || pathname === "/-%20--/") {
    return NextResponse.redirect(new URL("/", request.url), 308);
  }

  // 1. نحسب المسار النهائي
  let targetPath: string | null = REDIRECT_MAP[normalized] ?? null;
  
  if (!targetPath && DATE_ARCHIVE_RE.test(normalized)) {
    targetPath = normalized.startsWith("/ar/") ? "/ar/news/" : "/news/";
  }
  if (!targetPath) {
    const m = normalized.match(/^(?:\/ar)?\/fr\/(solutions|products|produits)\/([^/]+)\/$/);
    if (m) {
      targetPath = `/${m[1] === "solutions" ? "solutions" : "products"}/${m[2]}/`;
    }
  }
  if (!targetPath && normalized.startsWith("/ar/fr/")) {
    targetPath = "/ar/";
  }
  if (!targetPath && normalized.startsWith("/fr/")) {
    targetPath = "/";
  }
  if (!targetPath && /^\/ar\/ar(\/|$)/i.test(pathname)) {
    targetPath = normalized; // مجرد إزالة تكرار /ar/ar
  }

  const url = request.nextUrl.clone();
  let needsRedirect = false;
  if (targetPath) {
    url.pathname = targetPath;
    url.search = "";
    needsRedirect = true;
  } else {
    // 2. تنظيف roy1 و ?p= في الرابط الرئيسي
    const hasRoy1 = search.includes("roy1");
    const hasRootP = pathname === "/" && searchParams.has("p");

    if (hasRoy1 || hasRootP) {
      url.search = "";
      needsRedirect = true;
    } else {
      // 3. تنظيف باراميترات التتبع
      for (const param of JUNK_PARAMS) {
        if (url.searchParams.has(param)) {
          url.searchParams.delete(param);
          needsRedirect = true;
        }
      }
    }
  }

  // إضافة الـ slash في نفس القفزة (بدل redirect Next التلقائي)
  const lastSegment = url.pathname.split("/").pop() ?? "";
  const isFile = /\.[a-z0-9]+$/i.test(lastSegment);
  if (!url.pathname.endsWith("/") && !isFile) {
    url.pathname += "/";
    needsRedirect = true;
  }

  if (needsRedirect) {
  let finalPath = url.pathname;
  if (!finalPath.endsWith("/") && !isFile) {
    finalPath += "/";
  }
  if (finalPath === pathname && url.search === search) {
    return NextResponse.next();
  }
  const redirectUrl = new URL(finalPath + url.search, request.url);
  return NextResponse.redirect(redirectUrl, 308);
}

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/|_vercel/|\\.well-known/|favicon.ico|api/|Admin/).*)"],
};