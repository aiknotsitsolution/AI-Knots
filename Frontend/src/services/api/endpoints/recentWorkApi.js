import { baseApi } from "../../../store/api/baseApi";
import { API_ENDPOINTS } from "../../../constants/apiEndpoints";
import { formatDate } from "../../../utils/formatters";
import {
  resolveImageUrl,
  stripHtml,
  truncateText,
} from "../../../utils/helpers";

export const recentWorkApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getRecentWorkCategories: builder.query({
      query: () => API_ENDPOINTS.recentWork.categories,
      transformResponse: (response) => {
        const list = Array.isArray(response?.data) ? response.data : [];
        return ["All", ...new Set(list.map((c) => c?.name).filter(Boolean))];
      },
      providesTags: ["RecentWorkCategory"],
    }),

    getRecentWork: builder.query({
      query: () => API_ENDPOINTS.recentWork.list,
      transformResponse: (response) => {
        const list = Array.isArray(response?.data) ? response.data : [];
        return list.map((item) => {
          const descriptionHtml = item?.description || "";
          return {
            id: item?._id,
            title: item?.title || "Project",
            category: item?.category?.name || "General",
            descriptionHtml,
            excerpt: truncateText(stripHtml(descriptionHtml), 160),
            liveUrl: item?.link || "",
            image: resolveImageUrl(item?.images),
            images: Array.isArray(item?.images) ? item.images : [],
            date: formatDate(item?.createdAt),
          };
        });
      },
      providesTags: [{ type: "RecentWork", id: "LIST" }],
    }),
  }),
});

export const {
  useGetRecentWorkCategoriesQuery,
  useGetRecentWorkQuery,
} = recentWorkApi;
