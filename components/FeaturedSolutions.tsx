"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, ArrowUpRight, Sparkles, MapPin } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const megaProjects = [
  {
    id: "01",
    title: "GITEX Global 2025",
    category: "TECHNOLOGY & EXHIBITION TENTS",
    client: "DUBAI WORLD TRADE CENTRE",
    location: "Dubai, UAE",
    area: "15,500 m²",
    year: "2025",
    desc: "For GITEX Global 2025, Bait Al Nokhada delivered purpose-built exhibition structures for one of the region’s leading technology events. The project was designed to support large-scale visitor environments while maintaining the high-impact presence required for a major international exhibition.",
    image: "https://d3g07f5oxrfvni.cloudfront.net/media-images/Featured%20Projects/gitex2025.webp",
    slug: "/gitex-global-2025",
  },
  {
    id: "02",
    title: "GULFOOD 2026",
    category: "EVENT & EXHIBITION TENTS",
    client: "DUBAI WORLD TRADE CENTER",
    location: "Dubai, UAE",
    area: "35000 m²",
    year: "2026",
    desc: "For Gulfood 2026, Bait Al Nokhada delivered large-scale event structures designed to support a major international food and hospitality exhibition. The project combined functional covered space with a strong presence suited to a high-profile exhibition environment.",
    image: "https://d3g07f5oxrfvni.cloudfront.net/media-images/Featured%20Projects/gulfood2026.webp",
    slug: "/gulfood-dubai-2026",
  },
  {
    id: "03",
    title: "DRIFTx Event 2026",
    category: "WORLDWIDE EVENTS",
    client: "WORLDWIDE EVENTS",
    location: "Abu Dhabi, UAE",
    area: "25,000 m²",
    year: "2025",
    desc: "For DRIFTx 2026 in Abu Dhabi, Bait Al Nokhada delivered a large-scale event environment supporting a technology and mobility-focused experience. The project brought together multiple tent solutions to create a functional and engaging environment for a complex event setting.",
    image: "https://d3g07f5oxrfvni.cloudfront.net/media-images/Featured%20Projects/driftx.webp",
    slug: "/DRIFTx-Event-2026",
  },
  {
    id: "04",
    title: "Netflix: Stranger Things The Experience",
    category: "IMMERSIVE ENTERTAINMENT STRUCTURE",
    client: "MIRAL DESTINATION ",
    location: "Abu Dhabi, UAE",
    area: "5000 m²",
    year: "2025",
    desc: "For Netflix’s Stranger Things: The Experience, Bait Al Nokhada delivered a distinctive event environment designed around an immersive visitor journey. The project demonstrates how our structures can combine scale, visual impact and flexibility for branded entertainment experiences.",
    image: "https://d3g07f5oxrfvni.cloudfront.net/media-images/Events/netflix-stranger-thing.webp",
    slug: "/netflix-stranger-things-experience",
  },
  {
    id: "05",
    title: "Dubai Airshow 2025",
    category: "AVIATION & EXHIBITION TENTS",
    client: "GOVERNMENT SECTOR",
    location: "Dubai, UAE",
    area: "15000 m²",
    year: "2026",
    desc: "For Dubai Airshow 2025, Bait Al Nokhada delivered large-scale temporary structures supporting one of the region’s leading aviation events. The project reflects our experience in creating professional event environments for high-profile exhibitions and demanding project requirements.",
    image: "https://d3g07f5oxrfvni.cloudfront.net/media-images/Featured%20Projects/airshow.webp",
    slug: "/dubai-airshow-2025",
  },

  {
    id: "06",
    title: "Amaal × Mansory",
    category: "SALES GALLERY",
    client: "SALES GALLERY",
    location: "Dubai, UAE",
    area: "2,500 m²",
    year: "2025",
    desc: "For Amaal × Mansory, Bait Al Nokhada delivered a purpose-built environment designed to support a premium sales and customer experience. The structure provided a prominent branded space tailored to the needs of the development and its visitors.",
    image: "https://d3g07f5oxrfvni.cloudfront.net/media-images/Featured%20Projects/amaal2025.webp",
    slug: "/Amaal-sales-gallery",
  },
];

export default function FeaturedProjects() {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const active = megaProjects[currentIdx];

  const handleNext = () => {
    setDirection(1);
    setCurrentIdx((prev) => (prev + 1) % megaProjects.length);
  };

  const handlePrev = () => {
    setDirection(-1);
    setCurrentIdx((prev) => (prev - 1 + megaProjects.length) % megaProjects.length);
  };

  return (
    <section className="relative bg-[#FDFCF7] pt-12 pb-16 lg:pt-14 lg:pb-18 border-t border-slate-200/60 overflow-hidden">
      {/* شبكة إحداثيات رادارية معمارية خلفية */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{ backgroundImage: "radial-gradient(#e6b224 1px, transparent 1px)", backgroundSize: "40px 40px" }}
      />
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-[#e6b224]/5 blur-[180px] rounded-full pointer-events-none" />

      <div className="site-container space-y-6 relative z-10">

        {/* الهيدر المعماري الفاخر */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 border-b border-slate-200 pb-5">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#df9d17]/10 border border-[#df9d17]/30 text-[#df9d17] text-xs font-mono font-bold tracking-widest uppercase shadow-xs">
              <Sparkles className="w-3.5 h-3.5 text-[#df9d17]" />
              <span>OUR PORTFOLIO</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-black text-[#0B1220] tracking-tight">
              Featured Projects<span className="text-[#df9d17]">.</span>
            </h2>
          </div>
          <p className="text-sm text-slate-600 max-w-md font-normal leading-relaxed sm:pt-4">
            Proven engineering in modular event tents and large clear-span structures, delivered for royal venues and leading international exhibitions across UAE & KSA.
          </p>
        </div>

        {/* شريط التحكم والترقيم التفاعلي */}
        <div className="flex items-center justify-between gap-1.5 sm:gap-4">

          {/* مؤشرات الانتقال بالضغط */}
          <div className="flex items-center gap-0.5 sm:gap-2 shrink min-w-0">
            {megaProjects.map((item, i) => (
              <button
                key={i}
                type="button"
                onClick={() => {
                  setDirection(i > currentIdx ? 1 : -1);
                  setCurrentIdx(i);
                }}
                className="w-6 h-9 sm:min-w-11 sm:min-h-11 flex items-center justify-center p-0.5 sm:p-1"
                aria-label={`Go to slide ${i + 1}`}
              >
                <span
                  className={`block h-1.5 sm:h-2 rounded-full transition-all duration-500 relative overflow-hidden ${currentIdx === i
                    ? "w-5 sm:w-12 bg-[#9C6600]"
                    : "w-2 sm:w-3 bg-slate-300 hover:bg-slate-400"
                    }`}
                >
                  <span className="hidden md:block">
                    {currentIdx === i && (
                      <motion.div
                        layoutId="activeBarGlow"
                        className="absolute inset-0 bg-white/40"
                        transition={{ duration: 0.4 }}
                      />
                    )}
                  </span>
                </span>
              </button>
            ))}
          </div>

          {/* عداد رقمي مع أسهم النقر ثلاثية الأبعاد */}
          <div className="flex items-center gap-1.5 sm:gap-4 shrink-0">
            <span className="font-mono text-[11px] sm:text-sm tracking-normal sm:tracking-widest text-[#9C6600] bg-white px-2 sm:px-3 py-1.5 rounded-xl border border-slate-200 shadow-xs font-semibold whitespace-nowrap shrink-0">
              <span className="text-[#0B1220] font-bold">{active.id}</span> / 06
            </span>
            <div className="flex items-center gap-1 sm:gap-2 shrink-0">
              <button
                onClick={handlePrev}
                className="p-2 sm:p-3 rounded-xl sm:rounded-2xl bg-white hover:bg-slate-100 border border-slate-200 text-slate-800 transition-all shadow-xs active:scale-90"
                aria-label="Previous Project"
              >
                <ChevronLeft className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              </button>
              <button
                onClick={handleNext}
                className="p-2 sm:p-3 rounded-xl sm:rounded-2xl bg-[#df9d17] hover:bg-[#b87d0e] text-white transition-all shadow-md active:scale-90 font-bold"
                aria-label="Next Project"
              >
                <ChevronRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* شريط المواصفات الهندسية الأربعة مع انيميشن هولوغرام */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: "CLIENT NAME", value: active.client, isGold: false },
            { label: "LOCATION", value: active.location, isGold: true },
            { label: "COVERED AREA", value: active.area, isGold: false },
            { label: "YEAR DELIVERED", value: active.year, isGold: false },
          ].map((item, idx) => (
            <div
              key={idx}
              className="p-4 rounded-2xl bg-white border border-slate-200/80 relative overflow-hidden shadow-xs"
            >
              <span className="text-[10px] font-mono uppercase tracking-widest text-slate-500 block mb-1">
                {item.label}
              </span>
              <p
                className={`text-xs sm:text-sm font-bold tracking-wide truncate transition-opacity duration-200 ${item.isGold ? "text-[#9C6600]" : "text-[#0B1220]"
                  }`}
              >
                {item.value}
              </p>
            </div>
          ))}
        </div>


        {/* مسرح العرض المعماري: انتقال Cross-fade فوري وسلس */}
        <div className="relative aspect-[16/9] sm:aspect-[21/9] lg:h-[420px] w-full rounded-3xl overflow-hidden border border-slate-200/80 shadow-lg bg-slate-900">

          {/* 4. مسرح العرض المعماري بكامل الجودة الأصلية بدون ضغط أو تغبيش GPU */}
          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="group relative aspect-[16/9] sm:aspect-[21/9] lg:h-[420px] w-full rounded-3xl overflow-hidden border border-slate-200/80 shadow-lg bg-slate-900"
            >
              <Image
                src={active.image}
                alt={active.title}
                fill
                quality={85}
                sizes="(max-width: 1280px) 100vw, 1280px"
                className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
              />

              {/* تظليل سينمائي ناعم يبرز العنوان */}
              <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-black/85 via-black/40 to-transparent pointer-events-none z-10" />

              <div className="absolute bottom-6 left-6 right-6 z-20 space-y-1.5">
                <span className="hidden sm:inline-blo ck text-[11px] font-mono font-bold tracking-widest text-[#fbc200] uppercase bg-black/75 border border-[#fbc200]/30 px-2.5 py-1 rounded-md">
                  {active.category}
                </span>

                <h3 className="text-xl sm:text-2xl lg:text-3xl font-black text-white tracking-tight">
                  {active.title}
                </h3>
              </div>
            </motion.div>
          </AnimatePresence>
          {/* حلقة الموجة الارتدادية الذهبية (Shockwave Ring Effect) */}
          <div className="hidden md:block">
            <AnimatePresence mode="wait">
              <motion.div
                key={`shockwave-${active.id}`}
                initial={{ scale: 0.2, opacity: 0.8 }}
                animate={{ scale: 2.2, opacity: 0 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
                className="pointer-events-none absolute inset-0 m-auto w-44 h-44 rounded-full border-2 border-[#df9d17]/70 z-30"
              />
            </AnimatePresence>
          </div>
        </div>

        {/* شريط نبذة المشروع وزر دراسة الحالة */}
        <div className="p-6 rounded-2xl bg-white border border-slate-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-6 shadow-xs">
          <div className="space-y-1.5 max-w-3xl">
            <span className="text-[14px] font-mono uppercase tracking-widest text-[#9C6600] font-bold">
              ENGINEERING SUMMARY
            </span>
            <p className="text-sm text-slate-600 font-normal leading-relaxed">
              {active.desc}
            </p>
          </div>

          <Link
            href={`/projects/${active.slug}`}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white hover:bg-[#df9d17] text-[#0B1220] hover:text-white border border-slate-200 hover:border-[#df9d17] shadow-xs hover:shadow-md transition-all text-xs font-bold uppercase tracking-widest shrink-0 group"
          >
            <span>Explore Case Study</span>
            <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </Link>
        </div>

      </div>
    </section>
  );
}