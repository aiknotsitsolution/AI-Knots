import { useEffect } from "react";
import { APP_CONFIG } from "../../constants/appConfig";
import { SITE_CONFIG } from "../../constants/siteConfig";

function upsertMetaTag(attributeName, attributeValue, content) {
  let el = document.head.querySelector(
    `meta[${attributeName}="${attributeValue}"]`
  );
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attributeName, attributeValue);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

export default function PageMeta({
  title,
  description,
  canonicalPath,
  ogType = "website",
  ogImage = "/logo-lighttheme.webp",
  structuredData,
}) {
  useEffect(() => {
    const fullTitle = title
      ? `${title} | ${SITE_CONFIG.shortBrandName}`
      : SITE_CONFIG.defaultTitle;
    document.title = fullTitle;

    const metaDesc = description || SITE_CONFIG.defaultDescription;
    upsertMetaTag("name", "description", metaDesc);
    upsertMetaTag("property", "og:title", fullTitle);
    upsertMetaTag("property", "og:description", metaDesc);
    upsertMetaTag("property", "og:type", ogType);
    upsertMetaTag("property", "og:site_name", SITE_CONFIG.brandName);

    const path =
      canonicalPath ||
      (typeof window !== "undefined" ? window.location.pathname : "/");
    const canonicalUrl = `${APP_CONFIG.siteUrl}${
      path.startsWith("/") ? path : `/${path}`
    }`;
    upsertMetaTag("property", "og:url", canonicalUrl);

    const resolvedImage = ogImage.startsWith("http")
      ? ogImage
      : `${APP_CONFIG.siteUrl}${ogImage}`;
    upsertMetaTag("property", "og:image", resolvedImage);
    upsertMetaTag("name", "twitter:card", "summary_large_image");
    upsertMetaTag("name", "twitter:title", fullTitle);
    upsertMetaTag("name", "twitter:description", metaDesc);
    upsertMetaTag("name", "twitter:image", resolvedImage);

    let canonicalEl = document.head.querySelector('link[rel="canonical"]');
    if (!canonicalEl) {
      canonicalEl = document.createElement("link");
      canonicalEl.setAttribute("rel", "canonical");
      document.head.appendChild(canonicalEl);
    }
    canonicalEl.setAttribute("href", canonicalUrl);

    let ldScript = null;
    if (structuredData) {
      ldScript = document.createElement("script");
      ldScript.type = "application/ld+json";
      ldScript.text = JSON.stringify(structuredData);
      document.head.appendChild(ldScript);
    }

    return () => {
      if (ldScript) {
        ldScript.remove();
      }
    };
  }, [title, description, canonicalPath, ogType, ogImage, structuredData]);

  return null;
}
