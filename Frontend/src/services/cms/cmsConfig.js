/**
 * CMS Architecture Configuration
 *
 * Inspection of both the existing Frontend and Server codebases confirmed:
 * 1. Dynamic editorial & operational modules (Blog, AI Technology, Tech News,
 *    Recent Work, Gallery, Careers, Contact) are managed by the custom Express +
 *    MongoDB + ImageKit/Cloudinary backend (https://api.aiknotsit.com) and consumed
 *    via RTK Query.
 * 2. Marketing pages without backend models (Home, About, Services, Service
 *    Detail Pages, Legal) are structured as Decap-CMS-compatible static collections
 *    in `src/data/` and `public/admin/config.yml`, served locally without fake API calls.
 */
export const CMS_CONFIG = {
  editorialSource: "static-decap-compatible",
  dynamicApiSource: "express-mongodb-api",
  collections: {
    home: "static",
    about: "static",
    services: "static",
    legal: "static",
    navigation: "static",
    blog: "api",
    aiTechnology: "api",
    techNews: "api",
    recentWork: "api",
    gallery: "api",
    careers: "api",
    contact: "api",
  },
};
