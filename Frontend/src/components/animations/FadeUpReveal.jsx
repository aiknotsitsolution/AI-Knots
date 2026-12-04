import React from "react";
import { motion, useReducedMotion } from "motion/react";

const supportedTags = new Set(["div", "section", "article", "span", "p", "h1", "h2", "h3", "h4", "button", "a", "li"]);

export default function FadeUpReveal({
  children,
  as = "div",
  delay = 0,
  duration = 650,
  distance = 30,
  once = true,
  trigger = "viewport",
  stagger = 0,
  className = "",
  ...props
}) {
  const reduceMotion = useReducedMotion();
  const safeTag = supportedTags.has(as) ? as : "div";
  const MotionTag = motion[safeTag];
  const initial = reduceMotion
    ? { opacity: 1, y: 0 }
    : { opacity: 0, y: distance };
  const animate = { opacity: 1, y: 0 };
  const items = React.Children.toArray(children);

  const getMotionProps = (itemDelay) => ({
    initial,
    ...(trigger === "load"
      ? { animate }
      : { whileInView: animate }),
    viewport: trigger === "viewport" ? { once, amount: 0.2 } : undefined,
    transition: {
      duration: reduceMotion ? 0 : duration / 1000,
      delay: reduceMotion ? 0 : (delay + itemDelay) / 1000,
      ease: [0.22, 1, 0.36, 1],
    },
  });

  if (stagger > 0 && items.length > 1) {
    return (
      <MotionTag className={className} {...props}>
        {items.map((item, index) => (
          <motion.div
            key={item.key ?? index}
            className="contents"
            {...getMotionProps(index * stagger)}
          >
            {item}
          </motion.div>
        ))}
      </MotionTag>
    );
  }

  return (
    <MotionTag className={className} {...getMotionProps(0)} {...props}>
      {children}
    </MotionTag>
  );
}
