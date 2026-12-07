import { baseApi } from "../../../store/api/baseApi";
import { API_ENDPOINTS } from "../../../constants/apiEndpoints";
import { formatDate } from "../../../utils/formatters";
import {
  getSafeExternalUrl,
  resolveImageUrl,
  stripHtml,
  truncateText,
} from "../../../utils/helpers";

function normalizeTechNewsItem(item) {
  const descriptionHtml = item?.description || "";
  return {
    id: item?._id,
    title: item?.title || "Tech Update",
    category: item?.category?.name || "Technology",
    descriptionHtml,
    excerpt: truncateText(stripHtml(descriptionHtml), 170),
    link: getSafeExternalUrl(item?.link),
    image: resolveImageUrl(item?.images),
    date: formatDate(item?.createdAt),
    createdAt: item?.createdAt || null,
  };
}

export const techNewsApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getTechNewsCategories: builder.query({
      query: () => API_ENDPOINTS.techNews.categories,
      transformResponse: (response) => {
        const list = Array.isArray(response?.data) ? response.data : [];
        return ["All", ...new Set(list.map((c) => c?.name).filter(Boolean))];
      },
      providesTags: ["TechNewsCategory"],
    }),

    getTechNews: builder.query({
      query: ({ page = 1, limit = 6, category = "All" } = {}) => {
        const params = new URLSearchParams({
          page: String(page),
          limit: String(limit),
        });
        if (category && category !== "All") {
          params.set("category", category);
        }
        return `${API_ENDPOINTS.techNews.list}?${params.toString()}`;
      },
      transformResponse: (response) => {
        const raw = Array.isArray(response?.data) ? response.data : [];
        const categories = Array.isArray(response?.categories)
          ? ["All", ...new Set(response.categories.filter(Boolean))]
          : null;
        return {
          items: raw.map(normalizeTechNewsItem),
          categories,
          pagination: response?.pagination || {
            page: 1,
            limit: 6,
            total: raw.length,
            totalPages: 1,
          },
        };
      },
      providesTags: [{ type: "TechNews", id: "LIST" }],
    }),
  }),
});

export const { useGetTechNewsCategoriesQuery, useGetTechNewsQuery } =
  techNewsApi;
