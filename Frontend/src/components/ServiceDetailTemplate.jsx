import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  Activity,
  ArrowRight,
  Award,
  BarChart3,
  Brain,
  CheckCircle2,
  Cpu,
  Database,
  Eye,
  GitBranch,
  Globe,
  Layers,
  Lightbulb,
  Lock,
  Minus,
  MonitorSmartphone,
  Plus,
  RefreshCw,
  Rocket,
  Server,
  ShieldCheck,
  ShoppingBag,
  Sliders,
  Sparkles,
  Target,
  TrendingUp,
  Users,
  Wallet,
  Workflow,
  Zap,
} from "lucide-react";
import PageMeta from "./Sections/PageMeta";
import RollingText from "./animations/RollingText";
import GradientCard from "./Cards/GradientCard";
import { TextSplitReveal, FadeUpReveal } from "./animations";
import process5StepsSvg from "../assets/our-process-5steps.svg?raw";

const benefitIcons = {
  Activity,
  Award,
  BarChart3,
  Brain,
  CheckCircle2,
  Cpu,
  Database,
  Eye,
  GitBranch,
  Globe,
  Layers,
  Lightbulb,
  Lock,
  MonitorSmartphone,
  RefreshCw,
  Rocket,
  Server,
  ShieldCheck,
  ShoppingBag,
  Sliders,
  Sparkles,
  Target,
  TrendingUp,
  Users,
  Wallet,
  Workflow,
  Zap,
};

export default function ServiceDetailTemplate({ page }) {
  const processRef = useRef(null);
  const [openFaq, setOpenFaq] = useState(0);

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
      { threshold: 0.14, rootMargin: "0px 0px -50px 0px" }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  // All current service pages use a 5-step process. A 6-step layout is
  // intentionally not bundled here until real 6-step service content exists.
  const benefitsLayout = page.benefits?.layout || "grid-4";
  const HeroBadgeIcon = benefitIcons[page.hero.badgeIcon] || ShieldCheck;

  const benefitsGridClass =
    benefitsLayout === "grid-2x2"
      ? "mx-auto grid max-w-[1040px] grid-cols-1 gap-6 md:grid-cols-2"
      : benefitsLayout === "grid-3"
      ? "mx-auto grid max-w-[1040px] grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
      : "mx-auto grid max-w-[1120px] grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4";

  return (
    <div className="uiux-page w-full overflow-hidden bg-white">
      <PageMeta
        title={page.metaTitle}
        description={page.metaDescription}
        canonicalPath={`/services/${page.slug}`}
      />

      {/* HERO SECTION */}
      <section className="uiux-hero relative isolate flex min-h-[680px] items-center overflow-hidden">
        <img
          src={page.hero.image}
          alt={page.hero.imageAlt}
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-[rgba(255,255,255,0.62)]" />
        <div className="site-container relative z-10 pt-6 pb-20 md:pt-8 md:pb-40">
          <div className="uiux-hero-content mx-auto max-w-[1100px] text-center text-black">
            <p className="uiux-hero-badge mb-8 inline-flex items-center gap-2.5 rounded-[8.8px] bg-[rgba(15,118,110,0.2)] px-5 py-2 font-['Inter'] text-[12px] font-bold text-[#0b4f4a]">
              <HeroBadgeIcon size={17} className="text-[#0b4f4a]" aria-hidden="true" />
              <span>{page.hero.badge}</span>
            </p>
            <TextSplitReveal
              as="h1"
              text={page.hero.title}
              split="words"
              trigger="load"
              delay={100}
              stagger={45}
              duration={480}
              className="mx-auto max-w-[1080px] text-[clamp(2.4rem,3.8vw,3.25rem)] leading-[1.12] tracking-[-0.03em] text-black"
            />
            <TextSplitReveal
              as="p"
              text={page.hero.subtitle}
              split="words"
              trigger="load"
              delay={220}
              stagger={16}
              duration={420}
              className="mx-auto mt-6 max-w-3xl font-['Inter'] text-[18px] leading-7 text-slate-700 md:text-[20px]"
            />
            <div className="uiux-hero-actions mt-6 flex flex-wrap justify-center gap-3">
              <Link
                to="/contact"
                className="uiux-primary-btn group inline-flex min-w-[260px] items-center justify-center gap-3 rounded-[12px] bg-[#0b4f4a] px-8 py-5 font-['Poppins'] text-[18px] font-semibold text-white"
              >
                <RollingText
                  text={page.hero.primaryCta}
                  hoverText={page.hero.primaryHover || "Start a project"}
                />
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
              <a
                href="#service-offers"
                className="inline-flex min-w-[220px] items-center justify-center rounded-[12px] border-2 border-[#0b4f4a] bg-white/45 px-8 py-5 font-['Poppins'] text-[18px] font-semibold text-[#0b4f4a] transition-colors hover:bg-[#0b4f4a] hover:text-white"
              >
                {page.hero.secondaryCta}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* WHAT WE OFFER */}
      <section id="service-offers" className="scroll-mt-24 bg-[#f7f8f8] py-16 md:py-20">
        <div className="site-container">
          <div className="mx-auto mb-12 max-w-5xl text-center">
            <FadeUpReveal
              as="p"
              trigger="viewport"
              duration={600}
              distance={24}
              className="inline-flex items-center gap-2.5 rounded-[8.8px] bg-[rgba(15,118,110,0.2)] px-5 py-2 font-['Inter'] text-[12px] font-bold text-[#0b4f4a]"
            >
              <ShieldCheck size={17} className="text-[#0b4f4a]" aria-hidden="true" />
              <span>{page.offers.badge || "What We Offer"}</span>
            </FadeUpReveal>
            <TextSplitReveal
              as="h2"
              text={page.offers.title}
              split="words"
              trigger="viewport"
              delay={150}
              stagger={85}
              duration={700}
              className="type-section-title mt-5 text-black"
            />
            <TextSplitReveal
              as="p"
              text={page.offers.subtitle}
              split="words"
              trigger="viewport"
              delay={550}
              stagger={28}
              duration={550}
              className="mx-auto mt-5 max-w-4xl font-['Inter'] text-slate-600"
            />
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
            {page.offers.items.map((item, index) => (
              <FadeUpReveal
                key={item.title}
                trigger="viewport"
                delay={index * 110}
                duration={650}
                distance={34}
                className="h-full"
              >
                <GradientCard
                  as="article"
                  className="uiux-service-card group flex h-full flex-col overflow-hidden rounded-[16px] p-3"
                >
                  <div className="overflow-hidden rounded-[12px]">
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-[1.05]"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-3 md:p-4">
                    <h3 className="font-['Manrope'] text-lg font-bold text-black">
                      {item.title}
                    </h3>
                    <p className="mt-3 flex-1 font-['Inter'] text-sm leading-6 text-slate-600">
                      {item.description}
                    </p>
                    <Link
                      to={`/contact?service=${encodeURIComponent(item.title)}`}
                      className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0B514B] px-4 py-3 font-['Inter'] text-sm font-semibold text-white transition-colors hover:bg-[#083a36]"
                    >
                      Read More
                      <ArrowRight size={16} aria-hidden="true" />
                    </Link>
                  </div>
                </GradientCard>
              </FadeUpReveal>
            ))}
          </div>
        </div>
      </section>

      {/* OPTIONAL PLATFORMS SECTION (Social Media Marketing / Paid Advertising) */}
      {page.platforms && (
        <section className="bg-[#f7f8fa] pb-16 pt-4 md:pb-20">
          <div className="site-container">
            <div className="mx-auto mb-12 max-w-5xl text-center">
              <FadeUpReveal
                as="p"
                trigger="viewport"
                duration={600}
                distance={24}
                className="inline-flex items-center gap-2.5 rounded-[8.8px] bg-[rgba(15,118,110,0.2)] px-5 py-2 font-['Inter'] text-[12px] font-bold text-[#0b4f4a]"
              >
                <ShieldCheck size={17} className="text-[#0b4f4a]" aria-hidden="true" />
                <span>{page.platforms.badge}</span>
              </FadeUpReveal>
              <TextSplitReveal
                as="h2"
                text={page.platforms.title}
                split="words"
                trigger="viewport"
                delay={150}
                stagger={85}
                duration={700}
                className="type-section-title mt-5 text-black"
              />
              <TextSplitReveal
                as="p"
                text={page.platforms.subtitle}
                split="words"
                trigger="viewport"
                delay={500}
                stagger={28}
                duration={550}
                className="mx-auto mt-5 max-w-4xl font-['Inter'] text-slate-600"
              />
            </div>

            <div className="mx-auto flex max-w-[1120px] flex-wrap justify-center gap-5">
              {page.platforms.items.map((platform, index) => (
                <FadeUpReveal
                  key={platform.title}
                  trigger="viewport"
                  delay={index * 90}
                  duration={650}
                  distance={30}
                  className="w-full sm:w-[calc(50%-0.625rem)] lg:w-[calc(25%-0.9375rem)]"
                >
                  <GradientCard className="section-stroke-card why-choose-stroke-card flex h-full min-h-[164px] flex-col items-center justify-center text-center">
                    <img
                      src={platform.icon}
                      alt={platform.title}
                      loading="lazy"
                      className="mb-3 h-10 w-10 object-contain"
                    />
                    <h3 className="mb-1.5 font-['Poppins'] text-[16px] font-semibold leading-tight text-black">
                      {platform.title}
                    </h3>
                    <p className="font-['Inter'] text-[12px] leading-[1.5] text-[#475569]">
                      {platform.description}
                    </p>
                  </GradientCard>
                </FadeUpReveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 5-STEP PROCESS SECTION */}
      <section className="uiux-process relative bg-white py-16 md:py-20">
        <div className="site-container">
          <div className="mx-auto mb-12 max-w-5xl text-center">
            <FadeUpReveal
              as="p"
              trigger="viewport"
              duration={600}
              distance={24}
              className="inline-flex items-center gap-2.5 rounded-[8.8px] bg-[rgba(15,118,110,0.2)] px-5 py-2 font-['Inter'] text-[12px] font-bold text-[#0b4f4a]"
            >
              <ShieldCheck size={17} className="text-[#0b4f4a]" aria-hidden="true" />
              <span>{page.process.badge}</span>
            </FadeUpReveal>
            <TextSplitReveal
              as="h2"
              text={page.process.title}
              split="words"
              trigger="viewport"
              delay={150}
              stagger={85}
              duration={700}
              className="type-section-title mt-5 text-black"
            />
            <TextSplitReveal
              as="p"
              text={page.process.subtitle}
              split="words"
              trigger="viewport"
              delay={500}
              stagger={28}
              duration={550}
              className="mx-auto mt-5 max-w-4xl font-['Inter'] text-slate-600"
            />
          </div>

          <div ref={processRef} className="uiux-process-grid uiux-process-grid--5 relative mx-auto">
            <div
              className="uiux-process-svg"
              aria-hidden="true"
              dangerouslySetInnerHTML={{ __html: process5StepsSvg }}
            />

            {page.process.steps.map((step, index) => (
              <div
                key={step.number}
                className={`uiux-process-card uiux-process-card-${index + 1}`}
                style={{ "--process-delay": `${index * 240}ms` }}
              >
                <span className="uiux-process-mobile-icon" aria-hidden="true">
                  {index === 0 ? (
                    <svg viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path
                        d="M18 12.165C19.5475 12.165 21.0316 12.7798 22.1258 13.874C23.2201 14.9683 23.8348 16.4524 23.8348 18C23.8348 19.5475 23.2201 21.0316 22.1258 22.1258C21.0316 23.2201 19.5475 23.8348 18 23.8348C16.4525 23.8348 14.9683 23.2201 13.8741 22.1258C12.7798 21.0316 12.1651 19.5475 12.1651 18C12.1651 16.4524 12.7798 14.9683 13.8741 13.874C14.9683 12.7798 16.4525 12.165 18 12.165ZM4.9444 19.4587H1.95403V16.5412H4.9444C5.60081 10.4584 10.4584 5.60081 16.5412 4.9444V1.95403H19.4587V4.9444C25.5415 5.60081 30.3991 10.4584 31.0555 16.5412H34.0459V19.4587H31.0555C30.3991 25.5415 25.5415 30.3991 19.4587 31.0555V34.0459H16.5412V31.0555C10.4584 30.3991 5.60081 25.5415 4.9444 19.4587ZM18 7.7889C15.2918 7.7889 12.6946 8.8647 10.7797 10.7797C8.8647 12.6946 7.7889 15.2918 7.7889 18C7.7889 20.7081 8.8647 23.3053 10.7797 25.2203C12.6946 27.1352 15.2918 28.211 18 28.211C20.7081 28.211 23.3053 27.1352 25.2203 25.2203C27.1352 23.3053 28.211 20.7081 28.211 18C28.211 15.2918 27.1352 12.6946 25.2203 10.7797C23.3053 8.8647 20.7081 7.7889 18 7.7889Z"
                        fill="#FFCC00"
                      />
                    </svg>
                  ) : index < page.process.steps.length - 1 ? (
                    <svg viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path
                        opacity="0.2"
                        d="M23.75 6.359C23.21 7.731 23.75 9.846 24.1 10.925C24.246 11.363 24.625 11.684 25.078 11.771C26.172 11.961 28.258 12.209 29.585 11.625C30.659 10.996 31.569 10.121 32.24 9.073C32.427 8.806 32.509 8.479 32.468 8.155C32.428 7.832 32.268 7.535 32.021 7.322L28.155 3.705C27.943 3.49 27.663 3.356 27.362 3.324C27.062 3.292 26.76 3.365 26.507 3.53C25.588 4.128 24.202 5.193 23.736 6.359"
                        fill="#FFCC00"
                      />
                      <path
                        d="M18.016 9.219C16.276 9.222 14.576 9.74 13.131 10.709C11.687 11.678 10.561 13.054 9.898 14.662C9.235 16.27 9.064 18.039 9.406 19.745C9.748 21.451 10.589 23.017 11.821 24.245C13.053 25.473 14.622 26.308 16.329 26.645C18.036 26.981 19.804 26.804 21.41 26.136C23.016 25.467 24.388 24.338 25.352 22.889C26.316 21.441 26.829 19.74 26.827 18"
                        stroke="#FFCC00"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M18.016 3.063C15.063 3.066 12.176 3.944 9.722 5.587C7.267 7.23 5.355 9.564 4.227 12.294C3.098 15.024 2.805 18.027 3.383 20.923C3.961 23.82 5.384 26.48 7.474 28.568C9.564 30.655 12.225 32.076 15.122 32.651C18.019 33.227 21.022 32.93 23.751 31.799C26.479 30.668 28.811 28.753 30.452 26.297C32.093 23.841 32.968 20.954 32.968 18"
                        stroke="#FFCC00"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M20.292 18C20.292 18.6 20.053 19.175 19.629 19.599C19.205 20.023 18.63 20.261 18.031 20.261C17.431 20.261 16.856 20.023 16.432 19.599C16.008 19.175 15.77 18.6 15.77 18C15.77 17.4 16.008 16.825 16.432 16.401C16.856 15.977 17.431 15.739 18.031 15.739C18.63 15.739 19.205 15.977 19.629 16.401C20.053 16.825 20.292 17.4 20.292 18Z"
                        fill="#FFCC00"
                        stroke="#FFCC00"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M24.362 11.655L19.781 16.25M23.749 6.359C23.311 7.483 23.589 9.073 23.895 10.211C24.07 10.852 24.157 11.173 24.478 11.465C24.799 11.757 25.149 11.801 25.806 11.873C26.944 12.019 28.519 12.107 29.584 11.611C30.284 11.305 30.97 10.648 31.524 10.006C32.166 9.233 32.487 8.854 32.458 8.27C32.428 7.687 32.02 7.308 31.174 6.52L28.913 4.405C28.169 3.705 27.79 3.355 27.25 3.34C26.71 3.325 26.375 3.588 25.66 4.128C24.887 4.726 24.07 5.513 23.749 6.359Z"
                        stroke="#FFCC00"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  ) : (
                    <svg viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path
                        d="M18.005 4.872C16.281 4.872 14.574 5.211 12.981 5.871C11.388 6.531 9.941 7.498 8.721 8.717C7.502 9.936 6.535 11.383 5.876 12.976C5.216 14.569 4.876 16.276 4.876 18C4.876 19.724 5.216 21.431 5.876 23.024C6.535 24.617 7.502 26.064 8.721 27.283C9.941 28.502 11.388 29.47 12.981 30.129C14.574 30.789 16.281 31.129 18.005 31.129C21.487 31.129 24.826 29.745 27.288 27.283C29.75 24.821 31.133 21.482 31.133 18C31.133 14.518 29.75 11.179 27.288 8.717C24.826 6.255 21.487 4.872 18.005 4.872ZM1.959 18C1.959 9.138 9.143 1.954 18.005 1.954C26.866 1.954 34.051 9.138 34.051 18C34.051 26.862 26.866 34.046 18.005 34.046C9.143 34.046 1.959 26.862 1.959 18Z"
                        fillRule="evenodd"
                        clipRule="evenodd"
                        fill="#FFCC00"
                      />
                      <path
                        d="M26.185 13.624L14.915 24.894L9.252 18.136L11.456 16.225L15.068 20.616L24.122 11.561L26.185 13.624Z"
                        fillRule="evenodd"
                        clipRule="evenodd"
                        fill="#FFCC00"
                      />
                    </svg>
                  )}
                </span>
                <GradientCard className="process-card flex h-full flex-col items-center justify-center text-center">
                  <span className="uiux-process-step-num mb-4 font-['Manrope'] text-[28.8px] font-bold leading-none text-[#0b4f4a]">
                    {step.number}
                  </span>
                  <h3 className="uiux-process-step-title mb-3 font-['Poppins'] text-[16px] font-semibold leading-tight text-black">
                    {step.title}
                  </h3>
                  <p className="uiux-process-step-desc max-w-[260.8px] font-['Inter'] text-[12px] leading-[1.5] text-[#475569]">
                    {step.description}
                  </p>
                </GradientCard>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* OPTIONAL CREATIVE SHOWCASE SECTION (Graphic Design) */}
      {page.showcase && (
        <section className="bg-white pb-16 pt-4 md:pb-20">
          <div className="site-container">
            <div className="mx-auto mb-12 max-w-5xl text-center">
              <FadeUpReveal
                as="p"
                trigger="viewport"
                duration={600}
                distance={24}
                className="inline-flex items-center gap-2.5 rounded-[8.8px] bg-[rgba(15,118,110,0.2)] px-5 py-2 font-['Inter'] text-[12px] font-bold text-[#0b4f4a]"
              >
                <ShieldCheck size={17} className="text-[#0b4f4a]" aria-hidden="true" />
                <span>{page.showcase.badge}</span>
              </FadeUpReveal>
              <TextSplitReveal
                as="h2"
                text={page.showcase.title}
                split="words"
                trigger="viewport"
                delay={150}
                stagger={85}
                duration={700}
                className="type-section-title mt-5 text-black"
              />
              <TextSplitReveal
                as="p"
                text={page.showcase.subtitle}
                split="words"
                trigger="viewport"
                delay={500}
                stagger={28}
                duration={550}
                className="mx-auto mt-5 max-w-4xl font-['Inter'] text-slate-600"
              />
            </div>

            <FadeUpReveal trigger="viewport" delay={200} duration={650} distance={28}>
              <div className="grid grid-cols-1 gap-5 lg:h-[600px] lg:grid-cols-2">
                <div className="min-h-[300px] rounded-[16px] bg-[#d9d9d9] lg:h-full" />
                <div className="flex flex-col gap-4 lg:h-full">
                  <div className="min-h-[160px] rounded-[16px] bg-[#d9d9d9] lg:flex-[344]" />
                  <div className="grid grid-cols-2 gap-4 lg:flex-[298]">
                    <div className="min-h-[140px] rounded-[16px] bg-[#d9d9d9]" />
                    <div className="min-h-[140px] rounded-[16px] bg-[#d9d9d9]" />
                  </div>
                  <div className="min-h-[130px] rounded-[16px] bg-[#d9d9d9] lg:flex-[230]" />
                </div>
              </div>
            </FadeUpReveal>
          </div>
        </section>
      )}

      {/* WHY CHOOSE / BENEFITS SECTION */}
      {page.benefits && (
      <section className="bg-[#f7f8fa] py-16 md:py-20">
        <div className="site-container">
          <div className="mx-auto mb-12 max-w-4xl text-center">
            <FadeUpReveal
              as="p"
              trigger="viewport"
              duration={600}
              distance={24}
              className="inline-flex items-center gap-2 rounded-[8.8px] bg-[rgba(15,118,110,0.2)] px-4 py-1.5 font-['Inter'] text-[12px] font-bold text-[#0b4f4a]"
            >
              <ShieldCheck size={16} className="text-[#0b4f4a]" aria-hidden="true" />
              <span>{page.benefits.badge}</span>
            </FadeUpReveal>
            <TextSplitReveal
              as="h2"
              text={page.benefits.title}
              split="words"
              trigger="viewport"
              delay={150}
              stagger={85}
              duration={700}
              className="type-section-title mt-4 font-['Manrope'] font-bold text-black"
            />
            <TextSplitReveal
              as="p"
              text={page.benefits.subtitle}
              split="words"
              trigger="viewport"
              delay={550}
              stagger={24}
              duration={550}
              className="mx-auto mt-4 max-w-4xl font-['Inter'] text-slate-600"
            />
          </div>

          <div className={benefitsGridClass}>
            {page.benefits.items.map((benefit, index) => {
              const Icon = benefitIcons[benefit.icon] || Sparkles;
              return (
                <FadeUpReveal
                  key={benefit.title}
                  trigger="viewport"
                  delay={index * 110}
                  duration={650}
                  distance={34}
                  className="h-full"
                >
                  <GradientCard className="section-stroke-card why-choose-stroke-card flex h-full flex-col items-center justify-center text-center transition-all">
                    <div className="mb-3 flex h-8 items-center justify-center text-[#0b4f4a]">
                      <Icon size={28} strokeWidth={1.8} aria-hidden="true" />
                    </div>
                    <h3 className="mb-2 font-['Poppins'] text-[16px] font-semibold leading-tight text-black">
                      {benefit.title}
                    </h3>
                    <p
                      className={`${
                        benefitsLayout === "grid-2x2"
                          ? "max-w-[390px]"
                          : benefitsLayout === "grid-3"
                          ? "max-w-[270px]"
                          : "max-w-[240px]"
                      } font-['Inter'] text-[12px] leading-[1.5] text-[#475569]`}
                    >
                      {benefit.text}
                    </p>
                  </GradientCard>
                </FadeUpReveal>
              );
            })}
          </div>
        </div>
      </section>
      )}

      {/* FAQ SECTION */}
      {Array.isArray(page.faqs) && page.faqs.length > 0 && (
      <section className="bg-[#f7f8fa] pb-16 pt-4 md:pb-20">
        <div className="mx-auto max-w-[1040px] px-6 sm:px-10">
          <div className="mb-12 flex flex-col items-center text-center">
            <FadeUpReveal
              as="p"
              trigger="viewport"
              duration={600}
              distance={24}
              className="mb-4 inline-flex items-center gap-2 rounded-[8.8px] bg-[rgba(15,118,110,0.2)] px-5 py-2 font-['Inter'] text-[12px] font-bold text-[#0b4f4a]"
            >
              <ShieldCheck size={16} className="text-[#0b4f4a]" aria-hidden="true" />
              <span>FAQ</span>
            </FadeUpReveal>
            <TextSplitReveal
              as="h2"
              text="Frequently Asked Questions"
              split="words"
              trigger="viewport"
              delay={150}
              stagger={85}
              duration={700}
              className="type-section-title font-['Manrope'] font-bold text-black"
            />
            <TextSplitReveal
              as="p"
              text="Everything you need to know about AI KNOTS"
              split="words"
              trigger="viewport"
              delay={450}
              stagger={28}
              duration={550}
              className="mt-3 font-['Inter'] text-slate-600"
            />
          </div>

          <FadeUpReveal trigger="viewport" delay={200} duration={650} distance={24}>
            <div className="flex flex-col divide-y divide-slate-200/70">
              {page.faqs.map((faq, index) => {
                const isOpen = openFaq === index;
                return (
                  <div key={faq.q} className="py-5">
                    <button
                      id={`service-faq-button-${index}`}
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? -1 : index)}
                      aria-expanded={isOpen}
                      aria-controls={`service-faq-panel-${index}`}
                      className="flex w-full items-center justify-between gap-6 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0b4f4a]"
                    >
                      <span className="font-['Poppins'] text-[16px] font-semibold text-black sm:text-[18px]">
                        {faq.q}
                      </span>
                      <span
                        className={`flex h-[30px] w-[30px] shrink-0 items-center justify-center rounded-full transition-colors ${
                          isOpen ? "bg-[#d01424] text-white" : "bg-[#c5dbdb] text-black"
                        }`}
                      >
                        {isOpen ? (
                          <Minus size={15} strokeWidth={2.5} aria-hidden="true" />
                        ) : (
                          <Plus size={15} strokeWidth={2.5} aria-hidden="true" />
                        )}
                      </span>
                    </button>
                    {isOpen && (
                      <div
                        id={`service-faq-panel-${index}`}
                        role="region"
                        aria-labelledby={`service-faq-button-${index}`}
                        className="pr-10 pt-3 font-['Inter'] text-[14px] leading-[1.65] text-[#475569]"
                      >
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </FadeUpReveal>
        </div>
      </section>
      )}

      {/* BOTTOM CTA BANNER */}
      {page.cta && (
      <section className="w-full bg-[#c9dede] py-16 text-black md:py-20">
        <div className="site-container flex flex-col items-center text-center">
          <FadeUpReveal
            as="div"
            trigger="viewport"
            duration={600}
            distance={24}
            className="mb-4 inline-flex items-center gap-2 rounded-[8.8px] bg-[rgba(15,118,110,0.2)] px-5 py-2 font-['Inter'] text-[12px] font-bold text-[#0b4f4a]"
          >
            <ShieldCheck size={16.2} aria-hidden="true" />
            <span>{page.cta.badge}</span>
          </FadeUpReveal>
          <TextSplitReveal
            as="h2"
            text={page.cta.title}
            split="words"
            trigger="viewport"
            delay={150}
            stagger={85}
            duration={700}
            className="type-section-title mb-5 max-w-6xl font-['Manrope'] font-bold leading-tight text-black"
          />
          <TextSplitReveal
            as="p"
            text={page.cta.subtitle}
            split="words"
            trigger="viewport"
            delay={650}
            stagger={28}
            duration={550}
            className="type-lead mb-10 max-w-4xl font-['Inter'] font-normal text-gray-700"
          />
          <FadeUpReveal trigger="viewport" delay={950} duration={650} distance={24}>
            <Link
              to="/contact"
              className="uiux-primary-btn group inline-flex items-center gap-3 rounded-[17.6px] bg-[#0b4f4a] px-10 py-5 font-['Poppins'] text-xl font-semibold text-white shadow-lg"
            >
              <RollingText
                text={page.cta.button}
                hoverText={page.cta.buttonHover || "Let's talk"}
              />
              <ArrowRight size={17.5} aria-hidden="true" />
            </Link>
          </FadeUpReveal>
        </div>
      </section>
      )}
    </div>
  );
}
