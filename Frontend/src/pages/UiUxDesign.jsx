import React, { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  BadgeCheck,
  Blocks,
  Boxes,
  Clock3,
  FileText,
  Figma,
  Layers3,
  LayoutTemplate,
  MousePointer2,
  Search,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import PageMeta from "../components/PageMeta";
import Reveal from "../components/Reveal";
import RollingText from "../components/RollingText";
import { TextSplitReveal } from "../components/animations";

const services = [
  {
    title: "User Interface Design",
    description:
      "Clear, polished interfaces with consistent components, balanced hierarchy, and responsive layouts.",
    image: "/images/ui-ux-design/web-interface.webp",
    alt: "Responsive website interface displayed on a monitor",
  },
  {
    title: "User Experience Design",
    description:
      "User journeys and interaction patterns shaped around real needs, priorities, and context.",
    image: "/images/ui-ux-design/user-research.webp",
    alt: "Design team mapping user experience ideas",
  },
  {
    title: "Wireframing & Prototyping",
    description:
      "Focused wireframes and interactive prototypes that turn ideas into testable product experiences.",
    image: "/images/ui-ux-design/wireframe-prototyping.webp",
    alt: "Designer creating wireframes and interface concepts",
  },
  {
    title: "User Research",
    description:
      "Structured discovery, interviews, and usability insights to inform stronger product decisions.",
    image: "/images/ui-ux-design/team-testing.webp",
    alt: "Team collaborating during a user testing session",
  },
  {
    title: "Design Systems",
    description:
      "Reusable foundations for typography, color, components, states, and accessible patterns.",
    image: "/images/ui-ux-design/design-system.webp",
    alt: "Team reviewing a cohesive digital design system",
  },
  {
    title: "Interactive Prototyping",
    description:
      "Clickable flows that communicate interactions, validate direction, and reduce delivery ambiguity.",
    image: "/images/ui-ux-design/hero-uiux-workshop.webp",
    alt: "Creative team preparing interactive interface concepts",
  },
];

const processSteps = [
  {
    number: "01",
    title: "Discover",
    description:
      "Clarify the problem, users, business goals, constraints, and definition of success.",
  },
  {
    number: "02",
    title: "Research",
    description:
      "Gather evidence through stakeholder input, user needs, competitive context, and analytics.",
  },
  {
    number: "03",
    title: "Wireframe",
    description:
      "Structure journeys and layouts before visual detail, keeping decisions easy to change.",
  },
  {
    number: "04",
    title: "Visual Design",
    description:
      "Create a polished interface system with the right tone, hierarchy, and brand expression.",
  },
  {
    number: "05",
    title: "Prototype",
    description:
      "Test key flows through a realistic, interactive experience and refine based on feedback.",
  },
  {
    number: "06",
    title: "Deliver",
    description:
      "Prepare specifications and production-ready assets for a consistent development handoff.",
  },
];

const reasons = [
  { title: "Certified UI/UX Designers", text: "Designers focused on accessible, intuitive digital experiences.", Icon: BadgeCheck },
  { title: "Highly Customized Solutions", text: "Product decisions shaped around your users and requirements.", Icon: LayoutTemplate },
  { title: "On-Time Project Delivery", text: "Structured milestones keep reviews and handoffs moving.", Icon: Clock3 },
  { title: "Collaborative Partnership", text: "Shared decisions and clear feedback throughout the process.", Icon: Users },
  { title: "Transparent Billing", text: "Scope and costs are documented before work begins.", Icon: FileText },
  { title: "No Contract Lock-Ins", text: "Flexible engagement designed around useful project outcomes.", Icon: ShieldCheck },
];

export default function UiUxDesign() {
  const processRef = useRef(null);

  useEffect(() => {
    const node = processRef.current;
    if (!node || typeof IntersectionObserver === "undefined") return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          node.classList.add("is-visible");
          observer.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -60px 0px" }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="uiux-page w-full overflow-hidden bg-white">
      <PageMeta
        title="UI/UX Design"
        description="UI/UX design services for intuitive interfaces, usable journeys, wireframes, prototypes, and scalable design systems."
      />

      <section className="uiux-hero relative isolate flex min-h-[560px] items-center overflow-hidden">
        <img
          src="/images/ui-ux-design/hero-uiux-workshop-free.webp"
          alt="People collaborating over mobile app wireframes and sticky notes"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-[rgba(255,255,255,0.48)]" />
        <div className="site-container relative z-10 py-12 md:py-16">
          <div className="uiux-hero-content mx-auto max-w-[1100px] text-center text-black">
            <p className="uiux-hero-badge mb-5 inline-flex items-center gap-2.5 bg-[rgba(15,118,110,0.2)] px-5 py-2 rounded-[8.8px] font-['Inter'] text-[12px] font-bold text-[#0b4f4a]">
              <Figma size={17} className="text-[#0b4f4a]" aria-hidden="true" />
              <span>DIGITAL PRODUCT DESIGN</span>
            </p>
            <TextSplitReveal
              as="h1"
              text="Design Experiences That Make Every Interaction Matter."
              split="words"
              trigger="load"
              delay={500}
              stagger={105}
              duration={700}
              className="mx-auto max-w-[1080px] text-[clamp(2rem,3.2vw,2.75rem)] leading-[1.12] tracking-[-0.03em] text-black"
            />
            <TextSplitReveal
              as="p"
              text="We create intuitive, visually engaging, and user-focused digital experiences that help businesses connect with their audiences."
              split="words"
              trigger="load"
              delay={1550}
              stagger={30}
              duration={550}
              className="mx-auto mt-5 max-w-3xl font-['Inter'] text-[16px] leading-7 text-slate-700 md:text-[18px]"
            />
            <div className="uiux-hero-actions mt-6 flex flex-wrap justify-center gap-3">
              <Link
                to="/contact"
                className="uiux-primary-btn group inline-flex min-w-[260px] items-center justify-center gap-3 rounded-[12px] bg-[#0b4f4a] px-7 py-4 font-['Poppins'] font-semibold text-white"
              >
                <RollingText text="Discuss Your Project" hoverText="Start a project" />
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
              <a
                href="#uiux-services"
                className="inline-flex min-w-[220px] items-center justify-center rounded-[12px] border-2 border-[#0b4f4a] bg-white/35 px-7 py-4 font-['Poppins'] font-semibold text-[#0b4f4a] transition-colors hover:bg-[#0b4f4a] hover:text-white"
              >
                Explore Our Services
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="uiux-services" className="scroll-mt-24 bg-[#f7f8f8] py-16 md:py-20">
        <div className="site-container">
          <Reveal className="mx-auto mb-10 max-w-3xl text-center">
            <p className="uiux-eyebrow">
              <Sparkles size={14} aria-hidden="true" />
              What We Offer
            </p>
            <h2 className="type-section-title mt-4 text-black">
              Everything You Need to Create Better Digital Experiences
            </h2>
            <p className="mx-auto mt-4 max-w-2xl font-['Inter'] text-slate-600">
              From early concepts to polished interfaces, every stage is connected to a clear user need and a practical build plan.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
            {services.map((item, index) => (
              <Reveal key={item.title} delay={index * 100}>
                <article className="uiux-service-card group h-full overflow-hidden rounded-[20px] border border-slate-200 bg-white">
                  <div className="overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.alt}
                      loading="lazy"
                      className="aspect-[1.75] w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="p-5 md:p-6">
                    <h3 className="font-['Manrope'] text-lg font-bold text-black">{item.title}</h3>
                    <p className="mt-3 min-h-[72px] font-['Inter'] text-sm leading-6 text-slate-600">
                      {item.description}
                    </p>
                    <Link
                      to="/contact"
                      className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0b4f4a] px-4 py-3 font-['Inter'] text-sm font-semibold text-white transition-colors hover:bg-[#083a36]"
                    >
                      Discuss this service
                      <ArrowRight size={16} aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section ref={processRef} className="uiux-process relative bg-white py-16 md:py-20">
        <div className="site-container">
          <Reveal className="mx-auto mb-12 max-w-3xl text-center">
            <p className="uiux-eyebrow">
              <Blocks size={14} aria-hidden="true" />
              Our Design Process
            </p>
            <h2 className="type-section-title mt-4 text-black">
              From First Idea to Final Experience
            </h2>
            <p className="mt-4 font-['Inter'] text-slate-600">
              A practical process that connects insight, interface, interaction, and delivery.
            </p>
          </Reveal>

          <div className="uiux-process-grid relative mx-auto max-w-5xl">
            <svg
              className="uiux-process-paths hidden md:block"
              viewBox="0 0 1000 760"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path d="M 190 95 C 360 95, 470 205, 810 205" />
              <path d="M 810 205 C 650 205, 530 330, 190 330" />
              <path d="M 190 330 C 360 330, 470 455, 810 455" />
              <path d="M 810 455 C 650 455, 530 580, 190 580" />
              <path d="M 190 580 C 320 580, 430 680, 610 680" />
              <circle cx="500" cy="150" r="6" />
              <circle cx="500" cy="268" r="6" />
              <circle cx="500" cy="392" r="6" />
              <circle cx="500" cy="518" r="6" />
              <circle cx="400" cy="630" r="6" />
            </svg>

            {processSteps.map((step, index) => (
              <article
                key={step.number}
                className={`uiux-process-card uiux-process-card-${index % 2 === 0 ? "left" : "right"}`}
                style={{ "--process-delay": `${index * 120}ms` }}
              >
                <span className="uiux-process-number">{step.number}</span>
                <div>
                  <h3 className="font-['Manrope'] text-lg font-bold text-black">{step.title}</h3>
                  <p className="mt-2 font-['Inter'] text-sm leading-6 text-slate-600">{step.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#f8faf9] py-16 md:py-20">
        <div className="site-container">
          <Reveal className="mx-auto mb-10 max-w-3xl text-center">
            <p className="uiux-eyebrow">
              <MousePointer2 size={14} aria-hidden="true" />
              Where Vision Meets Possibility
            </p>
            <h2 className="type-section-title mt-4 text-black">
              Why Choose AI Knots IT Solution?
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {reasons.map((reason, index) => {
              const Icon = reason.Icon;
              return (
                <Reveal key={reason.title} delay={index * 80}>
                  <article className="uiux-reason-card relative min-h-[150px] overflow-hidden rounded-[14px] border border-slate-200 bg-white p-6 text-center">
                    <span className="mx-auto flex size-11 items-center justify-center rounded-xl border border-[#0b4f4a]/15 bg-[#edf7f5] text-[#0b4f4a]">
                      <Icon size={21} aria-hidden="true" />
                    </span>
                    <h3 className="mt-4 font-['Manrope'] text-base font-bold text-black">{reason.title}</h3>
                    <p className="mt-2 font-['Inter'] text-sm leading-6 text-slate-600">{reason.text}</p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="uiux-cta relative overflow-hidden bg-[#cfe3df] py-16 md:py-20">
        <div className="site-container relative z-10 text-center">
          <Reveal>
            <p className="uiux-eyebrow mx-auto">
              <Layers3 size={14} aria-hidden="true" />
              Let&apos;s Build Something Meaningful
            </p>
            <h2 className="type-section-title mx-auto mt-5 max-w-4xl text-black">
              Your Next Digital Product Deserves the Right Experience.
            </h2>
            <p className="mx-auto mt-4 max-w-2xl font-['Inter'] text-slate-700">
              Tell us what you are creating. We will help shape a clear, useful UI/UX direction for it.
            </p>
            <Link
              to="/contact"
              className="uiux-primary-btn group mt-8 inline-flex items-center gap-3 rounded-[18px] bg-[#0b4f4a] px-8 py-4 font-['Poppins'] font-semibold text-white"
            >
              <RollingText text="Start a Conversation" hoverText="Discuss the project" />
              <ArrowRight size={19} aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
