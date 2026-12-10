import React, { useEffect, useMemo, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { LayoutGroup, motion, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  Brain,
  Cloud,
  Code2,
  Database,
  Figma,
  Globe,
  MapPin,
  Megaphone,
  Palette,
  PenTool,
  Search,
  Share2,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Sparkles,
} from "lucide-react";
import PageMeta from "../../components/Sections/PageMeta";
import Reveal from "../../components/animations/Reveal";
import RollingText from "../../components/animations/RollingText";
import { TextSplitReveal } from "../../components/animations";
import GradientCard from "../../components/Cards/GradientCard";
import { servicesMegaMenu } from "../../data/navigationData";
import { servicePages } from "../../data/servicePages";
import servicesPageContent from "../../data/pages/services.json";

const iconMap = {
  Figma,
  Globe,
  Palette,
  Code2,
  Smartphone,
  ShoppingBag,
  Database,
  Cloud,
  Brain,
  Search,
  Share2,
  Megaphone,
  PenTool,
  MapPin,
  Sparkles,
};

const TITLE_OVERRIDES = {
  "Ui/Ux Design": "UI/UX Design",
  "Ai & Machine Learning": "AI & Machine Learning",
};

const UI_UX_OVERVIEW = {
  image: "/images/ui-ux-design/hero-uiux-workshop-free.webp",
  imageAlt: "People collaborating over mobile app wireframes and sticky notes",
  summary:
    "We create intuitive, visually engaging, and user-focused digital experiences that help businesses connect seamlessly with their audiences.",
};

export default function Services() {
  const location = useLocation();
  const [activeCategory, setActiveCategory] = useState("All");
  const reduceMotion = useReducedMotion();

  const { categories, catalog } = useMemo(() => {
    const pageBySlug = new Map(servicePages.map((page) => [page.slug, page]));
    let counter = 0;

    const items = servicesMegaMenu.flatMap((group) =>
      group.items.map((item) => {
        counter += 1;
        const slug = item.path.replace(/^\/services\//, "");
        const detail = pageBySlug.get(slug);
        const isUiUx = slug === "ui-ux-design";

        return {
          slug,
          path: item.path,
          order: String(counter).padStart(2, "0"),
          category: group.heading,
          title: TITLE_OVERRIDES[item.label] || item.label,
          icon: item.icon,
          image: detail?.hero?.image || (isUiUx ? UI_UX_OVERVIEW.image : "/images/services/services-hero.webp"),
          imageAlt:
            detail?.hero?.imageAlt || (isUiUx ? UI_UX_OVERVIEW.imageAlt : `${item.label} service overview`),
          summary: detail?.metaDescription || detail?.hero?.subtitle || UI_UX_OVERVIEW.summary,
        };
      })
    );

    const categoryTabs = [
      { key: "All", label: "All Services", count: items.length },
      ...servicesMegaMenu.map((group) => ({
        key: group.heading,
        label: group.heading,
        count: group.items.length,
      })),
    ];

    return { categories: categoryTabs, catalog: items };
  }, []);

  const visibleServices = useMemo(() => {
    if (activeCategory === "All") return catalog;
    return catalog.filter((service) => service.category === activeCategory);
  }, [activeCategory, catalog]);

  useEffect(() => {
    const serviceId = location.hash.slice(1);
    if (!serviceId) return undefined;

    setActiveCategory("All");
    const frame = window.requestAnimationFrame(() => {
      document.getElementById(serviceId)?.scrollIntoView({ behavior: "smooth" });
    });

    return () => window.cancelAnimationFrame(frame);
  }, [location.hash]);

  return (
    <div className="w-full bg-[#f6f7f9]">
      <PageMeta
        title={servicesPageContent.meta.title}
        description={servicesPageContent.meta.description}
      />

      {/* HERO SECTION */}
      <section className="uiux-hero relative isolate flex min-h-[560px] items-center overflow-hidden md:min-h-[620px]">
        <img
          src={servicesPageContent.hero.image}
          alt={servicesPageContent.hero.imageAlt}
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div
          className="absolute inset-0 bg-[rgba(255,255,255,0.74)] backdrop-blur-[1px]"
          aria-hidden="true"
        />
        <div className="site-container relative z-10 py-16 md:py-24">
          <div className="mx-auto max-w-[1060px] text-center text-black">
            <p className="uiux-hero-badge mb-7 inline-flex items-center gap-2.5 rounded-[8.8px] bg-[rgba(15,118,110,0.2)] px-5 py-2 font-['Inter'] text-[12px] font-bold uppercase tracking-[0.08em] text-[#0b4f4a]">
              <ShieldCheck size={17} className="text-[#0b4f4a]" aria-hidden="true" />
              <span>{servicesPageContent.hero.badge}</span>
            </p>
            <TextSplitReveal
              as="h1"
              text={servicesPageContent.hero.title}
              split="words"
              trigger="load"
              delay={100}
              stagger={45}
              duration={480}
              className="mx-auto max-w-[980px] font-['Manrope'] text-[clamp(2.25rem,3.8vw,3.25rem)] font-bold leading-[1.12] tracking-[-0.03em] text-black"
            />
            <TextSplitReveal
              as="p"
              text={servicesPageContent.hero.subtitle}
              split="words"
              trigger="load"
              delay={220}
              stagger={16}
              duration={420}
              className="mx-auto mt-6 max-w-3xl font-['Inter'] text-[18px] leading-7 text-slate-700 md:text-[20px]"
            />
            <div className="uiux-hero-actions mt-8 flex flex-wrap items-center justify-center gap-3">
              <Link
                to={servicesPageContent.hero.primaryCtaTo}
                className="group inline-flex items-center gap-2 rounded-[18px] bg-[#0b4f4a] px-7 py-3.5 font-['Poppins'] font-semibold text-white shadow-md transition-all hover:-translate-y-0.5 hover:bg-[#083a36]"
              >
                <RollingText
                  text={servicesPageContent.hero.primaryCtaLabel}
                  hoverText={servicesPageContent.hero.primaryCtaHoverLabel}
                />
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
              <a
                href="#service-list"
                className="inline-flex items-center gap-2 rounded-[18px] border-2 border-[#0b4f4a] bg-white/55 px-7 py-3.5 font-['Poppins'] font-semibold text-[#0b4f4a] transition-colors hover:bg-[#0b4f4a] hover:text-white"
              >
                {servicesPageContent.hero.secondaryCtaLabel}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICE DIRECTORY */}
      <section id="service-list" className="w-full scroll-mt-24 py-16 md:py-20">
        <div className="site-container">
          <div className="mb-10 flex flex-col items-center justify-between gap-6 text-center md:flex-row md:text-left">
            <div>
              <p className="font-['Inter'] text-xs font-bold uppercase tracking-[0.18em] text-[#0b4f4a]">
                EXPLORE CAPABILITIES
              </p>
              <h2 className="mt-2 font-['Manrope'] text-2xl font-bold text-black md:text-3xl">
                Complete Digital, Engineering &amp; Growth Services
              </h2>
            </div>

            <LayoutGroup id="services-filter-pills">
              <div
                className="flex flex-wrap items-center justify-center gap-2"
                role="group"
                aria-label="Filter services by category"
              >
                {categories.map((cat) => {
                  const isActive = activeCategory === cat.key;
                  return (
                    <button
                      key={cat.key}
                      type="button"
                      onClick={() => setActiveCategory(cat.key)}
                      aria-pressed={isActive}
                      className={`relative inline-flex cursor-pointer items-center gap-2 rounded-full px-4 py-2 font-['Inter'] text-sm font-semibold transition-colors ${
                        isActive
                          ? "text-white"
                          : "border border-slate-300 bg-white text-slate-700 hover:border-[#0b4f4a] hover:text-[#0b4f4a]"
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          aria-hidden="true"
                          layoutId="services-filter-pill"
                          transition={
                            reduceMotion
                              ? { duration: 0 }
                              : { type: "spring", stiffness: 400, damping: 32 }
                          }
                          className="absolute inset-0 rounded-full bg-[#0b4f4a] shadow-sm"
                        />
                      )}
                      <span className="relative z-10">{cat.label}</span>
                      <span
                        className={`relative z-10 rounded-full px-2 py-0.5 text-xs ${
                          isActive ? "bg-white/20 text-white" : "bg-slate-100 text-slate-600"
                        }`}
                      >
                        {cat.count}
                      </span>
                    </button>
                  );
                })}
              </div>
            </LayoutGroup>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
            {visibleServices.map((service, index) => {
              const Icon = iconMap[service.icon] || Sparkles;

              return (
                <div id={service.slug} key={service.slug} className="scroll-mt-32">
                  <Reveal delay={Math.min(index, 5) * 60}>
                    <GradientCard className="group/card flex h-full min-h-0 flex-col p-5 md:p-6">
                      <Link
                        to={service.path}
                        className="block overflow-hidden rounded-[14px] bg-slate-200"
                      >
                        <img
                          src={service.image}
                          alt={service.imageAlt}
                          loading="lazy"
                          className="aspect-[1.8] w-full object-cover transition-transform duration-300 group-hover/card:scale-[1.03]"
                        />
                      </Link>

                      <div className="mt-5 flex items-start gap-3">
                        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#c9e1de] text-[#0b4f4a]">
                          <Icon size={22} aria-hidden="true" />
                        </span>
                        <div>
                          <p className="font-['Inter'] text-xs font-bold uppercase tracking-[0.14em] text-[#0b4f4a]">
                            {service.order} &bull; {service.category}
                          </p>
                          <h3 className="mt-1 font-['Manrope'] text-lg font-bold text-black md:text-xl">
                            <Link
                              to={service.path}
                              className="transition-colors hover:text-[#0b4f4a]"
                            >
                              {service.title}
                            </Link>
                          </h3>
                        </div>
                      </div>

                      <p className="mt-3 flex-1 font-['Inter'] text-sm leading-relaxed text-[#404040]">
                        {service.summary}
                      </p>

                      <div className="mt-5 flex flex-wrap items-center gap-2.5">
                        <Link
                          to={service.path}
                          className="inline-flex items-center gap-2 rounded-xl bg-[#0b4f4a] px-4 py-2.5 font-['Inter'] text-sm font-semibold text-white transition-colors hover:bg-[#083c38]"
                        >
                          Explore service
                          <ArrowRight size={16} aria-hidden="true" />
                        </Link>
                        <Link
                          to="/contact"
                          className="inline-flex items-center rounded-xl border border-[#0b4f4a]/25 px-4 py-2.5 font-['Inter'] text-sm font-semibold text-[#0b4f4a] transition-colors hover:bg-[#0b4f4a]/5"
                        >
                          Discuss project
                        </Link>
                      </div>
                    </GradientCard>
                  </Reveal>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="w-full bg-white py-16 md:py-20">
        <div className="site-container grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
          <Reveal>
            <p className="mb-3 font-['Inter'] text-sm font-bold uppercase tracking-[0.18em] text-[#0b4f4a]">
              One partner, end to end
            </p>
            <h2 className="type-section-title mb-5 font-['Manrope'] font-bold text-black">
              Strategy, delivery, and support without handoff gaps.
            </h2>
            <p className="font-['Inter'] text-base leading-relaxed text-slate-600 md:text-lg">
              Many teams end up coordinating a strategy consultant, a build
              vendor, a QA partner, and a support desk. We keep those
              conversations connected so decisions, code, and customer context
              do not get lost between suppliers.
            </p>
          </Reveal>

          <Reveal delay={100}>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {[
                {
                  title: "Senior-led delivery",
                  text: "The people who plan the work stay close to the work.",
                },
                {
                  title: "Clear communication",
                  text: "Short updates, visible priorities, and no surprise scope.",
                },
                {
                  title: "Maintainable systems",
                  text: "Documented decisions and code your team can own.",
                },
                {
                  title: "Long-term thinking",
                  text: "Support and improvement are part of the plan from day one.",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-slate-200 bg-[#f8fafc] p-5"
                >
                  <h3 className="mb-2 font-['Manrope'] font-bold text-base text-black">
                    {item.title}
                  </h3>
                  <p className="font-['Inter'] text-sm leading-relaxed text-slate-600">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="w-full bg-[#cbdedc] py-12 md:py-16">
        <div className="site-container flex flex-col items-center text-center">
          <h2 className="type-section-title mb-4 max-w-4xl font-['Manrope'] font-bold leading-tight">
            Not sure which service is the right starting point?
          </h2>
          <p className="type-lead mb-8 max-w-3xl font-['Inter'] text-gray-700">
            Tell us what is slowing your team down. We will help you choose the
            smallest useful engagement, not the biggest possible one.
          </p>
          <Link
            to="/contact"
            className="group inline-flex items-center gap-3 rounded-[22px] bg-[#0b4f4a] px-9 py-4 font-['Poppins'] font-semibold text-white shadow-lg transition-all hover:-translate-y-0.5 hover:bg-[#083a36]"
          >
            <RollingText text="Start a conversation" hoverText="Let's talk" />
            <ArrowRight size={19} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}
