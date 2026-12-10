import { baseApi } from "../../../store/api/baseApi";
import { API_ENDPOINTS } from "../../../constants/apiEndpoints";
import { formatDate } from "../../../utils/formatters";
import {
  resolveImageUrl,
  stripHtml,
  truncateText,
} from "../../../utils/helpers";

function normalizeAiTechItem(item) {
  const descriptionHtml = item?.description || "";
  return {
    id: item?._id,
    slug: item?.slug || item?._id,
    title: item?.title || "Untitled Article",
    category: item?.category?.name || "Technology",
    descriptionHtml,
    excerpt: truncateText(stripHtml(descriptionHtml), 160),
    image: resolveImageUrl(item?.images),
    views: Number(item?.views ?? 0),
    likes: Number(item?.likes ?? 0),
    date: formatDate(item?.createdAt),
    createdAt: item?.createdAt || null,
    comments: Array.isArray(item?.comments)
      ? item.comments.map((c, idx) => ({
          id: c?._id || `tech-comment-${idx}`,
          name: c?.user?.name || c?.user?.user || c?.name || "Reader",
          text: c?.comment || "",
          createdAt: formatDate(c?.createdAt),
        }))
      : [],
  };
}

export const aiTechApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getAiTechCategories: builder.query({
      query: () => API_ENDPOINTS.aiTechnology.categories,
      transformResponse: (response) => {
        const list = Array.isArray(response?.data) ? response.data : [];
        return ["All", ...new Set(list.map((c) => c?.name).filter(Boolean))];
      },
      providesTags: ["AiTechCategory"],
    }),

    getAiTechArticles: builder.query({
      query: () => API_ENDPOINTS.aiTechnology.list,
      transformResponse: (response) => {
        const list = Array.isArray(response?.data) ? response.data : [];
        return list.map(normalizeAiTechItem);
      },
      providesTags: (result) =>
        result
          ? [
              ...result.map(({ slug }) => ({ type: "AiTech", id: slug })),
              { type: "AiTech", id: "LIST" },
            ]
          : [{ type: "AiTech", id: "LIST" }],
    }),

    getAiTechBySlug: builder.query({
      query: (slug) => API_ENDPOINTS.aiTechnology.bySlug(slug),
      transformResponse: (response) =>
        response?.data ? normalizeAiTechItem(response.data) : null,
      providesTags: (result, error, slug) => [{ type: "AiTech", id: slug }],
    }),

    incrementAiTechView: builder.mutation({
      query: (slug) => ({
        url: API_ENDPOINTS.aiTechnology.incrementView(slug),
        method: "PUT",
      }),
      invalidatesTags: [{ type: "AiTech", id: "LIST" }],
    }),

    sendAiTechOtp: builder.mutation({
      query: ({ slug, name, email, phone }) => ({
        url: API_ENDPOINTS.aiTechnology.sendOtp(slug),
        method: "POST",
        body: { name, email, phone },
      }),
    }),

    verifyAiTechOtp: builder.mutation({
      query: ({ slug, email, otp }) => ({
        url: API_ENDPOINTS.aiTechnology.verifyOtp(slug),
        method: "POST",
        body: { email, otp },
      }),
    }),

    toggleAiTechLike: builder.mutation({
      query: ({ slug, email, userId }) => ({
        url: API_ENDPOINTS.aiTechnology.toggleLike(slug),
        method: "PUT",
        body: { email, ...(userId ? { userId } : {}) },
      }),
      invalidatesTags: (result, error, { slug }) => [
        { type: "AiTech", id: "LIST" },
        { type: "AiTech", id: slug },
      ],
    }),

    addAiTechComment: builder.mutation({
      query: ({ slug, userEmail, comment }) => ({
        url: API_ENDPOINTS.aiTechnology.addComment(slug),
        method: "POST",
        body: { userEmail, comment },
      }),
      invalidatesTags: (result, error, { slug }) => [
        { type: "AiTech", id: slug },
      ],
    }),
  }),
});

export const {
  useGetAiTechCategoriesQuery,
  useGetAiTechArticlesQuery,
  useGetAiTechBySlugQuery,
  useIncrementAiTechViewMutation,
  useSendAiTechOtpMutation,
  useVerifyAiTechOtpMutation,
  useToggleAiTechLikeMutation,
  useAddAiTechCommentMutation,
} = aiTechApi;
