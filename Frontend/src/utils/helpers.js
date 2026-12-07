import DOMPurify from "dompurify";

DOMPurify.addHook("afterSanitizeAttributes", (node) => {
  if (node.tagName !== "A" || node.getAttribute("target") !== "_blank") return;
  const rel = new Set(
    (node.getAttribute("rel") || "").split(/\s+/).filter(Boolean)
  );
  rel.add("noopener");
  rel.add("noreferrer");
  node.setAttribute("rel", [...rel].join(" "));
});

export function sanitizeHtml(dirtyHtml) {
  if (!dirtyHtml || typeof dirtyHtml !== "string") return "";
  return DOMPurify.sanitize(dirtyHtml, {
    USE_PROFILES: { html: true },
    ADD_ATTR: ["target", "rel"],
  });
}

export function stripHtml(html) {
  if (!html || typeof html !== "string") return "";
  return html
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'")
    .replace(/\s+/g, " ")
    .trim();
}

export function truncateText(text, maxLength = 150) {
  const clean = typeof text === "string" ? text.trim() : "";
  if (clean.length <= maxLength) return clean;
  return `${clean.slice(0, maxLength).trimEnd()}...`;
}

export function getInitials(name) {
  if (!name || typeof name !== "string") return "A";
  return (
    name
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part.charAt(0))
      .join("")
      .toUpperCase() || "A"
  );
}

export function resolveImageUrl(images, fallback = "") {
  if (Array.isArray(images)) {
    const first = images.find(
      (img) => typeof img === "string" && img.trim().length > 0
    );
    if (first) return first.trim();
  }
  if (typeof images === "string" && images.trim().length > 0) {
    return images.trim();
  }
  return fallback;
}

export function getSafeExternalUrl(rawUrl) {
  if (!rawUrl || typeof rawUrl !== "string") return "";
  const trimmed = rawUrl.trim();
  if (!/^https?:\/\//i.test(trimmed)) return "";
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === "http:" || parsed.protocol === "https:") {
      return parsed.href;
    }
    return "";
  } catch {
    return "";
  }
}
