import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ShieldCheck, ExternalLink, ArrowRight } from "lucide-react";
import { useGetRecentWorkQuery } from "../../services/api";
import { RollingText } from "../../components/Animations";
import { StatusBanner } from "../../components/Cards";
import { PageMeta } from "../../components/Sections";
import { WorkGridSkeleton } from "../../components/Skeleton";
import { getSafeExternalUrl } from "../../utils/helpers";

export default function RecentWork() {
  const [showAll, setShowAll] = useState(false);
  const {
    data: apiProjects = [],
    isLoading,
    isError,
    refetch,
  } = useGetRecentWorkQuery();

  const mappedProjects = apiProjects.map((project, index) => ({
    id: project.id || project.slug || `project-${index}`,
    image: project.image || "",
    liveUrl: getSafeExternalUrl(project.liveUrl),
    title: project.title || `Project ${index + 1}`,
  }));

  const projects = showAll ? mappedProjects : mappedProjects.slice(0, 6);

  return (
    <div className="w-full bg-[#f6f7f9]">
      <PageMeta
        title="Recent Work"
        description="Explore delivered web platforms, custom business software, branding, and digital growth engagements by AI Knots IT Solution."
        canonicalPath="/recent-work"
      />

      {/* 1. RECENT WORK */}
      <section className="w-full pt-12 md:pt-14 pb-14 md:pb-16">
        <div className="site-container">
          {/* Heading */}
          <div className="flex flex-col items-center text-center mb-9 md:mb-10">
            <div className="inline-flex items-center gap-2 bg-[rgba(15,118,110,0.2)] text-[#0b4f4a] px-5 py-2 rounded-[8.8px] mb-4 font-['Inter'] font-bold text-[12px]">
              <ShieldCheck size={16.2} />
              <span>OUR LATEST PROJECTS</span>
            </div>

            <h1 className="font-['Manrope'] font-bold text-black mb-4">
              Our Recent Work
            </h1>

            <p className="font-['Inter'] font-normal text-[#475569] max-w-6xl">
              Explore some of our recent work, where creativity, technology,
              and thoughtful solutions come together to address business needs
              and create meaningful digital experiences.
            </p>
          </div>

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
              message="Check back soon for newly published case studies and client launches."
            />
          ) : (
            <>
              <div
                id="projects"
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5"
              >
                {projects.map((project) => (
                  <div
                    key={project.id}
                    className="site-card bg-white flex flex-col items-center shadow-sm hover:shadow-md transition-shadow duration-300"
                  >
                    {/* Project Image */}
                    <div className="w-full aspect-[1.46] rounded-md overflow-hidden bg-slate-100">
                      {project.image ? (
                        <img
                          src={project.image}
                          alt={project.title}
                          className="w-full h-full object-cover"
                          loading="lazy"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center px-4 text-center font-['Inter'] text-sm font-medium text-slate-500">
                          {project.title}
                        </div>
                      )}
                    </div>

                    {/* Live Project Link */}
                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 mt-3 text-[12px] md:text-sm font-['Inter'] font-medium text-black hover:text-[#0b4f4a] transition-colors"
                      >
                        <span>View Live Project</span>
                        <ExternalLink size={12} className="text-[#0b4f4a]" />
                      </a>
                    ) : (
                      <span className="mt-3 text-[12px] md:text-sm font-['Inter'] font-medium text-slate-600">
                        {project.title}
                      </span>
                    )}
                  </div>
                ))}
              </div>

              {/* View All Projects Button (only when more than 6 projects exist) */}
              {mappedProjects.length > 6 && (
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
            <span>LET'S BUILD SOMETHING MEANINGFUL</span>
          </div>

          {/* Heading */}
          <h2 className="type-section-title font-['Manrope'] font-bold leading-tight mb-5 max-w-4xl">
            Ready to Start Your Project?
          </h2>

          {/* Description */}
          <p className="type-lead font-['Inter'] font-normal text-gray-700 max-w-3xl mb-10">
            Let's discuss your goals and find the right digital solutions to move your business forward.
          </p>

          {/* CTA Button */}
          <Link
            to="/contact"
            className="group inline-flex items-center gap-3 bg-[#0b4f4a] hover:bg-[#083a36] text-white font-['Poppins'] font-semibold text-xl px-10 py-5 rounded-[17.6px] shadow-lg transition-all transform hover:-translate-y-0.5"
          >
            <RollingText text="Start a Conversation" hoverText="Let's talk" />
            <ArrowRight size={12} />
          </Link>
        </div>
      </section>
    </div>
  );
}
