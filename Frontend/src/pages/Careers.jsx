import React from "react";
import {
  ChartNoAxesColumnIncreasing,
  Lightbulb,
  UsersRound,
  Brain,
  Sparkles,
  Target,
} from "lucide-react";
import { Link } from "react-router-dom";
import { PageIntro, SectionIntro } from "../components/PageSections";
import GradientCard from "../components/Home/GradientCard";
import RollingText from "../components/RollingText";

const benefits = [
  {
    title: "Collaborative Culture",
    description: "Grow together with a talented, supportive team.",
    Icon: UsersRound,
  },
  {
    title: "Continuous Learning",
    description: "Learn new technologies, build skills, and grow professionally.",
    Icon: Brain,
  },
  {
    title: "Innovation & Creativity",
    description: "Transform creative ideas into impactful solutions.",
    Icon: Lightbulb,
  },
  {
    title: "Career Growth",
    description: "Take on challenges and grow through new opportunities.",
    Icon: ChartNoAxesColumnIncreasing,
  },
];

const careerOpportunities = [
  {
    category: "Design",
    title: "UI/UX Designer",
    src: "/team/ideation-workshop.jpg",
    alt: "Team members reviewing user interface sketches",
  },
  {
    category: "Development",
    title: "Web Developer",
    src: "/services/01-custom-software-development.webp",
    alt: "Developer working on code at a laptop",
  },
  {
    category: "Marketing",
    title: "Digital Marketing Executive",
    src: "/services/04-digital-marketing.webp",
    alt: "Digital marketing and social media platforms",
  },
];

const teamPhotos = [
  {
    src: "/team/team-lounge.jpg",
    alt: "Team member working from a comfortable office lounge",
    className: "min-h-[288px] md:min-h-[336px]",
  },
  {
    src: "/team/designer-working.jpg",
    alt: "Designer working at a laptop",
    className: "min-h-[136px]",
  },
  {
    src: "/team/team-collaboration.jpg",
    alt: "Colleagues collaborating around a laptop",
    className: "min-h-[136px]",
  },
  {
    src: "/team/developer-working.jpg",
    alt: "Developer working on a laptop",
    className: "min-h-[136px]",
  },
  {
    src: "/team/office-culture.jpg",
    alt: "A glimpse of the team's everyday work environment",
    className: "min-h-[136px]",
  },
  {
    src: "/team/ideation-workshop.jpg",
    alt: "Team members sharing ideas in a creative workshop",
    className: "min-h-[136px]",
  },
];

export default function Careers() {
  return (
    <div className="w-full bg-white">
      <PageIntro
        eyebrow="Build Your Future With Us"
        title="Where Talent Meets Innovation & Opportunity."
        description="Join a team that turns ideas into intelligent solutions. Explore opportunities to learn, innovate, and make a meaningful impact with AI Knots."
        Icon={Sparkles}
        patterned
      />

      <section className="w-full bg-[#f8fafc] py-16 md:py-20">
        <div className="site-container">
          <SectionIntro
            eyebrow="WHY AI KNOTS"
            title="Why Work With Us?"
            description="We believe great ideas come from curious minds and passionate people. At AI Knots, we create an environment where creativity, collaboration, and continuous learning come together."
            Icon={Target}
          />

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {benefits.map(({ title, description, Icon }) => (
              <GradientCard
                as="article"
                key={title}
                className="flex min-h-[176px] flex-col items-center justify-center !p-[var(--card-padding-large)] text-center lg:min-h-[208px]"
              >
                <Icon className="mb-4 text-[var(--color-primary)]" size={26.2} aria-hidden="true" />
                <h3 className="mb-3 font-['Manrope'] text-lg font-bold text-black md:text-xl">
                  {title}
                </h3>
                <p className="font-['Inter'] text-sm leading-relaxed text-[#475569] md:text-base">
                  {description}
                </p>
              </GradientCard>
            ))}
          </div>
        </div>
      </section>

      <section className="w-full bg-white py-16 md:py-20">
        <div className="site-container">
          <SectionIntro
            title="Life at AI Knots"
            description="We bring together different perspectives, skills, and ideas to create better digital experiences and smarter business solutions."
          />

          <div className="grid grid-cols-2 gap-3 md:grid-cols-5 md:grid-rows-2 md:gap-4">
            {teamPhotos.map((photo, index) => (
              <div
                key={photo.src}
                className={`overflow-hidden rounded-2xl bg-slate-200 ${index === 0 ? "col-span-2 md:row-span-2" : ""} ${index === teamPhotos.length - 1 ? "md:col-span-2" : ""} ${photo.className}`}
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="w-full bg-[#f8fafc] py-16 md:py-20">
        <div className="site-container">
          <SectionIntro
            eyebrow="OUR CULTURE"
            title="Explore Career Opportunities"
            description="We bring together different perspectives, skills, and ideas to create better digital experiences and smarter business solutions."
            Icon={UsersRound}
          />

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
            {careerOpportunities.map(({ category, title, src, alt }) => (
              <GradientCard
                as="article"
                key={title}
                className="flex h-full flex-col overflow-hidden"
              >
                <img
                  src={src}
                  alt={alt}
                  className="aspect-[2.4/1] w-full rounded-[var(--radius-xl)] object-cover"
                  loading="lazy"
                />
                <div className="flex flex-1 flex-col px-2 pb-2 pt-4">
                  <span className="mb-3 self-start rounded-[var(--radius-md)] bg-[var(--color-primary-light)] px-4 py-1.5 font-['Inter'] text-[length:var(--font-body)] font-bold text-[var(--color-primary)]">
                    {category}
                  </span>
                  <h3 className="mb-3 font-['Manrope'] font-bold text-black">
                    {title}
                  </h3>
                  <p className="mb-4 font-['Inter'] text-[length:var(--font-body)] text-[#64748b]">
                    Full-time / Internship
                  </p>
                  <p className="type-lead mb-5 flex-1 font-['Inter'] text-[#334155]">
                    Future of Smart Cities and Technology: How Innovation
                    Transforms Urban Living Introduction read more...
                  </p>
                  <Link
                    to="/contact"
                    aria-label={`View position: ${title}`}
                    className="button-primary group inline-flex min-h-14 w-full items-center justify-center rounded-[var(--card-radius)] px-5 py-3 font-['Manrope'] text-[length:var(--font-card-title)] font-semibold text-white transition-colors"
                  >
                    <RollingText text="View Position" hoverText="Apply now" />
                  </Link>
                </div>
              </GradientCard>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
