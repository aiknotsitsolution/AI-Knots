import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ExternalLink, Eye, Heart, Image as ImageIcon } from "lucide-react";
import GradientCard from "./GradientCard";
import ShareButton from "../Sections/ShareButton";
import { APP_CONFIG } from "../../constants/appConfig";
import { formatCount } from "../../utils/formatters";

export default function ArticleCard({
  title,
  category,
  excerpt,
  date,
  image,
  to,
  externalUrl,
  views,
  likes,
  onLikeClick,
  liked = false,
  actionLabel = "Read Article",
}) {
  const shareUrl = externalUrl
    ? externalUrl
    : to
    ? `${APP_CONFIG.siteUrl}${to}`
    : undefined;

  return (
    <GradientCard
      as="article"
      className="group flex h-full flex-col overflow-hidden rounded-[18px] p-3.5 transition-all"
    >
      <div className="relative overflow-hidden rounded-[12px] bg-[#edf2f2]">
        {image ? (
          <img
            src={image}
            alt={title}
            loading="lazy"
            className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
          />
        ) : (
          <div className="flex aspect-[16/10] w-full flex-col items-center justify-center gap-2 text-slate-400">
            <ImageIcon size={28} aria-hidden="true" />
            <span className="font-['Inter'] text-xs font-medium">
              {category || "AI Knots IT"}
            </span>
          </div>
        )}
        {category && (
          <span className="absolute left-3 top-3 rounded-[8px] bg-white/92 px-3 py-1 font-['Inter'] text-[11px] font-bold text-[#0b4f4a] shadow-xs backdrop-blur-xs">
            {category}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-3 pt-4">
        <div className="mb-2 flex flex-wrap items-center justify-between gap-2 font-['Inter'] text-[12px] text-slate-500">
          <span>{date || "Recent"}</span>
          <div className="flex items-center gap-3">
            {typeof views === "number" && (
              <span className="inline-flex items-center gap-1" title="Views">
                <Eye size={13} aria-hidden="true" />
                {formatCount(views)}
              </span>
            )}
            {typeof likes === "number" && (
              onLikeClick ? (
                <button
                  type="button"
                  onClick={onLikeClick}
                  aria-label={liked ? "Unlike article" : "Like article"}
                  className={`inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 transition-colors ${
                    liked
                      ? "bg-red-50 text-[#d01424]"
                      : "hover:bg-slate-100 text-slate-600"
                  }`}
                >
                  <Heart
                    size={13}
                    fill={liked ? "currentColor" : "none"}
                    aria-hidden="true"
                  />
                  {formatCount(likes)}
                </button>
              ) : (
                <span className="inline-flex items-center gap-1" title="Likes">
                  <Heart size={13} aria-hidden="true" />
                  {formatCount(likes)}
                </span>
              )
            )}
          </div>
        </div>

        <h3 className="font-['Manrope'] text-[19px] font-bold leading-snug text-black">
          {title}
        </h3>

        {excerpt && (
          <p className="mt-2.5 flex-1 font-['Inter'] text-[14px] leading-6 text-slate-600">
            {excerpt}
          </p>
        )}

        <div className="mt-5 flex items-center justify-between gap-3 border-t border-black/6 pt-3.5">
          {externalUrl ? (
            <a
              href={externalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-['Poppins'] text-[14px] font-semibold text-[#0b4f4a] transition-colors hover:text-[#083a36]"
            >
              <span>{actionLabel}</span>
              <ExternalLink size={15} aria-hidden="true" />
            </a>
          ) : (
            <Link
              to={to || "/blog"}
              className="inline-flex items-center gap-1.5 font-['Poppins'] text-[14px] font-semibold text-[#0b4f4a] transition-colors hover:text-[#083a36]"
            >
              <span>{actionLabel}</span>
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          )}
          <ShareButton title={title} url={shareUrl} label="" />
        </div>
      </div>
    </GradientCard>
  );
}
