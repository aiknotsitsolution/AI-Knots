import React from "react";
import { Sparkles } from "lucide-react";

export function SectionIntro({
  eyebrow,
  title,
  description,
  align = "center",
  className = "",
}) {
  const isLeft = align === "left";
  return (
    <div
      className={`${
        isLeft ? "text-left" : "mx-auto text-center"
      } max-w-4xl ${className}`.trim()}
    >
      {eyebrow && (
        <span className="inline-flex items-center gap-2 rounded-[8.8px] bg-[rgba(15,118,110,0.2)] px-4 py-1.5 font-['Inter'] text-[12px] font-bold uppercase tracking-wider text-[#0b4f4a]">
          <Sparkles size={14} aria-hidden="true" />
          {eyebrow}
        </span>
      )}
      {title && (
        <h2 className="type-section-title mt-4 font-['Manrope'] font-bold text-black">
          {title}
        </h2>
      )}
      {description && (
        <p
          className={`type-lead mt-4 font-['Inter'] text-slate-600 ${
            isLeft ? "max-w-3xl" : "mx-auto max-w-3xl"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}

export function PageIntro({
  eyebrow,
  title,
  description,
  className = "",
  children,
}) {
  return (
    <section
      className={`border-b border-black/6 bg-[#f7f8fa] pb-12 pt-10 md:pb-16 md:pt-14 ${className}`.trim()}
    >
      <div className="site-container text-center">
        {eyebrow && (
          <p className="inline-flex items-center gap-2 rounded-[8.8px] bg-[rgba(15,118,110,0.2)] px-4 py-1.5 font-['Inter'] text-[12px] font-bold uppercase tracking-wider text-[#0b4f4a]">
            {eyebrow}
          </p>
        )}
        <h1 className="mx-auto mt-4 max-w-4xl font-['Manrope'] font-bold tracking-[-0.03em] text-black">
          {title}
        </h1>
        {description && (
          <p className="type-lead mx-auto mt-4 max-w-3xl font-['Inter'] text-slate-600">
            {description}
          </p>
        )}
        {children}
      </div>
    </section>
  );
}
