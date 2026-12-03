import { useEffect, useRef, useState } from "react";

/**
 * Small IntersectionObserver wrapper used for subtle section/card reveals.
 * CSS handles the transition, so this works without a motion dependency and
 * respects prefers-reduced-motion automatically.
 */
export default function Reveal({
  as: Tag = "div",
  delay = 0,
  threshold = 0.12,
  rootMargin = "0px 0px -40px 0px",
  className = "",
  children,
  ...props
}) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;

    if (!node || typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(node);

    return () => observer.disconnect();
  }, [rootMargin, threshold]);

  return (
    <Tag
      ref={ref}
      className={`reveal ${visible ? "is-visible" : ""} ${className}`.trim()}
      style={{ "--reveal-delay": `${delay}ms` }}
      {...props}
    >
      {children}
    </Tag>
  );
}
