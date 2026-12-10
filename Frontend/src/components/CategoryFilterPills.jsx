import React from "react";
import { LayoutGroup, motion, useReducedMotion } from "motion/react";

/**
 * Category filter pill bar with a smooth sliding active highlight.
 */
export default function CategoryFilterPills({
  categories = [],
  activeCategory,
  onSelect,
  layoutId = "category-filter-pill",
  groupLabel,
  className = "flex flex-wrap justify-center gap-3 md:gap-5",
}) {
  const reduceMotion = useReducedMotion();

  return (
    <LayoutGroup id={layoutId}>
      <div
        className={className}
        role={groupLabel ? "group" : undefined}
        aria-label={groupLabel}
      >
        {categories.map((category) => {
          const isActive = activeCategory === category;

          return (
            <button
              key={category}
              type="button"
              onClick={() => onSelect(category)}
              aria-pressed={isActive}
              className={`blog-filter-pill has-motion-indicator font-['Inter'] text-sm md:text-base text-black ${
                isActive ? "active" : ""
              }`}
            >
              {isActive && (
                <motion.span
                  aria-hidden="true"
                  layoutId={layoutId}
                  transition={
                    reduceMotion
                      ? { duration: 0 }
                      : { type: "spring", stiffness: 400, damping: 32 }
                  }
                  className="blog-filter-pill-indicator"
                />
              )}
              <span className="relative z-10">{category}</span>
            </button>
          );
        })}
      </div>
    </LayoutGroup>
  );
}
