import { CMS_CONFIG } from "./cmsConfig";
import { homeContent, aboutContent, legalContent } from "../../data/fallbackData";
import {
  servicesCatalog,
  getServiceBySlug,
  servicesOverviewCategories,
} from "../../data/servicesData";
import { navigationData } from "../../data/navigationData";

/**
 * Decap-CMS-compatible content adapter for static marketing collections.
 * Keeps presentation components decoupled from where content originates.
 */
export const cmsService = {
  getConfig: () => CMS_CONFIG,
  getNavigation: () => navigationData,
  getHomeContent: () => homeContent,
  getAboutContent: () => aboutContent,
  getLegalContent: (type) => legalContent[type] || null,
  getServicesCatalog: () => servicesCatalog,
  getServiceCategories: () => servicesOverviewCategories,
  getServiceDetail: (slug) => getServiceBySlug(slug),
};
