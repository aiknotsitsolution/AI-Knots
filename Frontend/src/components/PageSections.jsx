import React from "react";
import HeroPattern from "./Sections/HeroPattern";

export function PageIntro({
  eyebrow,
  title,
  description,
  Icon,
  patterned = false,
  children,
}) {
  return (
    <section
      className={`relative w-full text-center ${
        patterned
          ? "overflow-hidden pt-16 pb-16 md:pt-24 md:pb-20"
          : "bg-[#f8fafc] py-16 md:py-20"
      }`}
    >
      {patterned && <HeroPattern />}
      <div
        className={`mx-auto flex max-w-[1280px] flex-col items-center px-6 sm:px-10 lg:px-14 ${
          patterned ? "relative z-10" : ""
        }`}
      >
        <div className="mb-8 inline-flex items-center gap-2.5 whitespace-nowrap rounded-[8.8px] bg-[rgba(15,118,110,0.2)] px-5 py-2 font-['Inter'] text-[12px] font-bold text-[#0b4f4a]">
          {Icon && <Icon size={17.5} aria-hidden="true" />}
          <span>{eyebrow}</span>
        </div>
        <h1 className="mb-4 font-['Manrope'] font-bold text-black">{title}</h1>
        <p className="max-w-[720px] font-['Inter'] text-lg leading-relaxed text-[#475569] md:text-[17.6px]">
          {description}
        </p>
        {children}
      </div>
    </section>
  );
}

export function SectionIntro({ eyebrow, title, description, Icon }) {
  return (
    <div className="mb-8 text-center">
      <span className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-[rgba(15,118,110,0.2)] px-3 py-1 font-['Inter'] text-xs font-bold tracking-wide text-[#0b4f4a]">
        {Icon && <Icon size={14} aria-hidden="true" />}
        {eyebrow}
      </span>
      <h2 className="type-section-title font-['Manrope'] text-black">{title}</h2>
      <p className="mx-auto mt-3 max-w-[720px] font-['Inter'] leading-relaxed text-[#475569]">
        {description}
      </p>
    </div>
  );
}
