import React from "react";
import GradientCard from "../Cards/GradientCard";

export default function ProcessSection({ steps = [] }) {
  return (
    <div className="relative z-10 grid grid-cols-1 items-start gap-6 pt-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4">
      {steps.map((step, index) => (
        <GradientCard
          key={step.number || index}
          className={`process-card min-h-[200px] justify-center ${
            index % 2 === 1
              ? "lg:translate-y-[44px] lg:rotate-[2deg]"
              : "lg:-rotate-[2deg]"
          }`}
        >
          <span className="mb-3 font-['Manrope'] text-[28px] font-bold leading-none text-[#0b4f4a]">
            {step.number}
          </span>
          <h3 className="mb-2 font-['Poppins'] text-[17px] font-semibold text-black">
            {step.title}
          </h3>
          <p className="max-w-[260px] font-['Inter'] text-[13px] leading-[1.55] text-slate-600">
            {step.description}
          </p>
        </GradientCard>
      ))}
    </div>
  );
}
