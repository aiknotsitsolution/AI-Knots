import React from "react";
import { Newspaper } from "lucide-react";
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
    image: "/blog/03-smart-city-technology.webp",
    description:
      "A look at how AI, automation, and connected systems are changing the way modern businesses work.",
  },
  {
    id: 8,
    title: "Cybersecurity Challenges in the Digital World",
    category: "Technology Trends",
    date: "Jun 26, 2026",
    views: "03",
    image: "/blog/03-smart-city-technology.webp",
    description:
      "Explore modern cybersecurity threats, data protection strategies, and essential security practices for businesses.",
  },
  {
    id: 9,
    title: "How Cloud Computing Is Changing Modern IT",
    category: "Technology Trends",
    date: "Jun 26, 2026",
    views: "03",
    image: "/blog/03-smart-city-technology.webp",
    description:
      "Discover how cloud computing helps organizations improve scalability and build flexible digital environments.",
  },
];

export default function TechNews() {
  return (
    <main className="w-full bg-[#f6f7f9]">
      <section className="w-full pt-12 md:pt-14 pb-7">
        <div className="site-container flex flex-col items-center text-center">
          <div className="inline-flex items-center gap-2 bg-[rgba(15,118,110,0.2)] text-[#0b4f4a] px-3 py-1.5 rounded-lg mb-3 font-['Inter'] font-bold text-xs">
            <Newspaper size={12} aria-hidden="true" />
            <span>UPDATES &amp; INSIGHTS</span>
          </div>
          <h1 className="font-['Manrope'] font-bold text-black mb-4">
            Tech News &amp; Innovation Dispatches
          </h1>
          <p className="font-['Inter'] text-base md:text-[12px] text-[#475569] max-w-[680px] leading-relaxed">
            Read the latest updates across artificial intelligence, cybersecurity,
            cloud computing, and modern software.
          </p>
        </div>
      </section>
      <ArticleListing
        categories={categories}
        posts={articles}
        shareBasePath="/tech-news"
      />
    </main>
  );
}
