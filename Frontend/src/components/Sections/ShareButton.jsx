import React, { useState } from "react";
import { Share2 } from "lucide-react";

export default function ShareButton({ post, shareUrl, className }) {
  const [status, setStatus] = useState("");

  const handleShare = async () => {
    const url = new URL(shareUrl || `/blog/${post.id}`, window.location.origin).toString();

    try {
      if (typeof navigator.share === "function") {
        await navigator.share({
          title: post.title,
          text: post.description,
          url,
        });
        setStatus("Article shared.");
        return;
      }

      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(url);
        setStatus("Article link copied.");
        return;
      }

      setStatus("Sharing is not available in this browser.");
    } catch (error) {
      if (error?.name !== "AbortError") {
        setStatus("Unable to share this article. Please try again.");
      }
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={handleShare}
        aria-label="Share article"
        title={status || "Share article"}
        className={className}
      >
        <Share2 size={17.5} aria-hidden="true" />
      </button>
      <span className="sr-only" aria-live="polite">
        {status}
      </span>
    </>
  );
}
