import { servicesMegaMenu } from "./navigationData";
import { servicesCatalog } from "./servicesData";

export { servicesMegaMenu };

export const servicePages = servicesCatalog.filter(
  (service) => service.slug !== "ui-ux-design"
);

export const servicePagesBySlug = Object.fromEntries(
  servicePages.map((page) => [page.slug, page])
);
