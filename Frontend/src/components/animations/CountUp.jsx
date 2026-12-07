import { memo, useEffect, useRef, useState } from "react";

const COUNT_DURATION_MS = 1800;
const NUMBER_PATTERN = /^([\d,]+(?:\.\d+)?)(.*)$/;

function parseCounterValue(value)
{
  const match = NUMBER_PATTERN.exec(value);
  if (!match) return null;

  const numericText = match[1];
  const target = Number(numericText.replace(/,/g, ""));
  if (!Number.isFinite(target)) return null;

  const precision = numericText.split(".")[1]?.length ?? 0;
  const hasGrouping = numericText.includes(",");
  const suffix = match[2];

  return {
    target,
    format(number)
    {
      const [integer, fraction] = number.toFixed(precision).split(".");
      const formattedInteger = hasGrouping
        ? integer.replace(/\B(?=(\d{3})+(?!\d))/g, ",")
        : integer;
      return `${formattedInteger}${fraction === undefined ? "" : `.${fraction}`}${suffix}`;
    },
  };
}

function CountUp({ value, className = "", triggerRef })
{
  const elementRef = useRef(null);
  const [prefersReducedMotion] = useState(
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
  const counter = parseCounterValue(value);

  useEffect(() =>
  {
    const element = elementRef.current;
    const parsedValue = parseCounterValue(value);
    if (!element || !parsedValue || prefersReducedMotion) return;

    element.textContent = parsedValue.format(0);
    let frameId = 0;
    let startTime;

    const observer = new IntersectionObserver((entries) =>
    {
      if (!entries.some((entry) => entry.isIntersecting)) return;
      observer.disconnect();

      const animate = (timestamp) =>
      {
        if (startTime === undefined) startTime = timestamp;
        const progress = Math.min((timestamp - startTime) / COUNT_DURATION_MS, 1);
        const easedProgress = 1 - Math.pow(1 - progress, 3);
        element.textContent = parsedValue.format(
          progress === 1 ? parsedValue.target : parsedValue.target * easedProgress
        );

        if (progress < 1) frameId = requestAnimationFrame(animate);
      };

      frameId = requestAnimationFrame(animate);
    }, { threshold: 0.1 });

    observer.observe(triggerRef?.current ?? element);
    return () =>
    {
      observer.disconnect();
      if (frameId) cancelAnimationFrame(frameId);
    };
  }, [value, prefersReducedMotion, triggerRef]);

  return (
    <span
      ref={elementRef}
      className={className}
      aria-label={value}
      aria-live="off"
    >
      {prefersReducedMotion ? value : counter?.format(0) ?? value}
    </span>
  );
}

export default memo(CountUp);
