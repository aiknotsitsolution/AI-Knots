import React from "react";
import { motion, useReducedMotion } from "motion/react";

const supportedTags = new Set(["h1", "h2", "h3", "h4", "h5", "h6", "p", "span", "div", "strong"]);

export default function TextSplitReveal({
  text,
  as = "h2",
  split = "words",
  delay = 0,
  stagger = 90,
  duration = 650,
  once = true,
  trigger = "viewport",
  className = "",
  ...props
}) {
  const reduceMotion = useReducedMotion();
  const safeTag = supportedTags.has(as) ? as : "span";
  const MotionTag = motion[safeTag];
  const content = String(text ?? "");

  const pieces =
    split === "characters"
      ? Array.from(content)
      : content.match(/\S+\s*/gu) ?? [];

  const viewportAnimation = {
    initial: reduceMotion
      ? { opacity: 1, y: 0 }
      : { opacity: 0, y: "0.75em", clipPath: "inset(100% 0 0 0)" },
    animate: reduceMotion
      ? { opacity: 1, y: 0 }
      : { opacity: 1, y: 0, clipPath: "inset(0% 0 0 0)" },
  };

  return (
    <MotionTag
      aria-label={content}
      className={className}
      {...props}
    >
      <span aria-hidden="true" className="block">
        {pieces.map((piece, index) => {
          const isWhitespaceOnly = /^\s+$/u.test(piece);
          if (isWhitespaceOnly) {
            return piece;
          }

          const wordPart =
            split === "words"
              ? piece.replace(/\s+$/u, "")
              : piece;
          const trailingSpace = split === "words" ? piece.slice(wordPart.length) : "";

          return (
            <React.Fragment key={`${piece}-${index}`}>
              <span className="inline-block overflow-hidden align-bottom">
                {split === "characters" ? (
                  <motion.span
                    className="inline-block"
                    initial={viewportAnimation.initial}
                    {...(trigger === "load"
                      ? { animate: viewportAnimation.animate }
                      : { whileInView: viewportAnimation.animate })}
                    viewport={
                      trigger === "viewport"
                        ? { once, amount: 0.2 }
                        : undefined
                    }
                    transition={{
                      duration: reduceMotion ? 0 : duration / 1000,
                      delay: reduceMotion ? 0 : (delay + index * stagger) / 1000,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    {piece === " " ? "\u00A0" : piece}
                  </motion.span>
                ) : (
                  <motion.span
                    className="inline-block"
                    initial={viewportAnimation.initial}
                    {...(trigger === "load"
                      ? { animate: viewportAnimation.animate }
                      : { whileInView: viewportAnimation.animate })}
                    viewport={
                      trigger === "viewport"
                        ? { once, amount: 0.2 }
                        : undefined
                    }
                    transition={{
                      duration: reduceMotion ? 0 : duration / 1000,
                      delay: reduceMotion ? 0 : (delay + index * stagger) / 1000,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    {wordPart}
                  </motion.span>
                )}
              </span>
              {trailingSpace || null}
            </React.Fragment>
          );
        })}
      </span>
    </MotionTag>
  );
}
