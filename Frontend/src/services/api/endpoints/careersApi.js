import { baseApi } from "../../../store/api/baseApi";
import { API_ENDPOINTS } from "../../../constants/apiEndpoints";
import { formatDate } from "../../../utils/formatters";

export const careersApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getJobCategories: builder.query({
      query: () => API_ENDPOINTS.careers.categories,
      transformResponse: (response) => {
        const list = Array.isArray(response?.data) ? response.data : [];
        return ["All", ...new Set(list.map((c) => c?.name).filter(Boolean))];
      },
      providesTags: ["CareerCategory"],
    }),

    getJobs: builder.query({
      query: () => API_ENDPOINTS.careers.jobs,
      transformResponse: (response) => {
        const list = Array.isArray(response?.data) ? response.data : [];
        return list.map((job) => ({
          id: job?._id,
          title: job?.title || "Open Position",
          category: job?.category?.name || job?.category?.title || "Full time",
          description: job?.description || "",
          endDate: formatDate(job?.endDate),
          rawEndDate: job?.endDate || null,
          createdAt: formatDate(job?.createdAt || job?.createdTime),
        }));
      },
      providesTags: [{ type: "Career", id: "LIST" }],
    }),

    applyForJob: builder.mutation({
      query: ({ jobId, formData }) => ({
        url: API_ENDPOINTS.careers.apply(jobId),
        method: "POST",
        body: formData,
      }),
    }),
  }),
});

export const {
  useGetJobCategoriesQuery,
  useGetJobsQuery,
  useApplyForJobMutation,
} = careersApi;
