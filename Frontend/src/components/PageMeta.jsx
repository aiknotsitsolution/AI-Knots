import { useEffect } from "react";

/**
 * Lightweight document metadata helper. Avoids adding react-helmet to a
 * static marketing site while still giving every page a useful title and
 * description. Restores the previous values on unmount.
 */
export default function PageMeta({ title, description }) {
  useEffect(() => {
    const previousTitle = document.title;

    if (title) {
      document.title = `${title} | AI KNOTS IT Solution`;
    }

    let tag = document.querySelector('meta[name="description"]');
    const previousDescription = tag ? tag.getAttribute("content") : null;

    if (!tag) {
      tag = document.createElement("meta");
      tag.setAttribute("name", "description");
      document.head.appendChild(tag);
    }

    if (description) {
      tag.setAttribute("content", description);
    }

    return () => {
      document.title = previousTitle;

      if (tag && previousDescription !== null) {
        tag.setAttribute("content", previousDescription);
      }
    };
  }, [title, description]);

  return null;
}
