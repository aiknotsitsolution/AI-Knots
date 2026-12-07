import React from "react";

/**
 * Accessible, light/dark-aware skeleton block using GPU-friendly shimmer.
 */
export function SkeletonBlock({ className = "" }) {
  return (
    <div
      aria-hidden="true"
      className={`skeleton-shimmer rounded-lg ${className}`.trim()}
    />
  );
}

/**
 * Filter pill bar skeleton matching Blog, AI Technology, and Tech News filters.
 */
export function CategoryPillsSkeleton({ count = 5 }) {
  const widths = ["w-16", "w-36", "w-28", "w-32", "w-24", "w-40"];
  return (
    <div
      className="flex flex-wrap justify-center gap-3 md:gap-5"
      aria-hidden="true"
    >
      {Array.from({ length: count }, (_, idx) => (
        <SkeletonBlock
          key={idx}
          className={`h-9 rounded-full ${widths[idx % widths.length]}`}
        />
      ))}
    </div>
  );
}

/**
 * Structured card grid skeleton matching Blog, AI Technology, and Tech News cards.
 */
export function ArticleGridSkeleton({
  count = 6,
  variant = "blog", // "blog" | "ai-tech" | "tech-news"
  showLikes = variant !== "tech-news",
  showComments = variant !== "tech-news",
}) {
  return (
    <div
      role="status"
      aria-label="Loading articles"
      className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3"
    >
      {Array.from({ length: count }, (_, idx) => (
        <div
          key={idx}
          className="figma-gradient-card flex !min-h-0 flex-col p-4 md:p-5"
        >
          <SkeletonBlock className="aspect-[1.75] w-full rounded-[11.2px]" />

          <div className="mt-3 mb-2 flex items-center justify-between gap-2">
            <SkeletonBlock className="h-6 w-28 rounded-lg" />
            <SkeletonBlock className="h-4 w-12 rounded-md" />
          </div>

          <SkeletonBlock className="mb-1.5 h-5 w-11/12" />
          <SkeletonBlock className="mb-3 h-5 w-3/4" />

          <SkeletonBlock className="mb-3 h-4 w-28" />

          <SkeletonBlock className="mb-1.5 h-3.5 w-full" />
          <SkeletonBlock className="mb-4 h-3.5 w-5/6" />

          <div className="mt-auto flex items-center gap-2">
            <SkeletonBlock className="h-12 flex-1 rounded-[11.2px]" />
            {showLikes && (
              <SkeletonBlock className="h-12 w-12 shrink-0 rounded-[11.2px]" />
            )}
            {showComments && (
              <SkeletonBlock className="h-12 w-12 shrink-0 rounded-[11.2px]" />
            )}
            <SkeletonBlock className="h-12 w-12 shrink-0 rounded-[11.2px]" />
          </div>
        </div>
      ))}
    </div>
  );
}

/**
 * Full article detail skeleton matching ArticleDetailView (Blog & AI Tech detail).
 */
export function ArticleDetailSkeleton() {
  return (
    <main className="w-full bg-white" role="status" aria-label="Loading article">
      <SkeletonBlock className="h-[clamp(180px,35vw,480px)] w-full rounded-none" />

      <div className="site-container py-6 md:py-10">
        <SkeletonBlock className="mb-4 h-7 w-32 rounded-lg" />
        <SkeletonBlock className="mb-2 h-10 w-5/6 rounded-xl" />
        <SkeletonBlock className="mb-6 h-10 w-2/3 rounded-xl" />

        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-y border-black/8 py-3.5">
          <div className="flex flex-wrap items-center gap-5">
            <SkeletonBlock className="h-4 w-32" />
            <SkeletonBlock className="h-4 w-24" />
            <SkeletonBlock className="h-4 w-20" />
          </div>
          <div className="flex items-center gap-2.5">
            <SkeletonBlock className="h-10 w-24 rounded-lg" />
            <SkeletonBlock className="h-10 w-10 rounded-lg" />
          </div>
        </div>

        <div className="space-y-3.5">
          <SkeletonBlock className="h-4 w-full" />
          <SkeletonBlock className="h-4 w-11/12" />
          <SkeletonBlock className="h-4 w-full" />
          <SkeletonBlock className="h-4 w-4/5" />
          <SkeletonBlock className="h-4 w-full" />
          <SkeletonBlock className="h-4 w-3/4" />
        </div>

        <SkeletonBlock className="mt-8 h-5 w-32" />
      </div>

      <section className="w-full bg-[#f6f7f9] py-12 md:py-16">
        <div className="site-container">
          <SkeletonBlock className="mb-5 h-8 w-44" />
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="flex min-h-[150px] flex-col items-center justify-center rounded-2xl border border-slate-200 bg-white p-5"
              >
                <SkeletonBlock className="mb-3 size-16 rounded-full" />
                <SkeletonBlock className="mb-2 h-4 w-32" />
                <SkeletonBlock className="h-3.5 w-4/5" />
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

/**
 * Project showcase card skeleton matching RecentWork.jsx cards.
 */
export function WorkGridSkeleton({ count = 6 }) {
  return (
    <div
      role="status"
      aria-label="Loading projects"
      className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3"
    >
      {Array.from({ length: count }, (_, idx) => (
        <div
          key={idx}
          className="flex flex-col overflow-hidden rounded-[22px] border border-slate-200 bg-white p-4 shadow-sm"
        >
          <SkeletonBlock className="aspect-[1.46] w-full rounded-xl" />
          <div className="mt-4 flex flex-1 flex-col">
            <SkeletonBlock className="mb-2 h-5 w-24 rounded-full" />
            <SkeletonBlock className="mb-2 h-6 w-4/5" />
            <SkeletonBlock className="mb-1.5 h-3.5 w-full" />
            <SkeletonBlock className="mb-4 h-3.5 w-2/3" />
            <SkeletonBlock className="mt-auto h-10 w-36 rounded-xl" />
          </div>
        </div>
      ))}
    </div>
  );
}

/**
 * Job role card skeleton matching Careers.jsx opportunities grid.
 */
export function CareersGridSkeleton({ count = 3 }) {
  return (
    <div
      role="status"
      aria-label="Loading open positions"
      className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3"
    >
      {Array.from({ length: count }, (_, idx) => (
        <div
          key={idx}
          className="figma-gradient-card flex !min-h-[340px] flex-col p-6"
        >
          <SkeletonBlock className="mb-4 h-6 w-28 rounded-full" />
          <SkeletonBlock className="mb-3 h-7 w-3/4" />
          <SkeletonBlock className="mb-1.5 h-3.5 w-full" />
          <SkeletonBlock className="mb-1.5 h-3.5 w-11/12" />
          <SkeletonBlock className="mb-6 h-3.5 w-2/3" />
          <div className="mt-auto space-y-3">
            <SkeletonBlock className="h-4 w-40" />
            <SkeletonBlock className="h-11 w-full rounded-xl" />
          </div>
        </div>
      ))}
    </div>
  );
}

/**
 * Gallery card skeleton matching Gallery.jsx photo grid.
 */
export function GalleryGridSkeleton({ count = 4 }) {
  return (
    <div
      role="status"
      aria-label="Loading gallery"
      className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:gap-8"
    >
      {Array.from({ length: count }, (_, idx) => (
        <div
          key={idx}
          className="overflow-hidden rounded-[19.2px] bg-white p-3 shadow-[0_8px_24px_rgba(0,0,0,0.06)]"
        >
          <SkeletonBlock className="aspect-[4/3] w-full rounded-[14.4px]" />
        </div>
      ))}
    </div>
  );
}

/**
 * Page-level route transition skeleton replacing plain spinner in Suspense fallback.
 */
export function PageRouteSkeleton() {
  return (
    <div
      className="w-full bg-[#f6f7f9] py-14 md:py-20"
      role="status"
      aria-label="Loading page"
    >
      <div className="site-container flex flex-col items-center text-center">
        <SkeletonBlock className="mb-5 h-7 w-36 rounded-lg" />
        <SkeletonBlock className="mb-4 h-12 w-full max-w-2xl rounded-xl" />
        <SkeletonBlock className="mb-10 h-5 w-full max-w-xl" />
      </div>
      <div className="site-container">
        <ArticleGridSkeleton count={3} />
      </div>
    </div>
  );
}
