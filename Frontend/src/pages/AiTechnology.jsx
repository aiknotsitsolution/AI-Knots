import React from "react";
import { Sparkles } from "lucide-react";
import ArticleListing from "../components/ArticleListing";

const categories = [
  "All",
  "Healthcare Technology",
  "Data Analysis",
  "Technology Trends",
];

const articles = [
  {
    id: 4,
    title: "How Artificial Intelligence Is Transforming Businesses",
    category: "Technology Trends",
    date: "Jun 26, 2026",
    views: "03",
    image: "/blog/01-future-smart-cities.webp",
    description:
      "Discover how artificial intelligence is transforming modern businesses through automation, intelligent decision-making, and innovative digital solutions.",
  },
  {
    id: 1,
    title: "Future of Smart Cities",
    category: "Technology Trends",
    date: "Jun 26, 2026",
    views: "03",
    image: "/blog/02-website-development.webp",
    description:
      "Future of Smart Cities and Technology: How Innovation Transforms Urban Living. Introduction read more...",
  },
  {
    id: 14,
    title: "Smart Technology and the Rise of Connected Cities",
    category: "Technology Trends",
    date: "Jun 26, 2026",
    views: "03",
    image: "/blog/03-smart-city-technology.webp",
    description:
      "Discover how IoT, smart infrastructure, and connected technologies are transforming urban environments into more efficient and sustainable cities.",
  },
];

export default function AiTechnology() {
  return (
    <main className="w-full bg-[#f6f7f9]">
      <section className="w-full pt-12 md:pt-14 pb-7">
        <div className="site-container flex flex-col items-center text-center">
          <div className="inline-flex items-center gap-2 bg-[rgba(15,118,110,0.2)] text-[#0b4f4a] px-3 py-1.5 rounded-lg mb-3 font-['Inter'] font-bold text-xs">
            <Sparkles size={12} aria-hidden="true" />
            <span>ARTIFICIAL INTELLIGENCE</span>
          </div>
          <h1 className="font-['Manrope'] font-bold text-black mb-4">
            AI Technology
          </h1>
          <p className="font-['Inter'] text-base md:text-[12px] text-[#475569] max-w-[680px] leading-relaxed">
            Explore the latest ideas and developments in artificial intelligence,
            data, and smart technology.
          </p>
        </div>
      </section>
      <ArticleListing
        categories={categories}
        posts={articles}
        shareBasePath="/ai-technology"
      />
    </main>
  );
}
