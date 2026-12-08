import React, { useEffect, useState } from "react";
import {
  ShieldCheck,
  Eye,
  Heart,
  MessageCircle,
  ChevronLeft,
  ChevronRight,
  CalendarDays,
} from "lucide-react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  useGetBlogCategoriesQuery,
  useGetBlogsQuery,
  useToggleBlogLikeMutation,
} from "../../services/api";
import { OtpVerificationModal } from "../../components/Modal";
import { PageMeta, ShareButton } from "../../components/Sections";
import { selectLikedIds, selectVerifiedReader } from "../../store/selectors";
import { setItemLiked } from "../../store/slices/preferencesSlice";
import { showToast } from "../../store/slices/uiSlice";
import { StatusBanner } from "../../components/Cards";
import {
  ArticleGridSkeleton,
  CategoryPillsSkeleton,
} from "../../components/Skeleton";
import { FALLBACK_POSTS } from "../../data/blogFallbackPosts";
import blogPageContent from "../../data/pages/blog.json";

const POSTS_PER_PAGE = 6;

const FALLBACK_CATEGORIES = blogPageContent.fallbackCategories;

export default function Blog() {
  const dispatch = useDispatch();
  const likedIds = useSelector(selectLikedIds);
  const verifiedReader = useSelector(selectVerifiedReader);
  const [toggleBlogLike, { isLoading: isLiking }] = useToggleBlogLikeMutation();

  const [activeCategory, setActiveCategory] = useState("All");
  const [likeTarget, setLikeTarget] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);

  const {
    data: fetchedCategories = ["All"],
    isLoading: categoriesLoading,
  } = useGetBlogCategoriesQuery();
  const { data, isLoading, isFetching, isError, refetch } = useGetBlogsQuery({
    page: currentPage,
    limit: POSTS_PER_PAGE,
    category: activeCategory,
  });

  useEffect(() => {
    setCurrentPage(1);
  }, [activeCategory]);

  const apiPosts = (data?.items || []).map((post) => ({
    ...post,
    description: post.excerpt || post.description,
    date: post.date || "",
  }));

  const usingFallback =
    !isLoading &&
    (isError || (activeCategory === "All" && apiPosts.length === 0));

  const filteredFallback =
    activeCategory === "All"
      ? FALLBACK_POSTS
      : FALLBACK_POSTS.filter((post) => post.category === activeCategory);

  const fallbackTotalPages = Math.ceil(
    filteredFallback.length / POSTS_PER_PAGE
  );

  const fallbackPagePosts = filteredFallback.slice(
    (currentPage - 1) * POSTS_PER_PAGE,
    currentPage * POSTS_PER_PAGE
  );

  const posts = usingFallback ? fallbackPagePosts : apiPosts;

  const categories =
    fetchedCategories.length > 1 ? fetchedCategories : FALLBACK_CATEGORIES;

  const totalPages = usingFallback
    ? Math.max(1, fallbackTotalPages)
    : Math.max(1, data?.pagination?.totalPages || 1);

  const executeLike = async (post, reader) => {
    try {
      const res = await toggleBlogLike({
        postId: post.id,
        email: reader.email,
        userId: reader.userId,
        slug: post.slug || post.id,
      }).unwrap();
      const liked =
        typeof res?.liked === "boolean" ? res.liked : !likedIds.includes(post.id);
      dispatch(setItemLiked({ id: post.id, liked }));
      dispatch(
        showToast({
          type: "success",
          message: liked ? "Article liked!" : "Like removed.",
        })
      );
    } catch (err) {
      dispatch(
        showToast({
          type: "error",
          message:
            err?.data?.message ||
            "Could not update your like. Please verify your details and try again.",
        })
      );
    }
  };

  const handleLikeClick = (post) => {
    if (usingFallback) {
      dispatch(
        showToast({
          type: "info",
          message: "Likes are available on live published articles.",
        })
      );
      return;
    }
    if (verifiedReader?.email) {
      executeLike(post, verifiedReader);
      return;
    }
    setLikeTarget(post);
  };

  const handleCategoryChange = (category) => {
    setActiveCategory(category);
  };

  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <section className="w-full bg-[#f6f7f9]">
      <PageMeta
        title={blogPageContent.meta.title}
        description={blogPageContent.meta.description}
        canonicalPath="/blog"
      />

      {/* FEATURED ARTICLE HEADER */}
      <section className="w-full pt-12 md:pt-14 pb-7">
        <div className="site-container flex flex-col items-center text-center">
          <div className="inline-flex items-center gap-2 bg-[rgba(15,118,110,0.2)] text-[#0b4f4a] px-3 py-1.5 rounded-lg mb-3 font-['Inter'] font-bold text-xs">
            <ShieldCheck size={12} />
            <span>{blogPageContent.hero.badge}</span>
          </div>

          <h1 className="font-['Manrope'] font-bold text-black mb-4">
            {blogPageContent.hero.title}
          </h1>

          <p className="font-['Inter'] text-base md:text-[15px] text-[#475569] max-w-[680px] leading-relaxed">
            {blogPageContent.hero.description}
          </p>
        </div>
      </section>

      {/* CATEGORY FILTERS */}
      <section className="w-full pb-5">
        <div className="site-container">
          {categoriesLoading && categories.length <= 1 ? (
            <CategoryPillsSkeleton count={6} />
          ) : (
            <div className="flex flex-wrap justify-center gap-3 md:gap-5">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => handleCategoryChange(category)}
                  className={`blog-filter-pill font-['Inter'] text-sm md:text-base text-black ${activeCategory === category ? "active" : ""}`}
                >
                  {category}
                </button>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* BLOG CARDS */}
      <section className="w-full pb-8 md:pb-12">
        <div className="site-container">
          {isError && (
            <div className="mb-6">
              <StatusBanner
                variant="error"
                title="Unable to Load Live Articles"
                message="Showing featured articles while the live blog reconnects."
                onRetry={refetch}
              />
            </div>
          )}

          {isLoading || (isFetching && !usingFallback) ? (
            <ArticleGridSkeleton count={POSTS_PER_PAGE} variant="blog" />
          ) : (
            <div
              className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 transition-opacity ${
                isFetching ? "opacity-70" : "opacity-100"
              }`}
            >
              {posts.map((post) => (
                <article
                  key={post.id}
                  className="figma-gradient-card group relative !min-h-0 flex flex-col"
                >
                  <Link
                    to={`/blog/${post.slug || post.id}`}
                    aria-label={`Read ${post.title}`}
                    className="absolute inset-0 z-0 rounded-[11.2px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#0b4f4a] focus-visible:outline-offset-2"
                  />
                  <div className="relative z-10 flex flex-1 flex-col pointer-events-none">
                    {/* BLOG IMAGE */}
                    <div className="w-full aspect-[1.75] rounded-[11.2px] overflow-hidden bg-slate-200">
                      <img
                        src={post.image}
                        alt={post.title}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>

                    {/* CATEGORY AND VIEWS */}
                    <div className="flex items-center justify-between gap-2 mt-3 mb-2">
                      <span className="bg-[#c9e1de] text-[#0b4f4a] px-4 py-1 rounded-lg text-[12px] font-bold font-['Inter']">
                        {post.category}
                      </span>

                      <div className="flex items-center gap-3 text-sm text-[#404040]">
                        <span className="flex items-center gap-1" title="Views">
                          <Eye size={12} className="text-[#404040]" aria-hidden="true" />
                          {post.views}
                        </span>
                        {typeof post.likes === "number" && (
                          <span className="flex items-center gap-1" title="Likes">
                            <Heart size={12} className="text-[#0b4f4a]" aria-hidden="true" />
                            {post.likes}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* TITLE */}
                    <h2 className="font-['Manrope'] font-bold text-lg md:text-[15.2px] text-black mb-2 line-clamp-2">
                      {post.title}
                    </h2>

                    {/* AUTHOR & DATE */}
                    <div className="mb-2 flex flex-wrap items-center gap-x-3 gap-y-1 font-['Inter'] text-sm text-[#475569]">
                      <span>By {post.author}</span>
                      {post.date && (
                        <span className="inline-flex items-center gap-1 text-xs">
                          <CalendarDays size={12} className="text-[#0b4f4a]" aria-hidden="true" />
                          {post.date}
                        </span>
                      )}
                    </div>

                    {/* DESCRIPTION */}
                    <p className="font-['Inter'] text-[12px] text-[#404040] leading-[1.6] mb-3 line-clamp-2">
                      {post.description}
                    </p>

                    {/* ACTION BUTTONS */}
                    <div className="pointer-events-auto flex items-center gap-2 mt-auto">
                      <Link
                        to={`/blog/${post.slug || post.id}`}
                        className="flex-1 bg-[#0b4f4a] text-white rounded-[11.2px] py-3 text-center text-sm font-semibold hover:bg-[#083c38] transition-colors"
                      >
                        Read More
                      </Link>

                      <button
                        type="button"
                        onClick={() => handleLikeClick(post)}
                        disabled={isLiking}
                        aria-label={
                          likedIds.includes(post.id)
                            ? "Unlike article"
                            : "Like article"
                        }
                        aria-pressed={likedIds.includes(post.id)}
                        className={`w-[38.4px] h-[38.4px] flex items-center justify-center rounded-[11.2px] transition-all disabled:opacity-60 ${likedIds.includes(post.id)
                            ? "bg-[#0b4f4a] text-white"
                            : "bg-[#c9e1de] text-[#0b4f4a] hover:bg-[#b2d4cf]"
                          }`}
                      >
                        <Heart
                          size={17.5}
                          fill={
                            likedIds.includes(post.id)
                              ? "currentColor"
                              : "none"
                          }
                        />
                      </button>

                      <Link
                        to={`/blog/${post.slug || post.id}#comments`}
                        aria-label="View comments"
                        className="w-[38.4px] h-[38.4px] flex items-center justify-center rounded-[11.2px] bg-[#c9e1de] text-[#0b4f4a] hover:bg-[#b2d4cf] transition-colors"
                      >
                        <MessageCircle size={17.5} />
                      </Link>
                      <ShareButton
                        post={post}
                        shareUrl={`/blog/${post.slug || post.id}`}
                        className="flex h-[38.4px] w-[38.4px] items-center justify-center rounded-[11.2px] bg-[#c9e1de] text-[#0b4f4a] transition-colors hover:bg-[#b2d4cf]"
                      />
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}

          {/* NO POSTS FOUND */}
          {!isLoading && !isError && posts.length === 0 && (
            <p className="text-center text-slate-500 py-12 font-['Inter']">
              No articles found in this category.
            </p>
          )}

          {/* PAGINATION */}
          {totalPages > 1 && (
            <div className="flex flex-wrap items-center justify-center gap-2 mt-12">
              {/* PREVIOUS BUTTON */}
              <button
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className="blog-filter-pill flex items-center justify-center w-10 h-10 text-[#0b4f4a] disabled:opacity-40 disabled:cursor-not-allowed"
                aria-label="Previous page"
              >
                <ChevronLeft size={16.2} />
              </button>

              {/* PAGE NUMBERS */}
              {Array.from({ length: totalPages }, (_, index) => index + 1).map(
                (page) => (
                  <button
                    key={page}
                    onClick={() => handlePageChange(page)}
                    aria-label={`Go to page ${page}`}
                    aria-current={currentPage === page ? "page" : undefined}
                    className={`blog-filter-pill min-w-10 h-10 px-3 font-['Inter'] text-sm font-semibold text-[#0b4f4a] ${currentPage === page ? "active" : ""}`}
                  >
                    {page}
                  </button>
                )
              )}

              {/* NEXT BUTTON */}
              <button
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                className="blog-filter-pill flex items-center justify-center w-10 h-10 text-[#0b4f4a] disabled:opacity-40 disabled:cursor-not-allowed"
                aria-label="Next page"
              >
                <ChevronRight size={16.2} />
              </button>
            </div>
          )}
        </div>
      </section>

      <OtpVerificationModal
        open={Boolean(likeTarget)}
        onClose={() => setLikeTarget(null)}
        mode="blog"
        targetId={likeTarget?.id}
        title="Verify Your Details"
        subtitle="Verify once to like this article."
        onVerified={async (reader) => {
          if (likeTarget) await executeLike(likeTarget, reader);
          setLikeTarget(null);
        }}
      />
    </section>
  );
}
