import React from "react";
import { Link } from "react-router-dom";
import { Briefcase, MapPin, Clock, ArrowRight } from "lucide-react";

export default function Careers() {
  const openings = [
    {
      title: "Senior Full Stack React / Node Developer",
      type: "Full-Time",
      location: "Bhopal (On-site / Hybrid)",
      desc: "Lead web app development, architect scalable APIs, and build reactive user interfaces with modern React and Tailwind.",
    },
    {
      title: "AI & Machine Learning Engineer",
      type: "Full-Time",
      location: "Bhopal (On-site)",
      desc: "Develop and deploy LLM agents, retrieval pipelines (RAG), and intelligent conversational workflows.",
    },
    {
      title: "Digital Marketing & Performance Ads Specialist",
      type: "Full-Time",
      location: "Bhopal (On-site)",
      desc: "Manage high-converting Google and Meta ad campaigns, optimize conversion funnels, and handle client reporting.",
    },
    {
      title: "Quality Assurance & Automation Tester",
      type: "Full-Time",
      location: "Bhopal (On-site)",
      desc: "Design test suites, execute manual & automated regression runs, and ensure highest software stability standards.",
    },
  ];

  return (
    <div className="w-full bg-white flex flex-col items-center">
      <section className="w-full py-16 md:py-24 bg-[#f8fafc] border-b border-slate-200 text-center">
        <div className="max-w-[1568px] mx-auto px-4 sm:px-8 flex flex-col items-center">
          <div className="inline-flex items-center gap-2 bg-[rgba(15,118,110,0.2)] text-[#0b4f4a] px-4 py-1.5 rounded-[11px] mb-4 font-['Inter'] font-bold text-sm tracking-wide">
            <Briefcase size={18} />
            <span>JOIN OUR TEAM</span>
          </div>
          <h1 className="font-['Manrope'] font-bold text-black mb-4">
            Build the Future of Intelligent Tech With Us
          </h1>
          <p className="font-['Inter'] font-normal text-lg md:text-[22px] text-[#475569] max-w-4xl leading-relaxed">
            We are always seeking passionate engineers, designers, problem solvers, and marketers
            who want to build meaningful solutions that create real impact.
          </p>
        </div>
      </section>

      <section className="w-full py-20 max-w-[1200px] mx-auto px-4 sm:px-8">
        <h2 className="font-['Manrope'] font-bold text-3xl text-black mb-10 text-center">
          Current Open Positions
        </h2>
        <div className="flex flex-col gap-6">
          {openings.map((job) => (
            <div
              key={job.title}
              className="site-card bg-white border border-slate-200 shadow-sm hover:shadow-md transition-all flex flex-col md:flex-row md:items-center justify-between gap-6"
            >
              <div className="space-y-2 max-w-2xl">
                <h3 className="font-['Manrope'] font-bold text-xl sm:text-2xl text-black">
                  {job.title}
                </h3>
                <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm font-semibold text-slate-500">
                  <span className="flex items-center gap-1 text-[#0b4f4a] bg-teal-50 px-3 py-1 rounded-full">
                    <Clock size={14} />
                    {job.type}
                  </span>
                  <span className="flex items-center gap-1 bg-slate-100 px-3 py-1 rounded-full">
                    <MapPin size={14} />
                    {job.location}
                  </span>
                </div>
                <p className="font-['Inter'] text-slate-600 text-base pt-2">
                  {job.desc}
                </p>
              </div>

              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 bg-[#0b4f4a] text-white font-['Poppins'] font-semibold px-6 py-3.5 rounded-xl whitespace-nowrap shadow-sm hover:bg-[#083a36] transition-colors"
              >
                <span>Apply Now</span>
                <ArrowRight size={18} />
              </Link>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
