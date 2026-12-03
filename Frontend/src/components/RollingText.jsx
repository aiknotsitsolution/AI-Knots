import React from "react";

export default function RollingText({
  text,
  hoverText = text,
  className = "",
}) {
  const chars = Array.from(text);
  const hoverChars = Array.from(hoverText);
  const maxLen = Math.max(chars.length, hoverChars.length);

  return (
    <span className={`rolling-text inline-block align-baseline ${className}`}>
      <span className="sr-only">{text}</span>
      <span className="rolling-text-mask" aria-hidden="true">
        <span className="rolling-text-row">
          {Array.from({ length: maxLen }).map((_, i) => (
            <span
              key={`top-${i}`}
              className="rolling-text-char"
              style={{ "--char-index": i }}
            >
              {chars[i] === " " ? "\u00A0" : chars[i] ?? "\u00A0"}
            </span>
          ))}
        </span>
        <span className="rolling-text-row rolling-text-row-hover">
          {Array.from({ length: maxLen }).map((_, i) => (
            <span
              key={`bottom-${i}`}
              className="rolling-text-char"
              style={{ "--char-index": i }}
            >
              {hoverChars[i] === " " ? "\u00A0" : hoverChars[i] ?? "\u00A0"}
            </span>
          ))}
        </span>
      </span>
    </span>
  );
}
