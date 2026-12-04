import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "motion/react";

/**
 * Motion.dev-style vertical text replacement on hover.
 *
 * Two identical label layers sit in an overflow-hidden vertical track.
 * On hover the top layer slides up and out while the duplicate rises
 * from below into its place. The wrapper size is fixed by the label so
 * the navbar never shifts. Honors prefers-reduced-motion.
 */
export default function AnimatedNavLink({
  children,
  label,
  href,
  className = "",
  duration = 0.4,
  easing = [0.22, 1, 0.36, 1],
  disabled = false,
  underline = false,
  onFocus,
  onBlur,
  onMouseEnter,
  onMouseLeave,
  ...props
}) {
  const reduceMotion = useReducedMotion();
  const [hovered, setHovered] = useState(false);
  const hasLabel = label != null;
  const text = hasLabel ? label : typeof children === "string" ? children : "";

  const handleEnter = (event) => {
    if (disabled) return;
    setHovered(true);
    onMouseEnter?.(event);
  };
  const handleLeave = (event) => {
    setHovered(false);
    onMouseLeave?.(event);
  };
  const handleFocus = (event) => {
    if (disabled) return;
    setHovered(true);
    onFocus?.(event);
  };
  const handleBlur = (event) => {
    setHovered(false);
    onBlur?.(event);
  };

  const active = hovered && !disabled && !reduceMotion;
  const transition = { duration, ease: easing };

  return (
    <Link
      to={href}
      className={`relative ${className}`.trim()}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      onFocus={handleFocus}
      onBlur={handleBlur}
      {...props}
    >
      <span className="relative inline-flex overflow-hidden align-bottom">
        <motion.span
          className="inline-block"
          animate={{ y: active ? "-100%" : "0%" }}
          transition={transition}
        >
          {text}
        </motion.span>
        <motion.span
          aria-hidden="true"
          className="absolute inset-0 inline-block"
          initial={false}
          animate={{ y: active ? "0%" : "100%" }}
          transition={transition}
        >
          {text}
        </motion.span>
      </span>
      {underline ? (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[1.6px] bg-[#0b4f4a]"
        />
      ) : null}
      {hasLabel ? children : null}
    </Link>
  );
}