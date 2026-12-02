import React from "react";
import { Image as ImageIcon } from "lucide-react";

export default function Gallery() {
  const images = [
    { title: "Team Collaboration & Brainstorming", category: "Culture" },
    { title: "AI Automation Deployment Center", category: "Technology" },
    { title: "Client Strategy & Workshop Sessions", category: "Work" },
    { title: "Modern Workspace & Engineering Hub", category: "Office" },
    { title: "Celebrations & Team Milestones", category: "Events" },
    { title: "Design Sprint & Ideation", category: "Innovation" },
  ];

  return (
    <div className="w-full bg-white flex flex-col items-center">
      <section className="w-full py-16 md:py-24 bg-[#f8fafc] border-b border-slate-200 text-center">
        <div className="max-w-[1568px] mx-auto px-4 sm:px-8 flex flex-col items-center">
          <div className="inline-flex items-center gap-2 bg-[rgba(15,118,110,0.2)] text-[#0b4f4a] px-4 py-1.5 rounded-[11px] mb-4 font-['Inter'] font-bold text-sm tracking-wide">
            <ImageIcon size={18} />
            <span>LIFE AT AI KNOTS</span>
          </div>
          <h1 className="font-['Manrope'] font-bold text-black mb-4">
            Gallery &amp; Team Moments
          </h1>
          <p className="font-['Inter'] font-normal text-lg md:text-[22px] text-[#475569] max-w-4xl leading-relaxed">
            A glimpse into our vibrant office culture, engineering sessions, and the passionate team behind AI Knots.
          </p>
        </div>
      </section>

      <section className="w-full py-20 max-w-[1568px] mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {images.map((img, i) => (
            <div
              key={img.title}
              className="bg-slate-50 border border-slate-200 rounded-[24px] overflow-hidden shadow-sm hover:shadow-md transition-all group"
            >
              <div className="h-64 bg-slate-200 overflow-hidden relative flex items-center justify-center">
                <img
                  src="/who-we-are.png"
                  alt={img.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-6">
                <span className="text-xs font-bold text-[#0b4f4a] uppercase tracking-wider block mb-1">
                  {img.category}
                </span>
                <h3 className="font-['Manrope'] font-bold text-lg text-black">
                  {img.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
