import React, { useMemo, useState } from "react";
import { CalendarDays, Eye, Heart, MessageCircle } from "lucide-react";
import { Link } from "react-router-dom";
import LikeDialog from "./LikeDialog";
import ShareButton from "./ShareButton";

export default function ArticleListing({ categories, posts, shareBasePath }) {
  const [activeCategory, setActiveCategory] = useState("All");
  const [likedPosts, setLikedPosts] = useState([]);
  const [pendingLikeId, setPendingLikeId] = useState(null);

  const visiblePosts = useMemo(
    () =>
      activeCategory === "All"
        ? posts
        : posts.filter((post) => post.category === activeCategory),
    [activeCategory, posts]
  );

  const toggleLike = (id) => {
    setLikedPosts((current) =>
      current.includes(id)
        ? current.filter((postId) => postId !== id)
        : [...current, id]
    );
  };

  const handleLikeClick = (postId) => {
    if (likedPosts.includes(postId)) {
      toggleLike(postId);
      return;
    }

    setPendingLikeId(postId);
  };

  const confirmLike = () => {
    if (pendingLikeId === null) return;

    setLikedPosts((current) =>
      current.includes(pendingLikeId) ? current : [...current, pendingLikeId]
    );
    setPendingLikeId(null);
  };

  return (
    <>
      <section className="w-full pb-6">
        <div className="site-container flex flex-wrap justify-center gap-3 md:gap-5">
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
      </section>

      <section className="w-full pb-12 md:pb-16">
        <div className="site-container">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {visiblePosts.map((post) => {
              const liked = likedPosts.includes(post.id);

              return (
                <article
                  key={post.id}
                  id={`article-${post.id}`}
                  className="figma-gradient-card group relative !min-h-0 flex flex-col"
                >
                  <Link
                    to={`/blog/${post.id}`}
                    aria-label={`Read ${post.title}`}
                    className="absolute inset-0 z-0 rounded-[11.2px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#0b4f4a] focus-visible:outline-offset-2"
                  />
                  <div className="relative z-10 flex flex-1 flex-col pointer-events-none">
                    <div className="w-full aspect-[1.75] rounded-[11.2px] overflow-hidden bg-slate-200">
                      <img
                        src={post.image}
                        alt={post.title}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>

                    <div className="flex items-center justify-between gap-2 mt-3 mb-2">
                      <span className="bg-[#c9e1de] text-[#0b4f4a] px-4 py-1 rounded-lg text-[12px] font-bold font-['Inter']">
                        {post.category}
                      </span>
                      <span className="flex items-center gap-1 text-sm text-[#404040]">
                        <Eye size={12} aria-hidden="true" />
                        {post.views}
                      </span>
                    </div>

                    <h2 className="font-['Manrope'] font-bold text-lg md:text-[15.2px] text-black mb-2">
                      {post.title}
                    </h2>
                    <p className="flex items-center gap-2 font-['Inter'] text-sm text-[#64748b] mb-2">
                      <CalendarDays size={12} aria-hidden="true" />
                      {post.date}
                    </p>
                    <p className="font-['Inter'] text-[12px] text-[#404040] leading-[1.6] mb-3">
                      {post.description}
                    </p>

                    <div className="pointer-events-auto flex items-center gap-2 mt-auto">
                      <Link
                        to={`/blog/${post.id}`}
                        className="flex-1 bg-[#0b4f4a] text-white rounded-[11.2px] py-3 text-center text-sm font-semibold hover:bg-[#083c38] transition-colors"
                      >
                        Read More
                      </Link>
                      <button
                        type="button"
                        onClick={() => handleLikeClick(post.id)}
                        aria-label={liked ? "Unlike article" : "Like article"}
                        aria-pressed={liked}
                        className={`w-12 h-12 flex items-center justify-center rounded-[11.2px] transition-colors ${
                          liked
                            ? "bg-[#0b4f4a] text-white"
                            : "bg-[#c9e1de] text-[#0b4f4a] hover:bg-[#b2d4cf]"
                        }`}
                      >
                        <Heart size={17.5} fill={liked ? "currentColor" : "none"} />
                      </button>
                      <Link
                        to={`/blog/${post.id}#comments`}
                        aria-label="View comments"
                        className="w-12 h-12 flex items-center justify-center rounded-[11.2px] bg-[#c9e1de] text-[#0b4f4a] hover:bg-[#b2d4cf] transition-colors"
                      >
                        <MessageCircle size={17.5} aria-hidden="true" />
                      </Link>
                      <ShareButton
                        post={post}
                        shareUrl={`${shareBasePath}#article-${post.id}`}
                        className="flex h-12 w-12 items-center justify-center rounded-[11.2px] bg-[#c9e1de] text-[#0b4f4a] transition-colors hover:bg-[#b2d4cf]"
                      />
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {visiblePosts.length === 0 && (
            <p className="py-12 text-center font-['Inter'] text-slate-500">
              No articles found in this category.
            </p>
          )}
        </div>
      </section>
      <LikeDialog
        open={pendingLikeId !== null}
        onClose={() => setPendingLikeId(null)}
        onConfirm={confirmLike}
      />
    </>
  );
}
