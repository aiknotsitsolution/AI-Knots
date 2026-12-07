import React, { useEffect, useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, Newspaper } from "lucide-react";
import {
  useGetTechNewsCategoriesQuery,
  useGetTechNewsQuery,
} from "../../services/api";
import ArticleListing from "../../components/ArticleListing";
import { StatusBanner } from "../../components/Cards";
import { Modal } from "../../components/Modal";
import { PageMeta } from "../../components/Sections";
import {
  ArticleGridSkeleton,
  CategoryPillsSkeleton,
} from "../../components/Skeleton";
import { getSafeExternalUrl, sanitizeHtml } from "../../utils/helpers";

const NEWS_PER_PAGE = 6;

const FALLBACK_ARTICLES = [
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

const FALLBACK_CATEGORIES = [
  "All",
  "Healthcare Technology",
  "Data Analysis",
  "Technology Trends",
];

function getPaginationRange(currentPage, totalPages) {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, index) => index + 1);
  }

  const pages = [1];
  const left = Math.max(2, currentPage - 1);
  const right = Math.min(totalPages - 1, currentPage + 1);

  if (left > 2) pages.push("ellipsis-left");
  for (let p = left; p <= right; p += 1) {
    pages.push(p);
  }
  if (right < totalPages - 1) pages.push("ellipsis-right");
  pages.push(totalPages);

  return pages;
}

export default function TechNews() {
  const [selectedArticle, setSelectedArticle] = useState(null);
  const [activeCategory, setActiveCategory] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);

  const {
    data: fetchedCategories = ["All"],
    isLoading: categoriesLoading,
  } = useGetTechNewsCategoriesQuery();
  const { data, isLoading, isFetching, isError, refetch } = useGetTechNewsQuery({
    page: currentPage,
    limit: NEWS_PER_PAGE,
    category: activeCategory,
  });

  useEffect(() => {
    setCurrentPage(1);
  }, [activeCategory]);

  const newsItems = data?.items || [];
  const usingFallback =
    !isLoading &&
    (isError || (activeCategory === "All" && newsItems.length === 0));

  const categories = useMemo(() => {
    if (data?.categories?.length > 1) return data.categories;
    if (fetchedCategories.length > 1) return fetchedCategories;
    return FALLBACK_CATEGORIES;
  }, [data?.categories, fetchedCategories]);

  const posts = useMemo(() => {
    if (usingFallback) {
      return activeCategory === "All"
        ? FALLBACK_ARTICLES
        : FALLBACK_ARTICLES.filter((item) => item.category === activeCategory);
    }

    return newsItems.map((item) => ({
      ...item,
      id: item.id || item.slug,
      slug: item.slug || item.id,
      externalUrl: getSafeExternalUrl(item.link),
      description: item.excerpt || item.description,
      date: item.date || "",
    }));
  }, [activeCategory, newsItems, usingFallback]);

  const totalPages = usingFallback
    ? 1
    : Math.max(1, data?.pagination?.totalPages || 1);

  const pageNumbers = useMemo(
    () => getPaginationRange(currentPage, totalPages),
    [currentPage, totalPages]
  );

  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <section className="w-full bg-[#f6f7f9]">
      <PageMeta
        title="Tech News"
        description="Read the latest updates across artificial intelligence, cybersecurity, cloud computing, and modern software."
        canonicalPath="/tech-news"
      />

      {/* FEATURED ARTICLE HEADER */}
      <section className="w-full pt-12 md:pt-14 pb-7">
        <div className="site-container flex flex-col items-center text-center">
          <div className="inline-flex items-center gap-2 bg-[rgba(15,118,110,0.2)] text-[#0b4f4a] px-3 py-1.5 rounded-lg mb-3 font-['Inter'] font-bold text-xs">
            <Newspaper size={12} aria-hidden="true" />
            <span>UPDATES &amp; INSIGHTS</span>
          </div>

          <h1 className="font-['Manrope'] font-bold text-black mb-4">
            Tech News &amp; Innovation Dispatches
          </h1>

          <p className="font-['Inter'] text-base md:text-[15px] text-[#475569] max-w-[680px] leading-relaxed">
            Read the latest updates across artificial intelligence, cybersecurity,
            cloud computing, and modern software.
          </p>
        </div>
      </section>

      {isError && (
        <section className="w-full pb-4">
          <div className="site-container">
            <StatusBanner
              variant="error"
              title="Unable to Load Live Tech News"
              message="Showing featured tech news while the live feed reconnects."
              onRetry={refetch}
            />
          </div>
        </section>
      )}

      {isLoading || (isFetching && !usingFallback) ? (
        <>
          <section className="w-full pb-6">
            <div className="site-container">
              {categoriesLoading && categories.length <= 1 ? (
                <CategoryPillsSkeleton count={6} />
              ) : (
                <div className="flex flex-wrap justify-center gap-3 md:gap-5">
                  {categories.map((category) => (
                    <button
                      key={category}
                      type="button"
                      onClick={() => setActiveCategory(category)}
                      aria-pressed={activeCategory === category}
                      className={`blog-filter-pill font-['Inter'] text-sm md:text-base text-black ${
                        activeCategory === category ? "active" : ""
                      }`}
                    >
                      {category}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </section>
          <section className="w-full pb-12 md:pb-16">
            <div className="site-container">
              <ArticleGridSkeleton count={NEWS_PER_PAGE} variant="tech-news" />
            </div>
          </section>
        </>
      ) : (
        <>
          <ArticleListing
            categories={categories}
            posts={posts}
            shareBasePath="/tech-news"
            basePath="/tech-news"
            descriptionLines={2}
            showLikes={false}
            showComments={false}
            activeCategory={activeCategory}
            onCategoryChange={setActiveCategory}
            isFetching={isFetching}
            onSelectPost={(post) => setSelectedArticle(post)}
          />

          {totalPages > 1 && (
            <section className="w-full pb-14">
              <div className="site-container flex flex-wrap items-center justify-center gap-2">
                <button
                  type="button"
                  onClick={() => handlePageChange(currentPage - 1)}
                  disabled={currentPage === 1}
                  className="blog-filter-pill flex h-10 w-10 items-center justify-center text-[#0b4f4a] disabled:cursor-not-allowed disabled:opacity-40"
                  aria-label="Previous page"
                >
                  <ChevronLeft size={16.2} />
                </button>

                {pageNumbers.map((item) =>
                  typeof item === "string" ? (
                    <span
                      key={item}
                      className="px-2 font-['Inter'] text-sm text-slate-400"
                      aria-hidden="true"
                    >
                      &hellip;
                    </span>
                  ) : (
                    <button
                      key={item}
                      type="button"
                      onClick={() => handlePageChange(item)}
                      aria-label={`Go to page ${item}`}
                      aria-current={currentPage === item ? "page" : undefined}
                      className={`blog-filter-pill h-10 min-w-10 px-3 font-['Inter'] text-sm font-semibold text-[#0b4f4a] ${
                        currentPage === item ? "active" : ""
                      }`}
                    >
                      {item}
                    </button>
                  )
                )}

                <button
                  type="button"
                  onClick={() => handlePageChange(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  className="blog-filter-pill flex h-10 w-10 items-center justify-center text-[#0b4f4a] disabled:cursor-not-allowed disabled:opacity-40"
                  aria-label="Next page"
                >
                  <ChevronRight size={16.2} />
                </button>
              </div>
            </section>
          )}
        </>
      )}

      <Modal
        open={Boolean(selectedArticle)}
        onClose={() => setSelectedArticle(null)}
        title={selectedArticle?.title || "Tech News Dispatch"}
        description={
          selectedArticle
            ? [selectedArticle.category, selectedArticle.date].filter(Boolean).join(" • ")
            : ""
        }
        maxWidthClass="max-w-2xl"
      >
        {selectedArticle && (
          <div className="space-y-4">
            {selectedArticle.image && (
              <div className="overflow-hidden rounded-xl bg-slate-100">
                <img
                  src={selectedArticle.image}
                  alt={selectedArticle.title}
                  className="max-h-72 w-full object-cover"
                />
              </div>
            )}
            {selectedArticle.descriptionHtml ? (
              <div
                className="rich-html-content font-['Inter'] text-sm leading-relaxed text-slate-700"
                dangerouslySetInnerHTML={{
                  __html: sanitizeHtml(selectedArticle.descriptionHtml),
                }}
              />
            ) : (
              <p className="font-['Inter'] text-sm leading-relaxed text-slate-700">
                {selectedArticle.description}
              </p>
            )}
          </div>
        )}
      </Modal>
    </section>
  );
}
