import type { Metadata } from "next";
import { ArrowRight, Video, Boxes } from "lucide-react";
import Image from "next/image";
import { notFound } from "next/navigation";
import Link from "next/link";
import Navbar from "@/components-ar/components/Navbar.Ar";
import Footer from "@/components-ar/components/Footer.Ar";
import { projectsDatabase } from "@/app/data/projects.Ar";
import { client } from "@/app/lib/sanity";
import ProjectInteractiveMedia from "@/components-ar/components/ProjectInteractiveMedia";
import SmartVideoPlayer from "@/components/SmartVideoPlayer";

export const revalidate = 60; // كاش سريع جداً ومحدث كل دقيقة

// دالة جلب المشروع من سانتي أو البيانات المحلية كـ Server Component
async function getProjectData(slug: string) {
  try {
    const query = `*[_type in ["project", "projectAr", "projectsAr"] && slug.current == $slug][0]{
      titleAr,
      clientAr,
      locationAr,
      year,
      coveredArea,
      categoryAr,
      scopeOfWorkAr,
      engineeringChallengeAr,
      tentsUsedAr,
      specs {
        netArea,
        wallSystem,
        roofFinish,
        acSystem
      },
      "coverImage": image.asset->url,
      videoUrl,
      videoUrlAr,
      youtubeUrl,
      "galleryImages": projectGallery[]{
        "url": asset->url,
        "caption": coalesce(caption, "توثيق ميداني"),
        "type": coalesce(type, "هيكل إنشائي")
      },
      comparison {
        "before": beforeImage.asset->url,
        "after": afterImage.asset->url
      },
      _createdAt,
      _updatedAt,
        seo {
        metaTitle,
        metaDescription,
        breadcrumbTitle,
        canonicalUrl,
        robots {
          noIndex,
          noFollow
        }
      }
    }`;

    const sanityItem = await client.fetch(query, { slug }, { next: { revalidate: 60 } });

    if (sanityItem) {
      return {
        rawCreatedAt: sanityItem._createdAt || "2025-10-01T10:00:00+04:00",
        rawUpdatedAt: sanityItem._updatedAt || sanityItem._createdAt || "2026-11-16T10:50:00+04:00",
        titleAr: sanityItem.titleAr,
        clientAr: sanityItem.clientAr || "جهة معتمدة",
        locationAr: sanityItem.locationAr || "الإمارات",
        year: sanityItem.year || "2026",
        coveredArea: sanityItem.coveredArea || "مساحة مخصصة",
        categoryAr: sanityItem.categoryAr || "مشاريع معمارية كبرى",
        scopeOfWorkAr: sanityItem.scopeOfWorkAr || "توريد وتركيب وتسليم تسليم مفتاح.",
        engineeringChallengeAr: sanityItem.engineeringChallengeAr || "تم تنفيذ المشروع وفق أعلى المعايير الهندسية ومعايير السلامة العالمية.",
        tentsUsedAr: sanityItem.tentsUsedAr || [],
        specs: {
          netArea: sanityItem.specs?.netArea || sanityItem.coveredArea || "حسب المخطط",
          wallSystem: sanityItem.specs?.wallSystem || "هياكل ألمنيوم معيارية وألواح حماية",
          roofFinish: sanityItem.specs?.roofFinish || "أقمشة PVC مزدوجة الطبقات عازلة",
          acSystem: sanityItem.specs?.acSystem || "أنظمة تكييف متكاملة"
        },
        coverImage: sanityItem.coverImage || "https://images.unsplash.com/photo-1540575467063-178a50c2df87",
        videoUrl: sanityItem.videoUrlAr || sanityItem.videoUrl || sanityItem.youtubeUrl || "",
        galleryImages: sanityItem.galleryImages || [],
        comparison: sanityItem.comparison?.before && sanityItem.comparison?.after ? sanityItem.comparison : null,
        seo: sanityItem.seo || null
      };
    }
  } catch (error) {
    console.error("Error fetching project from Sanity:", error);
  }

  // البحث في المحلي عند عدم العثور عليه في سانتي
  const cleanSlug = slug.toLowerCase().trim();
  const localMatch = projectsDatabase.find((p) => p.slug.toLowerCase().trim() === cleanSlug);

  if (localMatch) {
    return {
      rawCreatedAt: "2025-10-01T10:00:00+04:00",
      rawUpdatedAt: "2026-11-16T10:50:00+04:00",
      titleAr: localMatch.title,
      clientAr: localMatch.client,
      locationAr: `${localMatch.city}، ${localMatch.country}`,
      year: localMatch.year,
      coveredArea: localMatch.area,
      categoryAr: localMatch.category,
      sectionTitleAr: localMatch.sectionTitle || "مراحل التنفيذ وتسليم المشروع",
      scopeOfWorkAr: localMatch.description,
      challengeTitleAr: localMatch.challengeTitle || "التحدي الهندسي والحل الميداني المنفذ",
      engineeringChallengeAr: localMatch.challengeAndSolution,
      deliveryHighlightsAr: localMatch.deliveryHighlights || [],
      tentsUsedAr: localMatch.relatedProducts ? localMatch.relatedProducts.map((p: any) => p.name) : [],
      specs: localMatch.specs && localMatch.specs.length > 0
        ? localMatch.specs
        : [
          { label: "المساحة الصافية", value: localMatch.area },
          { label: "نظام الجدران", value: "هياكل ألمنيوم معيارية وألواح حماية" },
          { label: "تشطيب السقف", value: "أغشية PVC مزدوجة الطبقات عازلة" },
          { label: "نظام التكييف", value: "تكييف مركزي عالي الكفاءة" }
        ],
      coverImage: localMatch.coverImage,
      videoUrl: localMatch.videoUrl
        ? localMatch.videoUrl
        : (localMatch.youtubeVideoId ? `https://www.youtube.com/watch?v=${localMatch.youtubeVideoId}` : ""),
      galleryImages: localMatch.galleryImages || [],
      comparison: localMatch.beforeAfter ? {
        before: localMatch.beforeAfter.before,
        after: localMatch.beforeAfter.after
      } : null,
      seo: (localMatch as any)?.seo || null
    };
  }

  return null;
}

// توليد الميتا داتا والـ SEO ديناميكياً بناءً على ما يُكتب في Sanity
const BASE_URL = "https://baitalnokhada.com";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectData(slug);

  if (!project) {
    return {
      title: "المشروع غير موجود | بيت النوخذة",
      robots: { index: false, follow: false },
    };
  }

  const metaTitle =
    project.seo?.metaTitle ||
    `${project.titleAr} | دراسة حالة وتنفيذ ميداني | بيت النوخذة`;
  const rawDesc =
    project.seo?.metaDescription ||
    project.scopeOfWorkAr ||
    "استكشف تفاصيل المشروع الهندسي ومراحل التنفيذ الميداني من مصنع بيت النوخذة للخيام.";
  const metaDescription =
    rawDesc.length > 160 ? `${rawDesc.slice(0, 157)}...` : rawDesc;

  const canonicalUrl = `${BASE_URL}/ar/projects/${slug}/`;
  const enUrl = `${BASE_URL}/projects/${slug}/`;

  const keywords: string[] = Array.isArray(project.seo?.focusKeywords)
    ? project.seo.focusKeywords
    : [
        project.titleAr,
        `${project.categoryAr} الإمارات`,
        `مشروع خيام ${project.locationAr}`,
        "مشاريع بيت النوخذة",
        "تصنيع وتركيب خيام الإمارات والسعودية",
      ];

  return {
    title: metaTitle,
    description: metaDescription,
    keywords,
    alternates: {
      canonical: canonicalUrl,
      languages: {
        "en-AE": enUrl,
        "ar-AE": canonicalUrl,
        "x-default": enUrl,
      },
    },
    robots: {
      index: !project.seo?.robots?.noIndex,
      follow: !project.seo?.robots?.noFollow,
      googleBot: {
        index: !project.seo?.robots?.noIndex,
        follow: !project.seo?.robots?.noFollow,
        "max-snippet": -1,
        "max-video-preview": -1,
        "max-image-preview": "large",
      },
    },
    openGraph: {
      type: "article",
      locale: "ar_AE",
      alternateLocale: ["en_AE"],
      url: canonicalUrl,
      siteName: "مصنع بيت النوخذة للخيام",
      title: metaTitle,
      description: metaDescription,
      images: [
        {
          url: project.coverImage,
          width: 1200,
          height: 630,
          alt: `${project.titleAr} - مصنع بيت النوخذة للخيام`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: metaTitle,
      description: metaDescription,
      images: [project.coverImage],
    },
  };
}

export default async function ArabicProjectDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = await getProjectData(slug);

  if (!project) {
    notFound();
  }

  const currentUrl = `${BASE_URL}/ar/projects/${slug}/`;
  const projectSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Place",
        "@id": `${BASE_URL}/#place`,
        geo: {
          "@type": "GeoCoordinates",
          latitude: "24.93410630",
          longitude: "55.06500100",
        },
        hasMap:
          "https://www.google.com/maps/search/?api=1&query=24.93410630,55.06500100",
        address: {
          "@type": "PostalAddress",
          streetAddress: "Land No. TP 010102 - Technopark",
          addressLocality: "Mina Jebel Ali",
          addressRegion: "National Industries Park - Dubai",
          postalCode: "Dubai",
          addressCountry: "AE",
        },
      },
      {
        "@type": ["Organization", "LocalBusiness"],
        "@id": `${BASE_URL}/#organization`,
        name: "بيت النوخذة للخيام",
        legalName: "Bait Al Nokhada Tents & Fabric Structures LLC",
        url: `${BASE_URL}/ar/`,
        email: "info@baitalnokhada.com",
        telephone: "+971558850631",
        foundingDate: "1997",
        logo: {
          "@type": "ImageObject",
          url: `${BASE_URL}/logo.png`,
        },
        contactPoint: [
          {
            "@type": "ContactPoint",
            telephone: "+971558850631",
            contactType: "customer support",
            areaServed: ["AE", "SA", "GCC", "Worldwide"],
            availableLanguage: ["Arabic", "English"],
          },
          {
            "@type": "ContactPoint",
            telephone: "+97143444091",
            contactType: "customer support",
            areaServed: ["AE", "SA", "GCC", "Worldwide"],
            availableLanguage: ["Arabic", "English"],
          },
        ],
        areaServed: [
          { "@type": "Country", name: "الإمارات العربية المتحدة" },
          { "@type": "Country", name: "المملكة العربية السعودية" },
          { "@type": "AdministrativeArea", name: "GCC" },
          { "@type": "Place", name: "Worldwide" },
        ],
        location: { "@id": `${BASE_URL}/#place` },
      },
      {
        "@type": "WebSite",
        "@id": `${BASE_URL}/ar/#website`,
        url: `${BASE_URL}/ar/`,
        name: "مصنع بيت النوخذة للخيام",
        publisher: { "@id": `${BASE_URL}/#organization` },
        inLanguage: "ar-AE",
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${currentUrl}#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "الرئيسية",
            item: `${BASE_URL}/ar/`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "المشاريع المنفذة",
            item: `${BASE_URL}/ar/projects/`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: project.seo?.breadcrumbTitle || project.titleAr,
            item: currentUrl,
          },
        ],
      },
      {
        "@type": "WebPage",
        "@id": `${currentUrl}#webpage`,
        url: currentUrl,
        name: `${project.titleAr} | مصنع بيت النوخذة للخيام`,
        description: project.scopeOfWorkAr,
        datePublished: (project as any)?.rawCreatedAt || "2025-10-01T10:00:00+04:00",
        dateModified: (project as any)?.rawUpdatedAt || "2026-11-16T10:50:00+04:00",
        breadcrumb: { "@id": `${currentUrl}#breadcrumb` },
        isPartOf: { "@id": `${BASE_URL}/ar/#website` },
        about: { "@id": `${currentUrl}#article` }, 
        ...(project.videoUrl ? { video: { "@id": `${currentUrl}#video` } } : {}),
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: project.coverImage,
        },
        inLanguage: "ar-AE",
      },
      {
        "@type": "Article",
        "@id": `${currentUrl}#article`,
        headline: project.seo?.metaTitle || project.titleAr,
        description: project.seo?.metaDescription || project.scopeOfWorkAr,
        image: [project.coverImage],
        datePublished: (project as any)?.rawCreatedAt || "2025-10-01T10:00:00+04:00",
        dateModified: (project as any)?.rawUpdatedAt || "2026-11-16T10:50:00+04:00",
        author: { "@id": `${BASE_URL}/#organization` },
        publisher: { "@id": `${BASE_URL}/#organization` },
        mainEntityOfPage: { "@id": `${currentUrl}#webpage` },
        inLanguage: "ar-AE",
      },
      ...(project.videoUrl
        ? [
            {
              "@type": "VideoObject",
              "@id": `${currentUrl}#video`,
              name: `${project.titleAr} - توثيق المشروع الهندسي`,
              description: project.scopeOfWorkAr,
              thumbnailUrl: [project.coverImage],
              uploadDate:
                (project as any)?.rawCreatedAt || "2025-10-01T10:00:00+04:00",
              ...(project.videoUrl.includes("youtube.com") ||
              project.videoUrl.includes("youtu.be")
                ? {
                    embedUrl: (() => {
                      const match = project.videoUrl.match(
                        /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/
                      );
                      const id = match && match[2].length === 11 ? match[2] : null;
                      return id
                        ? `https://www.youtube-nocookie.com/embed/${id}`
                        : project.videoUrl;
                    })(),
                  }
                : { contentUrl: project.videoUrl }),
              mainEntityOfPage: { "@id": `${currentUrl}#webpage` },
            },
          ]
        : []),
    ],
  };

  return (
    <main dir="rtl" className="min-h-screen bg-[#FDFCF7] text-[#090D16] selection:bg-[#df9d17] selection:text-white font-sans text-right">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(projectSchema) }}
      />
      <Navbar />

      {/* 1. Hero Banner */}
      <section className="relative pt-32 sm:pt-36 pb-12 sm:pb-16 px-4 sm:px-6 lg:px-8 border-b border-slate-200/60 overflow-hidden bg-[#FDFCF7]">
        <div className="absolute inset-0 z-0">
          <Image
            src={project.coverImage}
            alt={project.titleAr}
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-10 brightness-95 scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#FDFCF7]/60 via-[#FDFCF7]/90 to-[#FDFCF7]" />
          <div className="absolute top-1/3 right-1/2 translate-x-1/2 w-[700px] h-[350px] bg-[#df9d17]/5 blur-[180px] rounded-full pointer-events-none" />
        </div>

        <div className="site-container max-w-7xl mx-auto w-full space-y-8 relative z-10 text-right">
          <Link
            href="/ar/projects"
            className="inline-flex items-center gap-2 text-xs font-mono font-bold tracking-wider text-[#df9d17] hover:text-black transition-colors"
          >
            <ArrowRight className="w-4 h-4" />
            <span>العودة لكافة المشاريع المنفذة</span>
          </Link>

          {/* البادجات والعنوان بعرض الحاوية الكامل المتناسق */}
          <div className="space-y-4 w-full">
            <div className="flex flex-wrap items-center gap-2 justify-start">
              {project.categoryAr && (
                <span className="px-3.5 py-1.5 rounded-full text-xs font-mono font-bold uppercase tracking-wider bg-[#df9d17]/10 text-[#df9d17] border border-[#df9d17]/30 shadow-xs">
                  {project.categoryAr}
                </span>
              )}
              {project.locationAr && (
                <span className="px-3.5 py-1.5 rounded-full text-xs font-semibold bg-white border border-slate-200/80 text-slate-700 shadow-xs">
                  {project.locationAr}
                </span>
              )}
              {project.year && (
                <span className="px-3.5 py-1.5 rounded-full text-xs font-semibold bg-white border border-slate-200/80 text-slate-700 shadow-xs">
                  سنة الإنجاز {project.year}
                </span>
              )}
            </div>

            <h1 className="text-2xl sm:text-4xl lg:text-[40px] xl:text-[44px] font-black tracking-tight text-[#0B1220] leading-[1.2] font-heading">
              {project.titleAr}
            </h1>
          </div>

          {/* 2. Modern Engineering HUD Dashboard - بعرض كامل w-full */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 p-5 rounded-3xl bg-white border border-slate-200/80 shadow-xs w-full text-right">
            <div className="p-4 rounded-2xl bg-[#FDFCF7] border border-slate-200/70 space-y-1">
              <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-slate-500">العميل</span>
              <p className="text-xs sm:text-sm font-bold text-[#0B1220] truncate">{project.clientAr}</p>
            </div>

            <div className="p-4 rounded-2xl bg-[#FDFCF7] border border-slate-200/70 space-y-1">
              <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-slate-500">الموقع</span>
              <p className="text-xs sm:text-sm font-bold text-[#df9d17] truncate">{project.locationAr}</p>
            </div>

            <div className="p-4 rounded-2xl bg-[#FDFCF7] border border-slate-200/70 space-y-1">
              <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-slate-500">سنة التنفيذ</span>
              <p className="text-xs sm:text-sm font-bold text-[#0B1220]">{project.year}</p>
            </div>

            <div className="p-4 rounded-2xl bg-[#FDFCF7] border border-slate-200/70 space-y-1">
              <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-slate-500">المساحة المغطاة</span>
              <p className="text-xs sm:text-sm font-black text-[#df9d17]">{project.coveredArea}</p>
            </div>

            <div className="p-4 rounded-2xl bg-[#FDFCF7] border border-slate-200/70 space-y-1">
              <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-slate-500">التصنيف</span>
              <p className="text-xs sm:text-sm font-bold text-[#df9d17] truncate">{project.categoryAr}</p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Project Overview & Challenge */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-b border-slate-200/60 bg-[#FDFCF7]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start text-right">
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-3">
              {/* نطاق العمل والإنجاز ثابتة في كل المشاريع */}
              <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#df9d17]">نطاق العمل والإنجاز</span>

              {/* العنوان أصبح ديناميكياً ليقرأ sectionTitle الخاص بكل مشروع بدلاً من النص الثابت القديم */}
              <h2 className="text-2xl sm:text-3xl font-black text-[#0B1220] font-heading">
                {project.sectionTitleAr || "مراحل التنفيذ وتسليم المشروع"}
              </h2>

              <p className="text-sm sm:text-base text-slate-600 font-normal leading-relaxed">
                {project.scopeOfWorkAr}
              </p>
            </div>

            {/* نقاط الإنجاز الميداني Delivery Highlights إن وجدت */}
            {project.deliveryHighlightsAr && project.deliveryHighlightsAr.length > 0 && (
              <div className="space-y-2.5 pt-1">
                {project.deliveryHighlightsAr.map((point: string, idx: number) => (
                  <div key={idx} className="flex items-start gap-3 text-xs sm:text-sm text-slate-700">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#df9d17] mt-2 shrink-0" />
                    <span>{point}</span>
                  </div>
                ))}
              </div>
            )}

            <div className="p-7 rounded-3xl bg-white border border-slate-200/80 shadow-xs space-y-3">
              <h3 className="text-sm font-bold tracking-wider text-[#df9d17]">
                {project.challengeTitleAr || "التحدي الهندسي والحل الميداني المنفذ"}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 font-normal leading-relaxed">
                {project.engineeringChallengeAr}
              </p>
            </div>

            {/* Related Tents / Structures Used */}
            {project.tentsUsedAr && project.tentsUsedAr.length > 0 && (
              <div className="space-y-3">
                <h4 className="text-xs font-mono font-bold uppercase tracking-widest text-slate-500">الخيام والهياكل المنفذة في المشروع</h4>
                <div className="flex flex-wrap gap-2.5">
                  {project.tentsUsedAr.map((tentName: string, idx: number) => (
                    <div
                      key={idx}
                      className="px-4 py-2 rounded-xl bg-white text-slate-800 text-xs font-bold border border-slate-200/80 shadow-xs flex items-center gap-2 hover:border-[#df9d17]/50 transition-all"
                    >
                      <div className="w-1.5 h-1.5 rounded-full bg-[#df9d17]" />
                      <span>{tentName}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Technical Specifications: أصبحت الآن تدعم صيغة المصفوفة specs من ملف البيانات مباشرة */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-7 rounded-3xl bg-white border border-slate-200/80 shadow-xs space-y-4">
              <h3 className="text-sm font-bold uppercase tracking-wider text-[#0B1220] flex items-center gap-2 justify-start">
                <Boxes className="w-4 h-4 text-[#df9d17]" />
                <span>المواصفات الهندسية والتقنية</span>
              </h3>
              <div className="divide-y divide-slate-100 text-xs">
                {Array.isArray(project.specs) ? (
                  project.specs.map((item: { label: string; value: string }, idx: number) => (
                    <div key={idx} className="py-3 flex justify-between gap-4">
                      <span className="text-slate-500 font-medium">{item.label}</span>
                      <span className="text-[#0B1220] font-bold text-left">{item.value}</span>
                    </div>
                  ))
                ) : (
                  <>
                    {project.specs?.netArea && (
                      <div className="py-3 flex justify-between gap-4">
                        <span className="text-slate-500 font-medium">المساحة الصافية</span>
                        <span className="text-[#0B1220] font-bold text-left">{project.specs.netArea}</span>
                      </div>
                    )}
                    {project.specs?.wallSystem && (
                      <div className="py-3 flex justify-between gap-4">
                        <span className="text-slate-500 font-medium">نظام الجدران</span>
                        <span className="text-[#0B1220] font-bold text-left">{project.specs.wallSystem}</span>
                      </div>
                    )}
                    {project.specs?.roofFinish && (
                      <div className="py-3 flex justify-between gap-4">
                        <span className="text-slate-500 font-medium">تشطيب السقف</span>
                        <span className="text-[#0B1220] font-bold text-left">{project.specs.roofFinish}</span>
                      </div>
                    )}
                    {project.specs?.acSystem && (
                      <div className="py-3 flex justify-between gap-4">
                        <span className="text-slate-500 font-medium">نظام التكييف</span>
                        <span className="text-[#0B1220] font-bold text-left">{project.specs.acSystem}</span>
                      </div>
                    )}
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Rich Media & Universal Video Player */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-10 border-b border-slate-200/60 bg-[#FDFCF7]">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#df9d17]">التوثيق الميداني والمرئي</span>
          <h2 className="text-3xl sm:text-5xl font-black text-[#0B1220] font-heading tracking-tight">معرض الصور وفيديو المشروع</h2>
          <p className="text-xs sm:text-sm text-slate-600 font-normal leading-relaxed">
            اضغط على أي صورة لتكبيرها وفحص تفاصيل الهيكل والتشطيبات الإنشائية.
          </p>
        </div>

        {/* Universal Video Player: يدعم S3 ويوتيوب تلقائياً */}
        {project.videoUrl && (
          <div className="max-w-4xl mx-auto space-y-4">
            <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-[#df9d17] justify-start">
              <Video className="w-4 h-4" />
              <span>فيديو التايم لابس والتوثيق التشغيلي للحدث</span>
            </div>
            <div id="project-video" className="relative aspect-video w-full rounded-3xl overflow-hidden border border-slate-200/80 shadow-md bg-black">
              <SmartVideoPlayer
                url={project.videoUrl}
                title={project.titleAr}
                poster={project.coverImage}
              />
            </div>
          </div>
        )}

        {/* المكون التفاعلي للصور والمقارنة (إخفاء مؤقت لسكشن المقارنة) */}
        <ProjectInteractiveMedia
          galleryImages={project.galleryImages}
          comparison={null}
        />
      </section>

      {/* Bottom CTA */}
      <section className="pb-20 pt-10 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
        <div className="p-8 sm:p-14 rounded-3xl bg-white border border-slate-200/90 text-center space-y-5 shadow-xs">
          <div className="space-y-3">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#df9d17]">
              استشارات هندسية متكاملة
            </span>
            <h3 className="text-2xl sm:text-4xl font-black text-[#0B1220] font-heading tracking-tight">
              هل تخطط لتنفيذ مشروع هندسي مماثل؟
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 max-w-xl mx-auto font-normal leading-relaxed">
              تواصل مع الإدارة الهندسية في أبوظبي ودبي للحصول على مخططات موقع مخصصة، دراسات CAD ثلاثية الأبعاد، وعروض أسعار المصنع مباشرة.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <Link
              href="/ar/contact-us"
              className="px-8 py-3.5 rounded-xl bg-[#df9d17] hover:bg-black text-white font-bold text-xs uppercase tracking-wider hover:scale-105 shadow-md shadow-[#df9d17]/20 transition-all"
            >
              <span>طلب استشارة فنية وهندسية</span>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}