import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  ShieldCheck,
  ExternalLink,
  ArrowRight,
  Eye,
  Calendar,
  FolderOpen,
} from "lucide-react";
import {
  useGetRecentWorkCategoriesQuery,
  useGetRecentWorkQuery,
} from "../../services/api";
import { RollingText } from "../../components/animations";
import { StatusBanner } from "../../components/Cards";
import { Modal } from "../../components/Modal";
import { PageMeta } from "../../components/Sections";
import {
  CategoryPillsSkeleton,
  WorkGridSkeleton,
} from "../../components/Skeleton";
import {
  getSafeExternalUrl,
  sanitizeHtml,
  stripHtml,
  truncateText,
} from "../../utils/helpers";
import recentWorkPageContent from "../../data/pages/recentWork.json";

function formatProjectHtml(html, title) {
  if (!html) return "";
  let cleaned = html
    .replace(/<(p|li|h[1-6]|div)>\s*(?:&nbsp;|\u00a0|<br\s*\/?>|\s)*<\/\1>/gi, "")
    .trim();

  if (title) {
    const escaped = title.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const leadingHeading = new RegExp(
      `^<h[1-3][^>]*>\\s*(?:<strong[^>]*>)?\\s*${escaped}\\s*(?:<\\/strong>)?\\s*<\\/h[1-3]>\\s*`,
      "i"
    );
    cleaned = cleaned.replace(leadingHeading, "").trim();
  }

  return cleaned;
}

export default function RecentWork() {
  const [showAll, setShowAll] = useState(false);
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedProject, setSelectedProject] = useState(null);

  const {
    data: apiCategories = ["All"],
    isLoading: categoriesLoading,
  } = useGetRecentWorkCategoriesQuery();
  const {
    data: apiProjects = [],
    isLoading,
    isError,
    refetch,
  } = useGetRecentWorkQuery();

  const mappedProjects = useMemo(
    () =>
      apiProjects.map((project, index) => {
        const title = project.title || `Project ${index + 1}`;
        const cleanedHtml = formatProjectHtml(project.descriptionHtml || "", title);
        const derivedExcerpt = cleanedHtml
          ? truncateText(stripHtml(cleanedHtml), 140)
          : project.excerpt || "";

        return {
          id: project.id || project.slug || `project-${index}`,
          image: project.image || "",
          liveUrl: getSafeExternalUrl(project.liveUrl),
          title,
          category: project.category || "General",
          excerpt: derivedExcerpt,
          descriptionHtml: cleanedHtml,
          date: project.date || "",
        };
      }),
    [apiProjects]
  );

  const categories = useMemo(() => {
    const dynamic = [
      ...apiCategories.filter((c) => c && c !== "All"),
      ...mappedProjects.map((p) => p.category).filter(Boolean),
    ];
    return ["All", ...new Set(dynamic)];
  }, [apiCategories, mappedProjects]);

  const filteredProjects = useMemo(() => {
    if (activeCategory === "All") return mappedProjects;
    return mappedProjects.filter((project) => project.category === activeCategory);
  }, [activeCategory, mappedProjects]);

  const projects = showAll ? filteredProjects : filteredProjects.slice(0, 6);

  const handleCategoryChange = (category) => {
    setActiveCategory(category);
    setShowAll(false);
  };

  return (
    <div className="w-full bg-[#f6f7f9]">
      <PageMeta
        title={recentWorkPageContent.meta.title}
        description={recentWorkPageContent.meta.description}
        canonicalPath="/recent-work"
      />

      {/* 1. RECENT WORK */}
      <section className="w-full pt-12 md:pt-14 pb-14 md:pb-16">
        <div className="site-container">
          {/* Heading */}
          <div className="flex flex-col items-center text-center mb-8 md:mb-9">
            <div className="inline-flex items-center gap-2 bg-[rgba(15,118,110,0.2)] text-[#0b4f4a] px-5 py-2 rounded-[8.8px] mb-4 font-['Inter'] font-bold text-[12px]">
              <ShieldCheck size={16.2} />
              <span>{recentWorkPageContent.hero.badge}</span>
            </div>

            <h1 className="font-['Manrope'] font-bold text-black mb-4">
              {recentWorkPageContent.hero.title}
            </h1>

            <p className="font-['Inter'] font-normal text-[#475569] max-w-6xl">
              {recentWorkPageContent.hero.description}
            </p>
          </div>

          {/* Category Filter Pills */}
          {!isError && (
            <div className="mb-8 md:mb-9">
              {categoriesLoading && categories.length <= 1 ? (
                <CategoryPillsSkeleton count={5} />
              ) : (
                categories.length > 1 && (
                  <div
                    className="flex flex-wrap justify-center gap-3 md:gap-4"
                    role="group"
                    aria-label="Filter recent work by category"
                  >
                    {categories.map((category) => {
                      const isActive = activeCategory === category;
                      return (
                        <button
                          key={category}
                          type="button"
                          onClick={() => handleCategoryChange(category)}
                          aria-pressed={isActive}
                          className={`blog-filter-pill font-['Inter'] text-sm md:text-base text-black ${
                            isActive ? "active" : ""
                          }`}
                        >
                          {category}
                        </button>
                      );
                    })}
                  </div>
                )
              )}
            </div>
          )}

          {/* Project Grid */}
          {isError ? (
            <StatusBanner
              variant="error"
              title="Unable to Load Recent Projects"
              message="We could not retrieve our recent portfolio right now. Please try again."
              onRetry={refetch}
            />
          ) : isLoading ? (
            <div id="projects">
              <WorkGridSkeleton count={6} />
            </div>
          ) : projects.length === 0 ? (
            <StatusBanner
              variant="empty"
              title="No Portfolio Projects Available"
              message={
                activeCategory === "All"
                  ? "Check back soon for newly published case studies and client launches."
                  : `No projects found under "${activeCategory}" right now.`
              }
            />
          ) : (
            <>
              <div
                id="projects"
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6"
              >
                {projects.map((project) => (
                  <article
                    key={project.id}
                    className="group flex flex-col justify-between rounded-[18px] border border-slate-200/80 bg-white p-4 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg"
                  >
                    <div>
                      {/* Project Image */}
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        aria-label={`View details for ${project.title}`}
                        className="relative block w-full aspect-[1.48] cursor-pointer overflow-hidden rounded-xl border border-slate-100 bg-slate-50 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0b4f4a]"
                      >
                        {project.image ? (
                          <img
                            src={project.image}
                            alt={project.title}
                            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                            loading="lazy"
                          />
                        ) : (
                          <div className="flex h-full w-full items-center justify-center px-4 text-center font-['Inter'] text-sm font-medium text-slate-500">
                            {project.title}
                          </div>
                        )}
                        <span className="pointer-events-none absolute bottom-2.5 right-2.5 inline-flex items-center gap-1.5 rounded-lg bg-black/70 px-2.5 py-1 font-['Inter'] text-[11px] font-medium text-white opacity-0 backdrop-blur-xs transition-opacity duration-200 group-hover:opacity-100">
                          <Eye size={12} aria-hidden="true" />
                          <span>Case Study</span>
                        </span>
                      </button>

                      {/* Category & Title */}
                      <div className="mt-4">
                        <span className="inline-block rounded-md bg-[rgba(15,118,110,0.12)] px-2.5 py-1 font-['Inter'] text-[11px] font-semibold text-[#0b4f4a]">
                          {project.category}
                        </span>
                        <h2 className="mt-2.5 font-['Manrope'] text-[18px] font-bold leading-snug text-black">
                          <button
                            type="button"
                            onClick={() => setSelectedProject(project)}
                            className="cursor-pointer text-left transition-colors hover:text-[#0b4f4a]"
                          >
                            {project.title}
                          </button>
                        </h2>
                        {project.excerpt && (
                          <p className="mt-1.5 line-clamp-2 font-['Inter'] text-[13.5px] leading-relaxed text-[#475569]">
                            {project.excerpt}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-3.5">
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-[#e2eee8] px-3 py-1.5 font-['Inter'] text-[12px] font-semibold text-[#0b4f4a] transition-colors hover:bg-[#0b4f4a] hover:text-white"
                      >
                        <Eye size={13} aria-hidden="true" />
                        <span>View Details</span>
                      </button>

                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 font-['Inter'] text-[12px] font-semibold text-slate-700 transition-colors hover:text-[#0b4f4a] md:text-[13px]"
                        >
                          <span>View Live Project</span>
                          <ExternalLink size={12} className="text-[#0b4f4a]" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </article>
                ))}
              </div>

              {/* View All Projects Button (only when more than 6 projects exist) */}
              {filteredProjects.length > 6 && (
                <div className="flex justify-center mt-9 md:mt-10">
                  <button
                    type="button"
                    onClick={() => setShowAll((prev) => !prev)}
                    className="inline-flex items-center gap-3 bg-[#0b4f4a] hover:bg-[#083a36] text-white font-['Poppins'] font-semibold text-xl px-10 py-5 rounded-[17.6px] shadow-lg transition-all transform hover:-translate-y-0.5"
                  >
                    <span>{showAll ? "Show Fewer Projects" : "View All Projects"}</span>
                    <ArrowRight size={16.2} />
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </section>

      {/* 2. CTA SECTION */}
      <section className="w-full bg-[#cbdedc] py-8 md:py-9">
        <div className="site-container flex flex-col items-center text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-[rgba(15,118,110,0.2)] text-[#0b4f4a] px-5 py-2 rounded-[8.8px] mb-4 font-['Inter'] font-bold text-[12px]">
            <ShieldCheck size={16.2} />
            <span>{recentWorkPageContent.cta.badge}</span>
          </div>

          {/* Heading */}
          <h2 className="type-section-title font-['Manrope'] font-bold leading-tight mb-5 max-w-4xl">
            {recentWorkPageContent.cta.title}
          </h2>

          {/* Description */}
          <p className="type-lead font-['Inter'] font-normal text-gray-700 max-w-3xl mb-10">
            {recentWorkPageContent.cta.description}
          </p>

          {/* CTA Button */}
          <Link
            to={recentWorkPageContent.cta.to}
            className="group inline-flex items-center gap-3 bg-[#0b4f4a] hover:bg-[#083a36] text-white font-['Poppins'] font-semibold text-xl px-10 py-5 rounded-[17.6px] shadow-lg transition-all transform hover:-translate-y-0.5"
          >
            <RollingText
              text={recentWorkPageContent.cta.buttonText}
              hoverText={recentWorkPageContent.cta.buttonHoverText}
            />
            <ArrowRight size={12} />
          </Link>
        </div>
      </section>

      {/* Project Case Study Modal */}
      <Modal
        open={Boolean(selectedProject)}
        onClose={() => setSelectedProject(null)}
        title={selectedProject?.title || "Project Details"}
        description={
          selectedProject
            ? [selectedProject.category, selectedProject.date].filter(Boolean).join(" • ")
            : ""
        }
        maxWidthClass="max-w-4xl"
      >
        {selectedProject && (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-[290px_1fr] md:items-start">
            {/* Left Sidebar: Preview + Metadata + Live CTA */}
            <div className="space-y-4 md:sticky md:top-0">
              {selectedProject.image && (
                <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-[#f8fafc] p-2">
                  <img
                    src={selectedProject.image}
                    alt={selectedProject.title}
                    className="max-h-72 w-full rounded-xl object-contain"
                  />
                </div>
              )}

              <div className="space-y-2.5 rounded-2xl border border-slate-200/70 bg-[#f8fafc] p-4">
                <div className="flex items-center gap-2 font-['Inter'] text-xs text-slate-600">
                  <FolderOpen size={14} className="shrink-0 text-[#0b4f4a]" aria-hidden="true" />
                  <span className="font-semibold text-slate-800">{selectedProject.category}</span>
                </div>
                {selectedProject.date && (
                  <div className="flex items-center gap-2 font-['Inter'] text-xs text-slate-600">
                    <Calendar size={14} className="shrink-0 text-[#0b4f4a]" aria-hidden="true" />
                    <span>{selectedProject.date}</span>
                  </div>
                )}
              </div>

              {selectedProject.liveUrl && (
                <a
                  href={selectedProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#0b4f4a] px-4 py-3 font-['Inter'] text-sm font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#083a36]"
                >
                  <span>Visit Live Project</span>
                  <ExternalLink size={14} aria-hidden="true" />
                </a>
              )}
            </div>

            {/* Right Column: Editorial Case Study */}
            <div className="min-w-0">
              {selectedProject.descriptionHtml ? (
                <div
                  className="rich-html-content font-['Inter'] text-[14.5px] leading-relaxed text-slate-700"
                  dangerouslySetInnerHTML={{
                    __html: sanitizeHtml(selectedProject.descriptionHtml),
                  }}
                />
              ) : (
                selectedProject.excerpt && (
                  <p className="font-['Inter'] text-[14.5px] leading-relaxed text-slate-700">
                    {selectedProject.excerpt}
                  </p>
                )
              )}
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
