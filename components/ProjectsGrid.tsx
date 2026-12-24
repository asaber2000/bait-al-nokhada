"use client";

import { useState } from "react";
import { MapPin, Calendar, Play, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import ProjectAutoVideo from "@/components/ProjectAutoVideo";

interface ProjectsGridProps {
  initialProjects: any[];
  filterTabs: string[];
  isArabic?: boolean;
}

export default function ProjectsGrid({ initialProjects, filterTabs }: ProjectsGridProps) {
  const [activeTab, setActiveTab] = useState(filterTabs[0]);
  const [searchQuery] = useState("");

  const filteredProjects = initialProjects.filter((proj) => {
    const matchesSearch =
      proj.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      proj.city?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      proj.client?.toLowerCase().includes(searchQuery.toLowerCase());

    if (activeTab === filterTabs[0]) return matchesSearch;
    return matchesSearch && proj.category?.trim().toUpperCase() === activeTab.trim().toUpperCase();
  });

  return (
    <>
      

      {/* Projects Grid */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 gap-10 sm:gap-14">
          {filteredProjects.map((project, idx) => {

            return (
              <div
                key={project.slug || idx}
                className="group rounded-3xl overflow-hidden bg-white border border-slate-200/80 hover:border-[#df9d17]/60 transition-all duration-300 flex flex-col justify-between shadow-xs hover:shadow-md"
              >
                {/* Media Box - Intelligent Scroll Autoplay */}
                <div className="relative aspect-video sm:aspect-[21/9] w-full overflow-hidden bg-black">
                  {project.videoUrl ? (
                    <ProjectAutoVideo
                      videoUrl={project.videoUrl}
                      poster={project.coverImage}
                      title={project.title}
                    />
                  ) : (
                    <Image
                      src={project.coverImage}
                      alt={project.title || "Engineering Project"}
                      fill
                      priority={idx === 0}
                      sizes="(max-width: 1280px) 100vw, 1400px"
                      className="w-full h-full object-cover"
                    />
                  )}

                  {/* شارة التصنيف فوق الفيديو */}
                  
                </div>

                {/* Information Body */}
                <div className="p-5 sm:p-10 space-y-3.5 sm:space-y-4">
                  <div className="flex flex-wrap items-center gap-2.5 text-xs sm:text-sm text-slate-500 font-medium">
                    <span className="flex items-center gap-1.5 text-[#df9d17] font-semibold">
                      <MapPin className="w-4 h-4 shrink-0" />
                      {project.city}, {project.country}
                    </span>
                    <span className="text-slate-300">•</span>
                    <span className="flex items-center gap-1.5">
                      <Calendar className="w-4 h-4 shrink-0" />
                      {project.year}
                    </span>
                  </div>

                  <Link href={`/projects/${project.slug}/`} className="block">
                    <h2 className="text-xl sm:text-3xl font-black text-[#0B1220] group-hover:text-[#df9d17] transition-colors leading-snug font-heading tracking-tight">
                      {project.title}
                    </h2>
                  </Link>

                  <p className="text-sm sm:text-base text-slate-600 font-normal leading-relaxed max-w-4xl">
                    {project.summary}
                  </p>

                  <div className="pt-4 sm:pt-5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm">
                    <Link
                      href={`/projects/${project.slug}/#project-video`}
                      className="text-[#df9d17] hover:text-black font-bold uppercase tracking-wider flex items-center gap-1.5 whitespace-nowrap transition-colors"
                    >
                      <Play className="w-3.5 h-3.5 fill-current shrink-0" />
                      <span>Watch Video</span>
                    </Link>

                    <Link
                      href={`/projects/${project.slug}/`}
                      className="text-slate-600 hover:text-[#df9d17] font-semibold flex items-center gap-1 whitespace-nowrap transition-colors"
                    >
                      <span>Case Details</span>
                      <ArrowUpRight className="w-4 h-4 shrink-0" />
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}