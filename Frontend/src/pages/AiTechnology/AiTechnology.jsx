import React, { useEffect, useMemo, useRef, useState } from "react";
import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { Sparkles } from "lucide-react";
import {
  useGetAiTechArticlesQuery,
  useGetAiTechBySlugQuery,
  useGetAiTechCategoriesQuery,
  useIncrementAiTechViewMutation,
  useSendAiTechOtpMutation,
  useToggleAiTechLikeMutation,
  useVerifyAiTechOtpAndCommentMutation,
} from "../../services/api";
import { StatusBanner } from "../../components/Cards";
import ArticleDetailView from "../../components/ArticleDetailView";
import ArticleListing from "../../components/ArticleListing";
import { OtpVerificationModal } from "../../components/Modal";
import { PageMeta } from "../../components/Sections";
import { selectLikedIds, selectVerifiedReader } from "../../store/selectors";
import { setItemLiked } from "../../store/slices/preferencesSlice";
import { showToast } from "../../store/slices/uiSlice";
import {
  ArticleGridSkeleton,
  CategoryPillsSkeleton,
} from "../../components/Skeleton";

const FALLBACK_ARTICLES = [
  {
    id: 4,
    title: "How Artificial Intelligence Is Transforming Businesses",
    category: "Technology Trends",
    author: "AI Knots Editorial",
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
    author: "AI Knots Editorial",
    date: "Jun 26, 2026",
    views: "03",
    image: "/blog/02-website-development.webp",
    description:
      "Explore how smart cities leverage connected infrastructure, AI analytics, and sustainable technology to improve urban living.",
  },
  {
    id: 14,
    title: "Smart Technology and the Rise of Connected Cities",
    category: "Technology Trends",
    author: "AI Knots Editorial",
    date: "Jun 26, 2026",
    views: "03",
    image: "/blog/03-smart-city-technology.webp",
    description:
      "Discover how IoT, smart infrastructure, and connected technologies are transforming urban environments into more efficient and sustainable cities.",
  },
];

const FALLBACK_CATEGORIES = [
  "All",
  "Healthcare Technology",
  "Data Analysis",
  "Technology Trends",
];

function AiTechDetailView({ slug }) {
  const {
    data: article,
    isLoading,
    isError,
    refetch,
  } = useGetAiTechBySlugQuery(slug);

  const [incrementView] = useIncrementAiTechViewMutation();
  const [toggleLike, { isLoading: isLiking }] = useToggleAiTechLikeMutation();
  const [sendAiTechOtp, { isLoading: sendingOtp }] = useSendAiTechOtpMutation();
  const [verifyAndComment, { isLoading: commenting }] =
    useVerifyAiTechOtpAndCommentMutation();

  const viewTrackedRef = useRef("");

  useEffect(() => {
    if (slug && article && viewTrackedRef.current !== slug) {
      viewTrackedRef.current = slug;
      incrementView(slug);
    }
  }, [slug, article, incrementView]);

  const fallbackPost = FALLBACK_ARTICLES.find(
    (item) => String(item.id) === String(slug)
  );

  const fallbackArticle = fallbackPost
    ? {
        id: fallbackPost.id,
        slug: String(fallbackPost.id),
        title: fallbackPost.title,
        category: fallbackPost.category,
        author: fallbackPost.author || "AI Knots Editorial",
        views: fallbackPost.views,
        likes: 0,
        image: fallbackPost.image,
        excerpt: fallbackPost.description,
        descriptionHtml: "",
        contentHtml: "",
        date: fallbackPost.date,
        comments: [],
      }
    : null;

  return (
    <ArticleDetailView
      mode="ai-tech"
      slug={slug}
      article={article}
      fallbackArticle={fallbackArticle}
      isLiveArticle={Boolean(article)}
      isLoading={isLoading}
      isError={isError}
      onRefetch={refetch}
      backTo="/ai-technology"
      backLabel="Back to AI Technology"
      canonicalPrefix="/ai-technology"
      notFoundTitle="Article Not Found"
      notFoundMessage="Could not load this AI Technology deep dive."
      isLiking={isLiking}
      isSubmittingComment={sendingOtp || commenting}
      onToggleLike={(reader) =>
        toggleLike({
          slug,
          email: reader.email,
          userId: reader.userId,
        }).unwrap()
      }
      onSendCommentOtp={({ name, email, phone }) =>
        sendAiTechOtp({
          slug,
          name,
          email,
          phone,
        }).unwrap()
      }
      onSubmitCommentWithOtp={({ email, otp, comment }) =>
        verifyAndComment({
          slug,
          email,
          otp,
          comment,
        }).unwrap()
      }
    />
  );
}

export default function AiTechnology() {
  const { slug } = useParams();
  const dispatch = useDispatch();
  const likedIds = useSelector(selectLikedIds);
  const verifiedReader = useSelector(selectVerifiedReader);
  const [toggleAiTechLike, { isLoading: isLiking }] =
    useToggleAiTechLikeMutation();
  const [likeTarget, setLikeTarget] = useState(null);

  const {
    data: articles = [],
    isLoading,
    isFetching,
    isError,
    refetch,
  } = useGetAiTechArticlesQuery(undefined, { skip: Boolean(slug) });
  const {
    data: apiCategories = ["All"],
    isLoading: categoriesLoading,
  } = useGetAiTechCategoriesQuery(undefined, {
    skip: Boolean(slug),
  });

  const mergedCategories = useMemo(() => {
    const dynamic = [
      ...apiCategories.filter((c) => c && c !== "All"),
      ...articles.map((a) => a.category).filter(Boolean),
    ];
    if (dynamic.length > 0) {
      return ["All", ...new Set(dynamic)];
    }
    return FALLBACK_CATEGORIES;
  }, [apiCategories, articles]);

  const listingPosts = useMemo(() => {
    if (!articles.length) return FALLBACK_ARTICLES;
    return articles.map((article) => ({
      ...article,
      id: article.id || article.slug,
      slug: article.slug || article.id,
      description: article.excerpt || article.description,
      date: article.date || "",
    }));
  }, [articles]);

  const executeLike = async (post, reader) => {
    const targetSlug = post.slug || post.id;
    try {
      const res = await toggleAiTechLike({
        slug: targetSlug,
        email: reader.email,
        userId: reader.userId,
      }).unwrap();
      const liked =
        typeof res?.liked === "boolean"
          ? res.liked
          : !likedIds.includes(post.id);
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
    if (!articles.length) {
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

  if (slug) {
    return <AiTechDetailView slug={slug} />;
  }

  return (
    <section className="w-full bg-[#f6f7f9]">
      <PageMeta
        title="AI Technology"
        description="Explore the latest ideas and developments in artificial intelligence, data, and smart technology."
        canonicalPath="/ai-technology"
      />

      {/* FEATURED ARTICLE HEADER */}
      <section className="w-full pt-12 md:pt-14 pb-7">
        <div className="site-container flex flex-col items-center text-center">
          <div className="inline-flex items-center gap-2 bg-[rgba(15,118,110,0.2)] text-[#0b4f4a] px-3 py-1.5 rounded-lg mb-3 font-['Inter'] font-bold text-xs">
            <Sparkles size={12} aria-hidden="true" />
            <span>ARTIFICIAL INTELLIGENCE</span>
          </div>

          <h1 className="font-['Manrope'] font-bold text-black mb-4">
            AI Technology
          </h1>

          <p className="font-['Inter'] text-base md:text-[15px] text-[#475569] max-w-[680px] leading-relaxed">
            Explore the latest ideas and developments in artificial intelligence,
            data, and smart technology.
          </p>
        </div>
      </section>

      {isError && (
        <section className="w-full pb-4">
          <div className="site-container">
            <StatusBanner
              variant="error"
              title="Unable to Load Live AI Technology Articles"
              message="Showing featured AI Technology reads while the live catalog reconnects."
              onRetry={refetch}
            />
          </div>
        </section>
      )}

      {isLoading || (isFetching && articles.length === 0) ? (
        <>
          {categoriesLoading && (
            <section className="w-full pb-6">
              <div className="site-container">
                <CategoryPillsSkeleton count={5} />
              </div>
            </section>
          )}
          <section className="w-full pb-12 md:pb-16">
            <div className="site-container">
              <ArticleGridSkeleton count={3} variant="ai-tech" />
            </div>
          </section>
        </>
      ) : (
        <ArticleListing
          categories={mergedCategories}
          posts={listingPosts}
          shareBasePath="/ai-technology"
          basePath="/ai-technology"
          likedIds={likedIds}
          onLikeClick={handleLikeClick}
          isLiking={isLiking}
        />
      )}

      <OtpVerificationModal
        open={Boolean(likeTarget)}
        onClose={() => setLikeTarget(null)}
        mode="ai-tech"
        targetId={likeTarget?.slug || likeTarget?.id}
        requireOtpStep={false}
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
