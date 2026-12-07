import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { APP_CONFIG } from "../../constants/appConfig";

export const baseApi = createApi({
  reducerPath: "api",
  baseQuery: fetchBaseQuery({
    baseUrl: APP_CONFIG.apiBaseUrl,
  }),
  tagTypes: [
    "Blog",
    "BlogCategory",
    "AiTech",
    "AiTechCategory",
    "TechNews",
    "TechNewsCategory",
    "RecentWork",
    "RecentWorkCategory",
    "Gallery",
    "Career",
    "CareerCategory",
  ],
  endpoints: () => ({}),
});
