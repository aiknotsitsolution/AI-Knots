/**
 * Verified endpoints from E:\AIknotsit-Office-Work\aiknotsit\AI-KNOTS-IT-Solution-website\Server\server.js.
 * Note: The backend mounts some routers under /api and others at the root (/tech, /recentwork, /jobapply, etc.),
 * so VITE_API_BASE_URL must be the server origin (https://api.aiknotsit.com) without a trailing /api.
 */
export const API_ENDPOINTS = {
  blogs: {
    list: "/api/product",
    categories: "/api/blogcategory",
    bySlug: (slug) => `/api/product/${encodeURIComponent(slug)}`,
    incrementView: (id) => `/api/product/${encodeURIComponent(id)}/view`,
    toggleLike: (id) => `/api/product/${encodeURIComponent(id)}/like`,
    sendOtp: (id) => `/api/product/${encodeURIComponent(id)}/send-otp`,
    verifyOtp: (id) => `/api/product/${encodeURIComponent(id)}/verify-otp`,
    addComment: (id) => `/api/product/${encodeURIComponent(id)}/comment`,
  },
  aiTechnology: {
    list: "/api/technology/product",
    categories: "/api/technology/category",
    bySlug: (slug) =>
      `/api/technology/product/technology/${encodeURIComponent(slug)}`,
    incrementView: (slug) =>
      `/api/technology/product/technology/${encodeURIComponent(slug)}/view`,
    toggleLike: (slug) =>
      `/api/technology/product/technology/${encodeURIComponent(slug)}/like`,
    sendOtp: (slug) =>
      `/api/technology/product/technology/${encodeURIComponent(slug)}/send-otp`,
    verifyOtp: (slug) =>
      `/api/technology/product/technology/${encodeURIComponent(slug)}/verify-otp`,
    verifyOtpAndComment: (slug) =>
      `/api/technology/product/technology/${encodeURIComponent(slug)}/comment`,
    addComment: (slug) =>
      `/api/technology/product/technology/${encodeURIComponent(slug)}/add-comment`,
  },
  techNews: {
    list: "/tech",
    categories: "/api/category",
  },
  recentWork: {
    list: "/recentwork",
    categories: "/recentworkcategory",
  },
  portfolio: {
    list: "/portfolio",
    categories: "/category/portfolio",
  },
  gallery: {
    list: "/api/gallery",
    byId: (id) => `/api/gallery/${encodeURIComponent(id)}`,
  },
  careers: {
    jobs: "/jobapply",
    jobById: (id) => `/jobapply/${encodeURIComponent(id)}`,
    categories: "/category/jobapply",
    apply: (jobId) => `/jobapplication/apply/${encodeURIComponent(jobId)}`,
  },
  contact: {
    create: "/api/contact/create",
  },
  query: {
    create: "/api/query/create",
  },
};
