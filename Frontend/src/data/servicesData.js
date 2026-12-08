// Auto-consolidated Decap-CMS-compatible service catalog.
// Edit service copy in src/data/services/*.json or via Decap CMS (/admin).
import servicesPageData from "./pages/services.json";

const serviceModules = import.meta.glob("./services/*.json", { eager: true });

export const servicesOverviewCategories =
  servicesPageData.servicesOverviewCategories;

export const servicesCatalog = Object.values(serviceModules)
  .map((mod) => mod.default || mod)
  .sort((a, b) => Number(a.order || 0) - Number(b.order || 0));

export function getServiceBySlug(slug) {
  return servicesCatalog.find((service) => service.slug === slug) || null;
}

export function getServicesByCategory(categoryTitle) {
  return servicesCatalog.filter((service) => service.category === categoryTitle);
}
