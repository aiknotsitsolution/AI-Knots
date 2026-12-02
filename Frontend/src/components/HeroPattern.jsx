import React from "react";

export default function HeroPattern() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 bg-[#f8f9fa]">
      <div
        className="absolute inset-0 bg-repeat opacity-[0.05]"
        style={{
          backgroundImage: "url('/hero-pattern.png')",
          backgroundSize: "84px 88px",
        }}
      />
    </div>
  );
}
