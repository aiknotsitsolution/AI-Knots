import React, { useEffect, useRef } from "react";
import { useParams } from "react-router-dom";
import ArticleDetailView from "../../components/ArticleDetailView";
import {
  useAddBlogCommentMutation,
  useGetBlogBySlugQuery,
  useIncrementBlogViewMutation,
  useSendBlogOtpMutation,
  useToggleBlogLikeMutation,
  useVerifyBlogOtpMutation,
} from "../../services/api";
import { FALLBACK_POSTS } from "../../data/blogFallbackPosts";

const SMART_CITY_FALLBACK_HTML = `
  <h2>Future of Smart Cities and Technology: How Innovation Transforms Urban Living</h2>
  <p>As cities grow, thoughtful technology helps communities use resources more efficiently and makes essential services easier to access.</p>
  <p>Connected infrastructure, data-informed planning, and sustainable design are changing how people move through and experience urban spaces. The most successful projects pair innovation with reliable systems and the everyday needs of residents.</p>
  <p>Building better cities is an ongoing collaboration between communities, planners, and technology teams. By keeping people at the center of that work, new tools support safer, more accessible, and more sustainable urban living.</p>
`;

export default function BlogDetails() {
  const { slug } = useParams();
  const {
    data: apiArticle,
    isLoading,
    isError,
    refetch,
  } = useGetBlogBySlugQuery(slug);
  const [incrementView] = useIncrementBlogViewMutation();
  const [toggleLike, { isLoading: isLiking }] = useToggleBlogLikeMutation();
  const [sendBlogOtp, { isLoading: sendingOtp }] = useSendBlogOtpMutation();
  const [verifyBlogOtp, { isLoading: verifyingOtp }] = useVerifyBlogOtpMutation();
  const [addComment, { isLoading: postingComment }] = useAddBlogCommentMutation();

  const viewTrackedRef = useRef("");

  useEffect(() => {
    if (apiArticle?.id && viewTrackedRef.current !== apiArticle.id) {
      viewTrackedRef.current = apiArticle.id;
      incrementView(apiArticle.id);
    }
  }, [apiArticle?.id, incrementView]);

  const fallbackPost = FALLBACK_POSTS.find(
    (post) => String(post.id) === String(slug)
  );

  const fallbackArticle = fallbackPost
    ? {
        id: fallbackPost.id,
        slug: String(fallbackPost.id),
        title: fallbackPost.title,
        category: fallbackPost.category,
        author: fallbackPost.author,
        views: fallbackPost.views,
        likes: 0,
        image:
          fallbackPost.id === 1
            ? "/blog/02-website-development.webp"
            : fallbackPost.image || "/blog/02-website-development.webp",
        excerpt: fallbackPost.description,
        descriptionHtml: fallbackPost.id === 1 ? SMART_CITY_FALLBACK_HTML : "",
        contentHtml: "",
        date: fallbackPost.id === 1 ? "November 4, 2026" : "June 26, 2026",
        comments: [],
      }
    : null;

  const normalizedApiArticle = apiArticle
    ? {
        ...apiArticle,
        image:
          apiArticle.id === 1
            ? "/blog/02-website-development.webp"
            : apiArticle.image || "/blog/02-website-development.webp",
      }
    : null;

  return (
    <ArticleDetailView
      mode="blog"
      slug={slug}
      article={normalizedApiArticle}
      fallbackArticle={fallbackArticle}
      isLiveArticle={Boolean(apiArticle?.id)}
      isLoading={isLoading}
      isError={isError}
      onRefetch={refetch}
      backTo="/blog"
      backLabel="Back to articles"
      canonicalPrefix="/blog"
      notFoundTitle="Article Not Found"
      notFoundMessage="We could not load this article."
      isLiking={isLiking}
      isSubmittingComment={sendingOtp || verifyingOtp || postingComment}
      onToggleLike={(reader) =>
        toggleLike({
          postId: apiArticle.id,
          email: reader.email,
          userId: reader.userId,
          slug,
        }).unwrap()
      }
      onSendCommentOtp={({ name, email, phone }) =>
        sendBlogOtp({
          postId: apiArticle.id,
          name,
          email,
          phone,
        }).unwrap()
      }
      onSubmitCommentWithOtp={async ({ email, otp, comment, skipVerify }) => {
        let verifiedUserId = "";
        if (!skipVerify) {
          const verifyRes = await verifyBlogOtp({
            postId: apiArticle.id,
            email,
            otp,
          }).unwrap();
          verifiedUserId = verifyRes?.userId || "";
        }
        const commentRes = await addComment({
          postId: apiArticle.id,
          userEmail: email,
          comment,
          slug,
        }).unwrap();
        return {
          ...commentRes,
          userId: verifiedUserId || commentRes?.userId,
        };
      }}
    />
  );
}
