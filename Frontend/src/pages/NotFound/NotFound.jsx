import React from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, SearchX } from "lucide-react";
import PageMeta from "../../components/Sections/PageMeta";

export default function NotFound() {
  return (
    <div className="w-full bg-[#f6f7f9]">
      <PageMeta
        title="Page not found"
        description="The page you are looking for could not be found."
      />
      <section className="site-container flex min-h-[58vh] flex-col items-center justify-center py-20 text-center">
        <div className="mb-6 inline-flex items-center gap-2 rounded-lg bg-[rgba(15,118,110,0.2)] px-4 py-2 font-['Inter'] text-sm font-bold text-[#0b4f4a]">
          <SearchX size={18} aria-hidden="true" />
          <span>404 — PAGE NOT FOUND</span>
        </div>
        <h1 className="mb-4 font-['Manrope'] font-bold text-black">
          We could not find that page.
        </h1>
        <p className="mb-8 max-w-xl font-['Inter'] text-[#475569]">
          The link may be out of date, or the page may have moved. Explore our
          services or head back to the homepage.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-[18px] bg-[#0b4f4a] px-7 py-3.5 font-['Poppins'] font-semibold text-white transition-colors hover:bg-[#083a36]"
          >
            <ArrowLeft size={18} aria-hidden="true" />
            Back to home
          </Link>
          <Link
            to="/services"
            className="inline-flex items-center gap-2 rounded-[18px] border-2 border-[#0b4f4a] px-7 py-3.5 font-['Poppins'] font-semibold text-[#0b4f4a] transition-colors hover:bg-[#0b4f4a]/5"
          >
            Explore services
          </Link>
        </div>
      </section>
    </div>
  );
}
