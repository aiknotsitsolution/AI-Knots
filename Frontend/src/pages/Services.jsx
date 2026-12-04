import React, { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  ArrowRight,
  Code2,
  Headphones,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Workflow,
} from "lucide-react";
import PageMeta from "../components/PageMeta";
import { PageIntro } from "../components/PageSections";
import Reveal from "../components/Reveal";
import RollingText from "../components/RollingText";
import GradientCard from "../components/Home/GradientCard";
import { services } from "../data/services";

const iconMap = {
  Workflow,
  Code2,
  ShieldCheck,
  Headphones,
  TrendingUp,
  Sparkles,
};

export default function Services() {
  const location = useLocation();

  useEffect(() => {
    const serviceId = location.hash.slice(1);
    if (!serviceId) return undefined;

    const frame = window.requestAnimationFrame(() => {
      document.getElementById(serviceId)?.scrollIntoView({ behavior: "smooth" });
    });

    return () => window.cancelAnimationFrame(frame);
  }, [location.hash]);

  return (
    <div className="w-full bg-[#f6f7f9]">
      <PageMeta
        title="Services"
        description="Explore AI Knots IT services: Flow Management System, custom software development, testing and QA, L2 product support, digital marketing and SEO, and AI automation."
      />

      <PageIntro
        eyebrow="OUR EXPERTISE"
        title="Services built around how your business actually works"
        description="From day-to-day operations to product engineering and growth, we bring the right mix of strategy, delivery, and support to every engagement."
        Icon={ShieldCheck}
      >
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/contact"
            className="group inline-flex items-center gap-2 rounded-[18px] bg-[#0b4f4a] px-7 py-3.5 font-['Poppins'] font-semibold text-white shadow-md transition-all hover:-translate-y-0.5 hover:bg-[#083a36]"
          >
            <RollingText text="Talk to our team" hoverText="Start a project" />
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
          <a
            href="#service-list"
            className="inline-flex items-center gap-2 rounded-[18px] border-2 border-[#0b4f4a] px-7 py-3.5 font-['Poppins'] font-semibold text-[#0b4f4a] transition-colors hover:bg-[#0b4f4a]/5"
          >
            Browse services
          </a>
        </div>
      </PageIntro>

      <section id="service-list" className="w-full scroll-mt-24 py-16 md:py-20">
        <div className="site-container">
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
            {services.map((service, index) => {
              const Icon = iconMap[service.icon] || Sparkles;

              return (
                <div id={service.slug} key={service.slug} className="scroll-mt-32">
                  <Reveal delay={index * 60}>
                    <GradientCard className="flex h-full min-h-0 flex-col p-5 md:p-6">
                      <div className="block overflow-hidden rounded-[14px] bg-slate-200">
                        <img
                          src={service.image}
                          alt={service.title}
                          loading="lazy"
                          className="aspect-[1.8] w-full object-cover"
                        />
                      </div>

                      <div className="mt-5 flex items-start gap-3">
                        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#c9e1de] text-[#0b4f4a]">
                          <Icon size={22} aria-hidden="true" />
                        </span>
                        <div>
                          <p className="font-['Inter'] text-xs font-bold uppercase tracking-[0.16em] text-[#0b4f4a]">
                            {service.order}
                          </p>
                          <h2 className="mt-1 font-['Manrope'] font-bold text-lg text-black md:text-xl">
                            {service.title}
                          </h2>
                        </div>
                      </div>

                      <p className="mt-3 font-['Inter'] text-sm leading-relaxed text-[#404040]">
                        {service.summary}
                      </p>

                      <Link
                        to="/contact"
                        className="mt-5 inline-flex items-center gap-2 self-start rounded-xl bg-[#0b4f4a] px-5 py-2.5 font-['Inter'] text-sm font-semibold text-white transition-colors hover:bg-[#083c38]"
                      >
                        Discuss this service
                        <ArrowRight size={16} aria-hidden="true" />
                      </Link>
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
