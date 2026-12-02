import React from "react";
import { ShieldCheck } from "lucide-react";
import { PageIntro } from "../components/PageSections";

const moments = [
  {
    src: "/team/team-lounge.jpg",
    alt: "A team member working in the office lounge",
  },
  {
    src: "/team/team-brainstorm.png",
    alt: "Colleagues collaborating around a table",
  },
  {
    src: "/team/designer-working.jpg",
    alt: "A designer working on a laptop",
  },
  {
    src: "/team/design-session.jpg",
    alt: "A creative design session in progress",
  },
];

export default function Gallery() {
  return (
    <div className="w-full bg-white">
      <PageIntro
        eyebrow="OUR MOMENTS"
        title="A Glimpse Into Life at AI Knots."
        description="Explore the moments, experiences, and collaborations that bring our team, culture, and creativity to life."
        Icon={ShieldCheck}
      />

      <section className="w-full py-12 md:py-16">
        <div className="site-container grid grid-cols-1 gap-6 sm:grid-cols-2 md:gap-8">
          {moments.map((moment) => (
            <div
              key={moment.src}
              className="overflow-hidden rounded-[19.2px] bg-white p-3 shadow-[0_8px_24px_rgba(0,0,0,0.06)]"
            >
              <img
                src={moment.src}
                alt={moment.alt}
                className="aspect-[4/3] w-full rounded-[14.4px] object-cover"
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
