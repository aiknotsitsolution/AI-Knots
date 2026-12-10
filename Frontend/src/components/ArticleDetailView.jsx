import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import {
  ArrowLeft,
  CalendarDays,
  Eye,
  Heart,
  Loader2,
  MessageCircle,
  X,
} from "lucide-react";
import { StatusBanner } from "./Cards";
import { OtpVerificationModal } from "./Modal";
import { PageMeta, ShareButton } from "./Sections";
import { ArticleDetailSkeleton } from "./Skeleton";
import { useModalAccessibility } from "../hooks";
import { selectLikedIds, selectVerifiedReader } from "../store/selectors";
import { setItemLiked, setVerifiedReader } from "../store/slices/preferencesSlice";
import { showToast } from "../store/slices/uiSlice";
import { formatCount } from "../utils/formatters";
import { sanitizeHtml } from "../utils/helpers";
import { isValidEmail, isValidPhone } from "../utils/validators";

const DEFAULT_HERO_IMAGE = "/blog/02-website-development.webp";

function getCommentInitials(name = "") {
  return (
    name
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part.charAt(0))
      .join("")
      .toUpperCase() || "R"
  );
}

/**
 * Shared editorial article detail layout (hero banner, metadata + Views/Like/Share,
 * rich HTML body, comment carousel, and OTP-verified comment/like workflow) used by
 * both Blog Detail and AI Technology Detail pages.
 */
export default function ArticleDetailView({
  mode = "blog",
  slug,
  article,
  fallbackArticle = null,
  isLiveArticle = false,
  isLoading = false,
  isError = false,
  onRefetch,
  backTo = "/blog",
  backLabel = "Back to articles",
  canonicalPrefix = "/blog",
  notFoundTitle = "Article Not Found",
  notFoundMessage = "We could not load this article.",
  onToggleLike,
  isLiking = false,
  onSendCommentOtp,
  onSubmitCommentWithOtp,
  isSubmittingComment = false,
}) {
  const dispatch = useDispatch();
  const verifiedReader = useSelector(selectVerifiedReader);
  const likedIds = useSelector(selectLikedIds);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const readingProgress = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 32,
    restDelta: 0.001,
  });

  const resolvedArticle = article || (!isLoading ? fallbackArticle : null);
  const otpTargetId = mode === "ai-tech" ? slug : resolvedArticle?.id;

  const [reviewsPerView, setReviewsPerView] = useState(1);
  const [activeReviewIndex, setActiveReviewIndex] = useState(0);
  const [commentDialogOpen, setCommentDialogOpen] = useState(false);
  const [commentStep, setCommentStep] = useState("details");
  const [commentName, setCommentName] = useState("");
  const [commentEmail, setCommentEmail] = useState("");
  const [commentPhone, setCommentPhone] = useState("");
  const [commentDraft, setCommentDraft] = useState("");
  const [commentOtp, setCommentOtp] = useState("");
  const [commentUserId, setCommentUserId] = useState("");
  const [commentInputFocused, setCommentInputFocused] = useState(false);
  const [commentError, setCommentError] = useState("");
  const [likeModalOpen, setLikeModalOpen] = useState(false);

  const reviewTrackRef = useRef(null);
  const commentDialogRef = useRef(null);
  const commentInputActive = commentInputFocused || commentDraft.length > 0;

  const reviewCards = (resolvedArticle?.comments || []).map((comment, idx) => ({
    id: comment.id || `comment-${idx}`,
    name: comment.name || "Reader",
    text: comment.text || "",
    createdAt: comment.createdAt || "",
  }));

  const maxReviewIndex = Math.max(0, reviewCards.length - reviewsPerView);
  const likeKey = resolvedArticle?.id || resolvedArticle?.slug || slug;
  const isLiked = likeKey ? likedIds.includes(likeKey) : false;

  useEffect(() => {
    if (slug && window.location.hash === "#comments") {
      document.getElementById("comments")?.scrollIntoView({ block: "start" });
    }
  }, [slug]);

  useEffect(() => {
    const updateReviewsPerView = () => {
      setReviewsPerView(
        window.innerWidth >= 1024 ? 3 : window.innerWidth >= 768 ? 2 : 1
      );
    };

    updateReviewsPerView();
    window.addEventListener("resize", updateReviewsPerView);
    return () => window.removeEventListener("resize", updateReviewsPerView);
  }, []);

  useEffect(() => {
    setActiveReviewIndex((currentIndex) =>
      Math.min(currentIndex, maxReviewIndex)
    );
  }, [maxReviewIndex]);

  useEffect(() => {
    if (reviewCards.length <= reviewsPerView || maxReviewIndex === 0) {
      return undefined;
    }

    const intervalId = window.setInterval(() => {
      const track = reviewTrackRef.current;
      const firstCard = track?.firstElementChild;
      if (!track || !firstCard) return;

      const gap = Number.parseFloat(window.getComputedStyle(track).columnGap) || 0;
      const cardWidth = firstCard.getBoundingClientRect().width;

      setActiveReviewIndex((currentIndex) => {
        const nextIndex = currentIndex >= maxReviewIndex ? 0 : currentIndex + 1;
        track.scrollTo({
          left: nextIndex * (cardWidth + gap),
          behavior: "smooth",
        });
        return nextIndex;
      });
    }, 5000);

    return () => window.clearInterval(intervalId);
  }, [maxReviewIndex, reviewCards.length, reviewsPerView]);

  const scrollToReview = (index) => {
    const track = reviewTrackRef.current;
    const firstCard = track?.firstElementChild;
    if (!track || !firstCard) return;

    const gap = Number.parseFloat(window.getComputedStyle(track).columnGap) || 0;
    const cardWidth = firstCard.getBoundingClientRect().width;
    track.scrollTo({
      left: index * (cardWidth + gap),
      behavior: "smooth",
    });
    setActiveReviewIndex(index);
  };

  const handleReviewScroll = () => {
    const track = reviewTrackRef.current;
    const firstCard = track?.firstElementChild;
    if (!track || !firstCard) return;

    const gap = Number.parseFloat(window.getComputedStyle(track).columnGap) || 0;
    const cardWidth = firstCard.getBoundingClientRect().width;
    const index = Math.round(track.scrollLeft / (cardWidth + gap));
    setActiveReviewIndex(Math.min(index, maxReviewIndex));
  };

  const executeLike = async (reader) => {
    if (!isLiveArticle) {
      dispatch(
        showToast({
          type: "info",
          message: "Likes are available on live published articles.",
        })
      );
      return;
    }

    try {
      const res = await onToggleLike?.(reader);
      const liked = typeof res?.liked === "boolean" ? res.liked : !isLiked;
      if (likeKey) {
        dispatch(setItemLiked({ id: likeKey, liked }));
      }
      await onRefetch?.();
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
            "Please verify your reader details to like this article.",
        })
      );
    }
  };

  const handleLikeClick = () => {
    if (!isLiveArticle) {
      dispatch(
        showToast({
          type: "info",
          message: "Likes are available on live published articles.",
        })
      );
      return;
    }

    if (!verifiedReader?.email) {
      setLikeModalOpen(true);
      return;
    }

    executeLike(verifiedReader);
  };

  const openCommentDialog = () => {
    setCommentStep("details");
    setCommentError("");
    if (verifiedReader) {
      if (!commentName && verifiedReader.name) setCommentName(verifiedReader.name);
      if (!commentEmail && verifiedReader.email) setCommentEmail(verifiedReader.email);
      if (!commentPhone && verifiedReader.phone) setCommentPhone(verifiedReader.phone);
      if (verifiedReader.userId) setCommentUserId(verifiedReader.userId);
    }
    setCommentDialogOpen(true);
  };

  const closeCommentDialog = () => {
    if (isSubmittingComment) return;
    setCommentDialogOpen(false);
    setCommentError("");
  };

  useModalAccessibility({
    open: commentDialogOpen,
    onClose: closeCommentDialog,
    initialFocusRef: commentDialogRef,
    containerRef: commentDialogRef,
  });

  const submitComment = async (event) => {
    event.preventDefault();
    setCommentError("");

    const name = commentName.trim();
    const email = commentEmail.trim().toLowerCase();
    const phone = commentPhone.trim();
    const text = commentDraft.trim();

    if (!name || !text) {
      setCommentError("Please enter your name, email, phone number, and comment.");
      return;
    }
    if (!isValidEmail(email)) {
      setCommentError("Please enter a valid email address.");
      return;
    }
    if (!isValidPhone(phone)) {
      setCommentError("Please enter a valid phone number.");
      return;
    }
    if (!isLiveArticle) {
      setCommentError(
        "Comments can only be submitted on live published articles. Please try again later."
      );
      return;
    }

    const finishCommentSuccess = async (result) => {
      const resolvedUserId =
        result?.userId || result?.data?.userId || commentUserId || "";
      dispatch(
        setVerifiedReader({
          name,
          email,
          phone,
          userId: resolvedUserId,
        })
      );

      await onRefetch?.();
      setCommentName("");
      setCommentEmail("");
      setCommentPhone("");
      setCommentDraft("");
      setCommentOtp("");
      setCommentStep("details");
      setCommentInputFocused(false);
      setCommentError("");
      setCommentDialogOpen(false);
      dispatch(
        showToast({ type: "success", message: "Comment posted successfully." })
      );
    };

    if (commentStep === "details") {
      const isAlreadyVerified =
        Boolean(verifiedReader?.email) &&
        verifiedReader.email.toLowerCase() === email;

      if (isAlreadyVerified) {
        try {
          const result = await onSubmitCommentWithOtp?.({
            name,
            email,
            phone,
            comment: text,
            skipVerify: true,
          });
          await finishCommentSuccess(result);
          return;
        } catch (err) {
          const needsOtp =
            err?.status === 400 ||
            err?.status === 401 ||
            err?.status === 403 ||
            /verif|otp/i.test(err?.data?.message || err?.data?.error || "");
          if (!needsOtp) {
            const msg =
              err?.data?.message ||
              err?.data?.error ||
              "Unable to post your comment right now. Please try again.";
            setCommentError(msg);
            dispatch(showToast({ type: "error", message: msg }));
            return;
          }
        }
      }

      try {
        const res = await onSendCommentOtp?.({ name, email, phone });
        const resolvedUserId = res?.userId || res?.data?.userId || commentUserId;
        if (resolvedUserId) setCommentUserId(resolvedUserId);
        setCommentStep("otp");
        dispatch(
          showToast({
            type: "info",
            message:
              res?.message ||
              "Verification code sent to your email. Please enter the OTP below.",
          })
        );
      } catch (err) {
        const msg =
          err?.data?.message ||
          err?.data?.error ||
          "Could not send verification code. Please check your details and try again.";
        setCommentError(msg);
        dispatch(showToast({ type: "error", message: msg }));
      }
      return;
    }

    const otp = commentOtp.trim();
    if (!otp || otp.length < 4) {
      setCommentError("Please enter the verification code sent to your email.");
      return;
    }

    try {
      const result = await onSubmitCommentWithOtp?.({
        name,
        email,
        phone,
        otp,
        comment: text,
        skipVerify: false,
      });

      await finishCommentSuccess(result);
    } catch (err) {
      const msg =
        err?.data?.message ||
        err?.data?.error ||
        "Unable to post your comment. Please check your verification code and try again.";
      setCommentError(msg);
      dispatch(showToast({ type: "error", message: msg }));
    }
  };

  if (isLoading) {
    return <ArticleDetailSkeleton />;
  }

  if (isError && !resolvedArticle) {
    return (
      <section className="site-container py-20">
        <PageMeta
          title={notFoundTitle}
          canonicalPath={`${canonicalPrefix}/${slug}`}
        />
        <StatusBanner
          variant="error"
          title={notFoundTitle}
          message={notFoundMessage}
          onRetry={onRefetch}
          action={
            <Link
              to={backTo}
              className="mt-3 inline-flex items-center gap-2 font-['Poppins'] text-sm font-semibold text-[#0b4f4a] underline"
            >
              {backLabel}
            </Link>
          }
        />
      </section>
    );
  }

  if (!resolvedArticle) {
    return (
      <section className="site-container py-20">
        <PageMeta
          title={notFoundTitle}
          canonicalPath={`${canonicalPrefix}/${slug}`}
        />
        <StatusBanner
          variant="error"
          title={notFoundTitle}
          message={notFoundMessage}
          onRetry={onRefetch}
          action={
            <Link
              to={backTo}
              className="mt-3 inline-flex items-center gap-2 font-['Poppins'] text-sm font-semibold text-[#0b4f4a] underline"
            >
              {backLabel}
            </Link>
          }
        />
      </section>
    );
  }

  const heroImage = resolvedArticle.image || DEFAULT_HERO_IMAGE;
  const bodyHtml =
    resolvedArticle.contentHtml || resolvedArticle.descriptionHtml || "";
  const canonicalUrl = `${canonicalPrefix}/${resolvedArticle.slug || resolvedArticle.id || slug}`;
  const sharePost = {
    id: resolvedArticle.slug || resolvedArticle.id || slug,
    title: resolvedArticle.title,
    description: resolvedArticle.excerpt,
  };

  return (
    <section className="w-full bg-white">
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[3px] origin-left bg-gradient-to-r from-[#0b4f4a] via-[#14b8a6] to-[#5eead4]"
        style={{ scaleX: reduceMotion ? scrollYProgress : readingProgress }}
      />
      <PageMeta
        title={resolvedArticle.title}
        description={resolvedArticle.excerpt}
        canonicalPath={canonicalUrl}
        ogType="article"
        ogImage={heroImage}
      />

      <div className="h-[clamp(180px,35vw,480px)] w-full overflow-hidden bg-slate-200">
        <img
          src={heroImage}
          alt={resolvedArticle.title}
          className="h-full w-full object-cover"
        />
      </div>

      <article className="site-container py-6 md:py-10">
        <span className="mb-3 block w-fit rounded-lg bg-[#c9e1de] px-4 py-1.5 font-['Inter'] text-xs font-bold text-[#0b4f4a]">
          {resolvedArticle.category}
        </span>

        <h1 className="mb-4 font-['Manrope'] font-bold text-black">
          {resolvedArticle.title}
        </h1>

        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-y border-black/8 py-3.5 font-['Inter'] text-sm text-slate-600">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <span>By {resolvedArticle.author || "AI Knots Editorial"}</span>
            {resolvedArticle.date && (
              <span className="inline-flex items-center gap-2">
                <CalendarDays size={14} aria-hidden="true" />
                {resolvedArticle.date}
              </span>
            )}
            <span className="inline-flex items-center gap-1.5">
              <Eye size={15} aria-hidden="true" />
              {formatCount(resolvedArticle.views)} views
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={handleLikeClick}
              disabled={isLiking}
              aria-pressed={isLiked}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors disabled:opacity-60 ${
                isLiked
                  ? "bg-[#0b4f4a] text-white hover:bg-[#083c38]"
                  : "bg-[#c9e1de] text-[#0b4f4a] hover:bg-[#b2d4cf]"
              }`}
            >
              <Heart
                size={15}
                fill={isLiked ? "currentColor" : "none"}
                aria-hidden="true"
              />
              <span>
                {formatCount(resolvedArticle.likes)}{" "}
                {Number(resolvedArticle.likes) === 1 ? "Like" : "Likes"}
              </span>
            </button>

            <ShareButton
              post={sharePost}
              shareUrl={canonicalUrl}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#c9e1de] text-[#0b4f4a] transition-colors hover:bg-[#b2d4cf]"
            />
          </div>
        </div>

        {bodyHtml ? (
          <div
            className="rich-html-content w-full space-y-5 font-['Inter'] text-base leading-relaxed text-slate-700 md:text-lg"
            dangerouslySetInnerHTML={{ __html: sanitizeHtml(bodyHtml) }}
          />
        ) : (
          <div className="w-full space-y-5 font-['Inter'] text-base leading-relaxed text-slate-700 md:text-lg">
            <p>{resolvedArticle.excerpt}</p>
          </div>
        )}

        <Link
          to={backTo}
          className="mt-8 inline-flex items-center gap-2 font-semibold text-[#0b4f4a] hover:underline"
        >
          <ArrowLeft size={14} aria-hidden="true" />
          {backLabel}
        </Link>
      </article>

      <section
        id="comments"
        className="w-full scroll-mt-24 bg-[#f6f7f9] py-12 md:py-16"
      >
        <div className="site-container">
          <h2 className="type-section-title mb-5 font-['Manrope'] font-bold text-black">
            Comments ({reviewCards.length})
          </h2>

          {reviewCards.length > 0 && (
            <div className="mb-5">
              <div
                ref={reviewTrackRef}
                onScroll={handleReviewScroll}
                tabIndex={0}
                role="region"
                aria-label="Reader comments"
                className="flex snap-x snap-mandatory gap-5 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
              >
                {reviewCards.map((comment) => (
                  <article
                    key={comment.id}
                    className="flex min-h-[150px] w-full shrink-0 snap-start flex-col items-center justify-center rounded-2xl border border-slate-200 bg-white p-5 text-center shadow-sm md:w-[calc(50%-0.625rem)] lg:w-[calc(33.333%-0.833rem)]"
                  >
                    <div
                      aria-hidden="true"
                      className="mb-3 flex size-16 items-center justify-center rounded-full bg-[#e2eee8] font-['Manrope'] text-lg font-bold text-[#0b4f4a]"
                    >
                      {getCommentInitials(comment.name)}
                    </div>
                    <h3 className="mb-1 font-['Poppins'] text-base font-semibold leading-tight text-black">
                      {comment.name}
                    </h3>
                    {comment.createdAt && (
                      <p className="mb-2 font-['Inter'] text-xs text-slate-400">
                        {comment.createdAt}
                      </p>
                    )}
                    <p className="line-clamp-3 font-['Inter'] text-sm leading-relaxed text-slate-600">
                      {comment.text}
                    </p>
                  </article>
                ))}
              </div>

              {maxReviewIndex > 0 && (
                <div
                  role="group"
                  className="mt-4 flex items-center justify-center gap-2"
                  aria-label="Comment cards pagination"
                >
                  {Array.from({ length: maxReviewIndex + 1 }, (_, index) => (
                    <button
                      key={index}
                      type="button"
                      onClick={() => scrollToReview(index)}
                      aria-label={`Show comment cards starting at ${index + 1}`}
                      aria-current={activeReviewIndex === index ? "true" : undefined}
                      className={`h-2.5 rounded-full transition-all ${
                        activeReviewIndex === index
                          ? "w-6 bg-[#0b4f4a]"
                          : "w-2.5 bg-[#0b4f4a]/30 hover:bg-[#0b4f4a]/60"
                      }`}
                    />
                  ))}
                </div>
              )}
            </div>
          )}

          <div className="flex flex-col items-center rounded-2xl border-[1.6px] border-dashed border-[#0b4f4a] bg-[#c9e1de] px-4 py-8 text-center md:py-9">
            <MessageCircle
              size={44}
              strokeWidth={2.5}
              className="mb-5 text-[#0b4f4a]"
              aria-hidden="true"
            />
            <p className="mb-5 font-['Inter'] text-sm text-black">
              {reviewCards.length === 0
                ? "No comments yet. Be the first!"
                : "Join the conversation."}
            </p>
            <button
              type="button"
              onClick={openCommentDialog}
              className="w-full max-w-[270px] rounded-xl bg-[#0b4f4a] px-5 py-3.5 font-['Inter'] text-sm font-semibold text-white transition-colors hover:bg-[#083c38]"
            >
              Draft a comment
            </button>
          </div>
        </div>
      </section>

      {commentDialogOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-4"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              closeCommentDialog();
            }
          }}
        >
          <div
            ref={commentDialogRef}
            tabIndex={-1}
            role="dialog"
            aria-modal="true"
            aria-labelledby="comment-dialog-title"
            className="relative max-h-[calc(100vh-2rem)] w-full max-w-[480px] overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl sm:p-7"
          >
            <button
              type="button"
              onClick={closeCommentDialog}
              aria-label="Close comment form"
              className="absolute right-3 top-3 rounded-full p-1 text-slate-500 transition-colors hover:bg-slate-100 hover:text-black"
            >
              <X size={20} />
            </button>
            <h2
              id="comment-dialog-title"
              className="mb-1 text-center font-['Manrope'] text-lg font-bold text-black"
            >
              {commentStep === "otp" ? "Verify Your Email" : "Leave a Comment"}
            </h2>
            <p className="mb-3 text-center font-['Inter'] text-sm text-black">
              {commentStep === "otp"
                ? `Enter the verification code sent to ${commentEmail.trim()}.`
                : "Share your thoughts, feedback, or questions with us."}
            </p>
            <form onSubmit={submitComment} noValidate className="space-y-2.5">
              {commentStep === "details" ? (
                <>
                  <label className="sr-only" htmlFor="article-comment-name">
                    Your full name
                  </label>
                  <input
                    id="article-comment-name"
                    type="text"
                    value={commentName}
                    onChange={(event) => {
                      setCommentName(event.target.value);
                      if (commentError) setCommentError("");
                    }}
                    placeholder="Enter your full name"
                    autoComplete="name"
                    required
                    className="h-[52px] w-full rounded-lg border border-slate-300 px-3 font-['Inter'] text-sm text-slate-700 placeholder:text-slate-400 focus:border-[#0b4f4a] focus:outline-none focus:ring-2 focus:ring-[#0b4f4a]/20"
                  />
                  <label className="sr-only" htmlFor="article-comment-email">
                    Your email address
                  </label>
                  <input
                    id="article-comment-email"
                    type="email"
                    value={commentEmail}
                    onChange={(event) => {
                      setCommentEmail(event.target.value);
                      if (commentError) setCommentError("");
                    }}
                    placeholder="Enter your email address"
                    autoComplete="email"
                    required
                    className="h-[52px] w-full rounded-lg border border-slate-300 px-3 font-['Inter'] text-sm text-slate-700 placeholder:text-slate-400 focus:border-[#0b4f4a] focus:outline-none focus:ring-2 focus:ring-[#0b4f4a]/20"
                  />
                  <label className="sr-only" htmlFor="article-comment-phone">
                    Your phone number
                  </label>
                  <input
                    id="article-comment-phone"
                    type="tel"
                    value={commentPhone}
                    onChange={(event) => {
                      setCommentPhone(event.target.value);
                      if (commentError) setCommentError("");
                    }}
                    placeholder="Enter your phone number"
                    autoComplete="tel"
                    required
                    className="h-[52px] w-full rounded-lg border border-slate-300 px-3 font-['Inter'] text-sm text-slate-700 placeholder:text-slate-400 focus:border-[#0b4f4a] focus:outline-none focus:ring-2 focus:ring-[#0b4f4a]/20"
                  />
                  <div
                    className={`rounded-xl text-center transition-colors ${
                      commentInputActive
                        ? "bg-transparent"
                        : "border-[1.6px] border-dashed border-[#0b4f4a] bg-[#c9e1de] px-3 py-4"
                    }`}
                  >
                    {!commentInputActive && (
                      <MessageCircle
                        size={40}
                        strokeWidth={2.5}
                        className="mx-auto mb-2 text-[#0b4f4a]"
                        aria-hidden="true"
                      />
                    )}
                    <label htmlFor="article-comment-text" className="sr-only">
                      Write your comment
                    </label>
                    <textarea
                      id="article-comment-text"
                      value={commentDraft}
                      onChange={(event) => {
                        setCommentDraft(event.target.value);
                        setCommentError("");
                      }}
                      onFocus={() => setCommentInputFocused(true)}
                      onBlur={() => setCommentInputFocused(false)}
                      placeholder="Write your comment here..."
                      maxLength={1000}
                      required
                      className={`w-full bg-transparent font-['Inter'] text-sm text-slate-700 placeholder:text-slate-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0b4f4a]/30 focus-visible:ring-offset-1 ${
                        commentInputActive
                          ? "min-h-28 resize-y rounded-lg border border-slate-300 bg-white p-3 text-left transition-colors focus:border-[#0b4f4a] focus:ring-2 focus:ring-[#0b4f4a]/20"
                          : "h-12 resize-none text-center placeholder:text-black dark:!bg-transparent dark:placeholder:text-slate-200"
                      }`}
                    />
                  </div>
                </>
              ) : (
                <>
                  <label className="sr-only" htmlFor="article-comment-otp">
                    Verification code (OTP)
                  </label>
                  <input
                    id="article-comment-otp"
                    type="text"
                    inputMode="text"
                    autoComplete="one-time-code"
                    autoCapitalize="none"
                    spellCheck={false}
                    value={commentOtp}
                    onChange={(event) => {
                      setCommentOtp(event.target.value);
                      if (commentError) setCommentError("");
                    }}
                    placeholder="Enter verification code"
                    required
                    className="h-[52px] w-full rounded-lg border border-slate-300 px-3 font-['Inter'] text-sm text-slate-700 placeholder:text-slate-400 focus:border-[#0b4f4a] focus:outline-none focus:ring-2 focus:ring-[#0b4f4a]/20"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      setCommentStep("details");
                      setCommentError("");
                    }}
                    disabled={isSubmittingComment}
                    className="font-['Inter'] text-xs font-semibold text-[#0b4f4a] hover:underline"
                  >
                    Edit details or resend code
                  </button>
                </>
              )}
              {commentError && (
                <p className="font-['Inter'] text-xs text-red-600" role="alert">
                  {commentError}
                </p>
              )}
              <button
                type="submit"
                disabled={isSubmittingComment}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0b4f4a] py-4 font-['Inter'] text-sm font-semibold text-white transition-colors hover:bg-[#083c38] disabled:opacity-60"
              >
                {isSubmittingComment ? (
                  <>
                    <Loader2 size={16} className="animate-spin" aria-hidden="true" />
                    <span>
                      {commentStep === "otp" ? "Posting Comment..." : "Sending Code..."}
                    </span>
                  </>
                ) : commentStep === "otp" ? (
                  "Verify & Post Comment"
                ) : (
                  "Post Comment"
                )}
              </button>
            </form>
          </div>
        </div>
      )}

      <OtpVerificationModal
        open={likeModalOpen}
        onClose={() => setLikeModalOpen(false)}
        mode={mode}
        targetId={otpTargetId}
        title="Verify Your Details"
        subtitle="Verify once to like this article."
        onVerified={(reader) => executeLike(reader)}
      />
    </section>
  );
}
