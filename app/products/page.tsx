import { Sparkles } from "lucide-react";
import Navbar from "@/components/Navbar";
import AboutScrollReveal from "@/components/AboutScrollReveal";
import Footer from "@/components/Footer";
import { productsDatabase } from "@/app/data/products.En";
import { client } from "@/app/lib/sanity";
import ProductsCatalogClient from "@/components/ProductsCatalogClient";
import type { Metadata } from "next";

export const revalidate = 60;

async function getSanityProducts() {
  try {
    const query = `*[_type in ["productsEn", "productEn"] && defined(slug.current)]{
      titleEn,
      categoryEn,
      summaryEn,
      topBadges,
      "windSpeed": coalesce(engineeringDataSheet.windLoad, "120 km/h Wind"),
      "slug": slug.current,
      "catalogImage": catalogImage.asset->url,
      "coverImage": coverImage.asset->url,
      "image": coalesce(catalogImage.asset->url, coverImage.asset->url, heroImageUrl)
    }`;

    const sanityData = await client.fetch(query, {}, { next: { revalidate: 60 } });

    return (sanityData || []).map((item: any) => {
      const local = productsDatabase.find((p) => p.slug === item.slug);

      return {
        slug: item.slug,
        name: item.titleEn || local?.name || "Custom Architectural Structure",
        tagline: item.summaryEn || local?.tagline || "Engineered architectural tent solution.",
        category: item.categoryEn || (local as any)?.category || "Architectural Structures",
        catalogImage: item.catalogImage || (local as any)?.catalogImage || item.image || local?.heroImage,
        heroImage: item.coverImage || local?.heroImage || item.image,
        windSpeed: item.windSpeed || (local as any)?.windSpeed || "120 km/h Wind",
        catalogBadge: (local as any)?.catalogBadge || "Clear Span",
        badge: item.topBadges?.[0] || (local as any)?.badge || "DIN 4102 B1",
        models: (local as any)?.models || ["Model 1", "Model 2"]
      };
    });
  } catch (error) {
    console.error("Error fetching Sanity products:", error);
    return [];
  }
}

const BASE_URL = "https://baitalnokhada.com";

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "Architectural Luxury Tents & Tensile Structures Catalog | Bait Al Nokhada",
    description: "Explore our comprehensive catalog of clear-span event tents, geodesic domes, and industrial structures manufactured in the UAE by Bait Al Nokhada.",
    alternates: {
      canonical: `${BASE_URL}/products/`,
      languages: {
        "en-AE": `${BASE_URL}/products/`,
        "ar-AE": `${BASE_URL}/ar/products/`,
        "x-default": `${BASE_URL}/products/`,
      },
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-snippet": -1,
        "max-video-preview": -1,
        "max-image-preview": "large",
      },
    },
    openGraph: {
      type: "website",
      locale: "en_AE",
      alternateLocale: ["ar_AE"],
      url: `${BASE_URL}/products/`,
      siteName: "Bait Al Nokhada Tents Factory",
      title: "Architectural Luxury Tents & Tensile Structures Catalog | Bait Al Nokhada",
      description: "Explore our comprehensive catalog of clear-span event tents, geodesic domes, and industrial structures manufactured in the UAE.",
    },
  };
}

export default async function ProductsCatalogPage() {
  const sanityProducts = await getSanityProducts();
  
  // فلترة المنتجات المحلية لمنع التكرار وعرض داتا الكتالوج الإنجليزية النظيفة
  const sanitySlugs = new Set(sanityProducts.map((p: any) => p.slug));
  const remainingLocal = productsDatabase
    .filter((lp: any) => !sanitySlugs.has(lp.slug))
    .map((lp: any) => ({
      slug: lp.slug,
      name: lp.name,
      tagline: lp.tagline,
      category: lp.category || "Architectural Structures",
      catalogImage: (lp as any).catalogImage || lp.heroImage,
      heroImage: lp.heroImage || "https://images.unsplash.com/photo-1540575467063-178a50c2df87",
      windSpeed: lp.windSpeed || "120 km/h Wind",
      catalogBadge: (lp as any).catalogBadge || "Clear Span",
      badge: (lp as any).badge || "DIN 4102 B1",
      models: lp.models || ["Model 1", "Model 2"]
    }));

  const allProducts = [...sanityProducts, ...remainingLocal];

  const catalogSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Organization", "LocalBusiness"],
        "@id": `${BASE_URL}/#organization`,
        "name": "Bait Al Nokhada",
        "url": BASE_URL,
        "logo": `${BASE_URL}/logo.png`
      },
      {
        "@type": "WebSite",
        "@id": `${BASE_URL}/#website`,
        "url": BASE_URL,
        "name": "Bait Al Nokhada Tents Factory",
        "publisher": { "@id": `${BASE_URL}/#organization` },
        "inLanguage": "en-AE"
      },
      {
        "@type": "CollectionPage",
        "@id": `${BASE_URL}/products/#webpage`,
        "url": `${BASE_URL}/products/`,
        "name": "Architectural Luxury Tents & Tensile Structures Catalog | Bait Al Nokhada",
        "description": "Explore our comprehensive catalog of clear-span event tents, geodesic domes, and industrial structures manufactured in the UAE.",
        "inLanguage": "en-AE",
        "isPartOf": {
          "@id": `${BASE_URL}/#website`
        }
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${BASE_URL}/products/#breadcrumb`,
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Home",
            "item": `${BASE_URL}/`
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": "Products Catalog",
            "item": `${BASE_URL}/products/`
          }
        ]
      },
      {
        "@type": "ItemList",
        "url": `${BASE_URL}/products/`,
        "numberOfItems": allProducts.length,
        "itemListElement": allProducts.map((product, index) => ({
          "@type": "ListItem",
          "position": index + 1,
          "item": {
            "@type": "Product",
            "name": product.name,
            "description": product.tagline,
            "image": product.heroImage || product.catalogImage,
            "url": `${BASE_URL}/products/${product.slug}/`
          }
        }))
      }
    ]
  };

  return (
    <main dir="ltr" className="min-h-screen bg-[#FDFCF7] text-[#090D16] selection:bg-[#df9d17] selection:text-white font-sans text-left">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(catalogSchema) }}
      />

      <Navbar />
      <AboutScrollReveal />

      <section className="relative pt-32 sm:pt-36 pb-12 sm:pb-16 px-4 sm:px-6 lg:px-8 border-b border-slate-200/60 overflow-hidden bg-[#FDFCF7]">
        <div
          className="absolute inset-0 opacity-[0.03] pointer-events-none"
          style={{ backgroundImage: "radial-gradient(#df9d17 1px, transparent 1px)", backgroundSize: "36px 36px" }}
        />
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-[#df9d17]/5 blur-[180px] rounded-full pointer-events-none" />

        <div className="scroll-item site-container max-w-7xl mx-auto w-full text-center space-y-5 relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-[10px] sm:text-[11px] font-mono font-bold tracking-widest uppercase bg-[#df9d17]/10 text-[#df9d17] border border-[#df9d17]/30 shadow-xs">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Over 30 Years of Excellence in Tent Manufacturing & Supply</span>
          </div>

          <h1 className="text-[26px] sm:text-5xl lg:text-6xl font-black tracking-tight text-[#0B1220] leading-[1.2] sm:leading-tight font-heading">
            Architectural Luxury Tent Solutions <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#fbc200] via-[#e6b224] to-[#df9d17]">
              for Events & Megaprojects
            </span>
          </h1>

          <p className="text-slate-600 text-[15px] sm:text-base max-w-3xl mx-auto font-normal leading-relaxed">
            Backed by over 30 years of manufacturing excellence, Bait Al Nokhada is a premier tent supplier delivering clear-span modular structures for world-class exhibitions, summits, and corporate events across the UAE, Saudi Arabia, and the GCC. Engineered to withstand demanding desert climates, our portfolio spans high-peak pavilions, giant clear-span halls, and futuristic domes available for short-term rental or permanent direct purchase. Explore our engineering collections below.
          </p>
        </div>
      </section>

      {/* المكون التفاعلي للبحث وعرض الكروت */}
      <ProductsCatalogClient initialProducts={allProducts} />

      <Footer />
    </main>
  );
}