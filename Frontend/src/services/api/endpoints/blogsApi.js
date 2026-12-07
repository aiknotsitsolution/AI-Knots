import { baseApi } from "../../../store/api/baseApi";
import { API_ENDPOINTS } from "../../../constants/apiEndpoints";
import { formatDate } from "../../../utils/formatters";
import {
  resolveImageUrl,
  stripHtml,
  truncateText,
} from "../../../utils/helpers";

function normalizeBlogPost(item) {
  const descriptionHtml = item?.description || item?.content || "";
  return {
    id: item?._id,
    slug: item?.slug || item?._id,
    title: item?.name || item?.title || "Untitled Article",
    category: item?.category?.name || "General",
    author: item?.author || "AI Knots Editorial",
    descriptionHtml,
    contentHtml: item?.content || descriptionHtml,
    excerpt: truncateText(stripHtml(descriptionHtml), 160),
    image: resolveImageUrl(item?.images),
    views: Number(item?.views ?? 0),
    likes: Number(item?.likes ?? 0),
    date: formatDate(item?.createdAt),
    createdAt: item?.createdAt || null,
    comments: Array.isArray(item?.comments)
      ? item.comments.map((c, idx) => ({
          id: c?._id || `comment-${idx}`,
          name: c?.user?.name || c?.user?.user || c?.name || "Reader",
          text: c?.comment || "",
          createdAt: formatDate(c?.createdAt),
        }))
      : [],
  };
}

export const blogsApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getBlogCategories: builder.query({
      query: () => API_ENDPOINTS.blogs.categories,
      transformResponse: (response) => {
        const list = Array.isArray(response?.data) ? response.data : [];
        return ["All", ...new Set(list.map((c) => c?.name).filter(Boolean))];
      },
      providesTags: ["BlogCategory"],
    }),

    getBlogs: builder.query({
      query: ({ page = 1, limit = 6, category = "All" } = {}) => {
        const params = new URLSearchParams({
          page: String(page),
          limit: String(limit),
        });
        if (category && category !== "All") {
          params.set("category", category);
        }
        return `${API_ENDPOINTS.blogs.list}?${params.toString()}`;
      },
      transformResponse: (response) => {
        const raw = Array.isArray(response?.data) ? response.data : [];
        return {
          items: raw.map(normalizeBlogPost),
          pagination: response?.pagination || {
            page: 1,
            limit: 6,
            total: raw.length,
            totalPages: 1,
          },
        };
      },
      providesTags: (result) =>
        result?.items
          ? [
              ...result.items.map(({ slug }) => ({ type: "Blog", id: slug })),
              { type: "Blog", id: "LIST" },
            ]
          : [{ type: "Blog", id: "LIST" }],
    }),

    getBlogBySlug: builder.query({
      query: (slug) => API_ENDPOINTS.blogs.bySlug(slug),
      transformResponse: (response) => {
        if (!response?.data) return null;
        return normalizeBlogPost(response.data);
      },
      providesTags: (result, error, slug) => [{ type: "Blog", id: slug }],
    }),

    incrementBlogView: builder.mutation({
      query: (id) => ({
        url: API_ENDPOINTS.blogs.incrementView(id),
        method: "PUT",
      }),
      invalidatesTags: [{ type: "Blog", id: "LIST" }],
    }),

    sendBlogOtp: builder.mutation({
      query: ({ postId, name, email, phone }) => ({
        url: API_ENDPOINTS.blogs.sendOtp(postId),
        method: "POST",
        body: { name, email, phone },
      }),
    }),

    verifyBlogOtp: builder.mutation({
      query: ({ postId, email, otp }) => ({
        url: API_ENDPOINTS.blogs.verifyOtp(postId),
        method: "POST",
        body: { email, otp },
      }),
    }),

    toggleBlogLike: builder.mutation({
      query: ({ postId, email, userId }) => ({
        url: API_ENDPOINTS.blogs.toggleLike(postId),
        method: "PUT",
        body: { email, userId },
      }),
      invalidatesTags: (result, error, { slug }) => [
        { type: "Blog", id: "LIST" },
        ...(slug ? [{ type: "Blog", id: slug }] : []),
      ],
    }),

    addBlogComment: builder.mutation({
      query: ({ postId, userEmail, comment, otp }) => ({
        url: API_ENDPOINTS.blogs.addComment(postId),
        method: "POST",
        body: { userEmail, comment, ...(otp ? { otp } : {}) },
      }),
      invalidatesTags: (result, error, { slug }) =>
        slug ? [{ type: "Blog", id: slug }] : [{ type: "Blog", id: "LIST" }],
    }),
  }),
});

export const {
  useGetBlogCategoriesQuery,
  useGetBlogsQuery,
  useGetBlogBySlugQuery,
  useIncrementBlogViewMutation,
  useSendBlogOtpMutation,
  useVerifyBlogOtpMutation,
  useToggleBlogLikeMutation,
  useAddBlogCommentMutation,
} = blogsApi;
