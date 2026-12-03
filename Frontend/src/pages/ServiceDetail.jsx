import React from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  ChevronDown,
  Workflow,
  Code2,
  ShieldCheck,
  Headphones,
  TrendingUp,
  Sparkles,
  GitBranch,
  ListTodo,
  ChartLine,
  Plug,
  History,
  Timer,
  UserCheck,
  ListChecks,
  Eye,
  Users,
  ShoppingCart,
  Ticket,
  FileCheck,
  Blocks,
  Expand,
  BookOpen,
  Puzzle,
  Wallet,
  KeyRound,
  AppWindow,
  SlidersHorizontal,
  RefreshCw,
  Rocket,
  ClipboardCheck,
  MousePointerClick,
  TestTube,
  Gauge,
  Bug,
  Zap,
  LifeBuoy,
  Repeat,
  FlaskConical,
  Link2,
  Activity,
  Wrench,
  Headset,
  CalendarCheck,
  Smile,
  Monitor,
  Inbox,
  GraduationCap,
  Search,
  FileText,
  Megaphone,
  Target,
  ChartNoAxesCombined,
  Star,
  Filter,
  Calculator,
  Award,
  Briefcase,
  Store,
  MapPinned,
  FileSearch,
  Bot,
  Database,
  BookOpenText,
  Mail,
  Split,
  Table2,
} from "lucide-react";
import PageMeta from "../components/PageMeta";
import Reveal from "../components/Reveal";
import RollingText from "../components/RollingText";
import GradientCard from "../components/Home/GradientCard";
import ProcessCard from "../components/Home/ProcessCard";
import { services } from "../data/services";

/**
 * Every icon name that appears in src/data/services.js is registered here so
 * each capability, benefit and use case renders a symbol matching its meaning.
 * Unknown names fall back to the service's own icon rather than a generic mark.
 */
const iconMap = {
  Workflow,
  Code2,
  ShieldCheck,
  Headphones,
  TrendingUp,
  Sparkles,
  GitBranch,
  ListTodo,
  ChartLine,
  Plug,
  History,
  Timer,
  UserCheck,
  ListChecks,
  Eye,
  Users,
  ShoppingCart,
  Ticket,
  FileCheck,
  Blocks,
  Expand,
  BookOpen,
  Puzzle,
  Wallet,
  KeyRound,
  AppWindow,
  SlidersHorizontal,
  RefreshCw,
  Rocket,
  ClipboardCheck,
  MousePointerClick,
  TestTube,
  Gauge,
  Bug,
  Zap,
  LifeBuoy,
  Repeat,
  FlaskConical,
  Link2,
  Activity,
  Wrench,
  Headset,
  CalendarCheck,
  Smile,
  Monitor,
  Inbox,
  GraduationCap,
  Search,
  FileText,
  Megaphone,
  Target,
  ChartNoAxesCombined,
  Star,
  Filter,
  Calculator,
  Award,
  Briefcase,
  Store,
  MapPinned,
  FileSearch,
  Bot,
  Database,
  BookOpenText,
  Mail,
  Split,
  Table2,
};

const resolveIcon = (name, fallback) => iconMap[name] || fallback;

export default function ServiceDetail({ service }) {
  const ServiceIcon = iconMap[service.icon] || Sparkles;
  const related = services
    .filter((item) => item.slug !== service.slug)
    .slice(0, 3);

  return (
    <div className="w-full bg-white">
      <PageMeta
        title={service.metaTitle || service.title}
        description={service.metaDescription || service.summary}
      />

      {/* SERVICE HERO */}
      <section className="w-full border-b border-slate-200 bg-[#f8fafc]">
        <div className="site-container grid grid-cols-1 items-center gap-10 py-14 md:py-20 lg:grid-cols-2 lg:gap-14">
          <Reveal>
            <Link
              to="/services"
              className="mb-6 inline-flex items-center gap-2 font-['Inter'] text-sm font-semibold text-[#0b4f4a] transition-colors hover:text-[#083a36]"
            >
              <ArrowLeft size={16} aria-hidden="true" />
              All services
            </Link>

            <h1 className="mb-4 font-['Manrope'] font-bold text-black">
              {service.title}
            </h1>

            <p className="mb-8 max-w-xl font-['Inter'] text-lg leading-relaxed text-[#475569] md:text-[21px]">
              {service.tagline}
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                to="/contact"
                className="group inline-flex items-center gap-2 rounded-[18px] bg-[#0b4f4a] px-7 py-3.5 font-['Poppins'] font-semibold text-white shadow-md transition-all hover:-translate-y-0.5 hover:bg-[#083a36]"
              >
                <RollingText
                  text="Discuss your project"
                  hoverText="Start a project"
                />
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
              <a
                href="#capabilities"
                className="inline-flex items-center gap-2 rounded-[18px] border-2 border-[#0b4f4a] px-7 py-3.5 font-['Poppins'] font-semibold text-[#0b4f4a] transition-colors hover:bg-[#0b4f4a]/5"
              >
                View capabilities
              </a>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="overflow-hidden rounded-[24px] border border-slate-200 bg-slate-200 shadow-[0px_16px_40px_rgba(11,79,74,0.12)]">
              <img
                src={service.image}
                alt={service.imageAlt || service.title}
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="w-full py-16 md:py-20">
        <div className="site-container grid grid-cols-1 gap-10 lg:grid-cols-[1.25fr_0.75fr] lg:gap-16">
          <Reveal>
            <p className="mb-3 font-['Inter'] text-sm font-bold uppercase tracking-[0.18em] text-[#0b4f4a]">
              The opportunity
            </p>
            <h2 className="type-section-title mb-6 font-['Manrope'] font-bold text-black">
              What this service changes for your business
            </h2>
            <div className="space-y-4 font-['Inter'] text-base leading-relaxed text-slate-700 md:text-lg">
              {service.intro.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="rounded-[24px] border border-[#0b4f4a]/15 bg-[#f0f7f6] p-7 md:p-8">
              <h3 className="mb-4 font-['Manrope'] font-bold text-xl text-[#0b4f4a]">
                What you can expect
              </h3>
              <ul className="space-y-4">
                {service.outcomes.map((outcome) => (
                  <li key={outcome} className="flex items-start gap-3">
                    <CheckCircle2
                      size={20}
                      className="mt-0.5 shrink-0 text-[#0b4f4a]"
                      aria-hidden="true"
                    />
                    <p className="font-['Inter'] text-sm leading-relaxed text-slate-700">
                      {outcome}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* KEY FEATURES */}
      <section id="capabilities" className="w-full scroll-mt-24 bg-[#f6f7f9] py-16 md:py-20">
        <div className="site-container">
          <Reveal className="mx-auto mb-10 max-w-3xl text-center">
            <p className="mb-3 font-['Inter'] text-sm font-bold uppercase tracking-[0.18em] text-[#0b4f4a]">
              Key capabilities
            </p>
            <h2 className="type-section-title font-['Manrope'] font-bold text-black">
              What is included
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {service.features.map((feature, index) => {
              const FeatureIcon = resolveIcon(feature.icon, ServiceIcon);

              return (
                <Reveal key={feature.title} delay={index * 60}>
                  <GradientCard className="flex h-full min-h-[180px] flex-col p-7">
                    <span className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-[#c9e1de] text-[#0b4f4a]">
                      <FeatureIcon size={22} aria-hidden="true" />
                    </span>
                    <h3 className="mb-2 font-['Manrope'] font-bold text-lg text-black">
                      {feature.title}
                    </h3>
                    <p className="font-['Inter'] text-sm leading-relaxed text-slate-600">
                      {feature.description}
                    </p>
                  </GradientCard>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* PROBLEMS SOLVED */}
      <section className="w-full bg-[#0b4f4a] py-16 text-white md:py-20">
        <div className="site-container grid grid-cols-1 gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <Reveal>
            <p className="mb-3 font-['Inter'] text-sm font-bold uppercase tracking-[0.18em] text-[#b8ded9]">
              Problems we solve
            </p>
            <h2 className="type-section-title mb-4 font-['Manrope'] font-bold">
              Where teams usually get stuck
            </h2>
            <p className="font-['Inter'] text-base leading-relaxed text-white/75">
              These are the recurring issues we hear before an engagement starts.
              If more than one sounds familiar, a focused discovery session is the
              right next step.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {service.problems.map((problem, index) => (
              <Reveal key={problem} delay={index * 60}>
                <div className="flex h-full items-start gap-3 rounded-2xl border border-white/15 bg-white/5 p-5">
                  <AlertCircle
                    size={20}
                    className="mt-0.5 shrink-0 text-[#b8ded9]"
                    aria-hidden="true"
                  />
                  <p className="font-['Inter'] text-sm leading-relaxed text-white/85">
                    {problem}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="w-full py-16 md:py-20">
        <div className="site-container">
          <Reveal className="mx-auto mb-10 max-w-3xl text-center">
            <p className="mb-3 font-['Inter'] text-sm font-bold uppercase tracking-[0.18em] text-[#0b4f4a]">
              Business benefits
            </p>
            <h2 className="type-section-title font-['Manrope'] font-bold text-black">
              Why teams choose this approach
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {service.benefits.map((benefit, index) => {
              const BenefitIcon = resolveIcon(benefit.icon, ServiceIcon);

              return (
                <Reveal key={benefit.title} delay={index * 70}>
                  <div className="h-full rounded-[22px] border border-slate-200 bg-white p-6 shadow-sm">
                    <BenefitIcon
                      size={26}
                      className="mb-4 text-[#0b4f4a]"
                      aria-hidden="true"
                    />
                    <h3 className="mb-2 font-['Manrope'] font-bold text-lg text-black">
                      {benefit.title}
                    </h3>
                    <p className="font-['Inter'] text-sm leading-relaxed text-slate-600">
                      {benefit.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* USE CASES */}
      <section className="w-full bg-[#f6f7f9] py-16 md:py-20">
        <div className="site-container">
          <Reveal className="mx-auto mb-10 max-w-3xl text-center">
            <p className="mb-3 font-['Inter'] text-sm font-bold uppercase tracking-[0.18em] text-[#0b4f4a]">
              Where it fits
            </p>
            <h2 className="type-section-title font-['Manrope'] font-bold text-black">
              Who benefits most
            </h2>
            <p className="mt-4 font-['Inter'] text-base leading-relaxed text-slate-600">
              Situations where this service tends to make the clearest difference.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {service.useCases.map((useCase, index) => {
              const CaseIcon = resolveIcon(useCase.icon, ServiceIcon);

              return (
                <Reveal key={useCase.title} delay={index * 60}>
                  <GradientCard className="flex h-full gap-5 p-7">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#0b4f4a] text-white">
                      <CaseIcon size={24} aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="mb-2 font-['Manrope'] font-bold text-lg text-black">
                        {useCase.title}
                      </h3>
                      <p className="font-['Inter'] text-sm leading-relaxed text-slate-600">
                        {useCase.description}
                      </p>
                    </div>
                  </GradientCard>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="w-full bg-white py-16 md:py-20">
        <div className="site-container">
          <Reveal className="mx-auto mb-10 max-w-3xl text-center">
            <p className="mb-3 font-['Inter'] text-sm font-bold uppercase tracking-[0.18em] text-[#0b4f4a]">
              How we work
            </p>
            <h2 className="type-section-title font-['Manrope'] font-bold text-black">
              A clear delivery process
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {service.process.map((step, index) => (
              <Reveal key={step.number} delay={index * 70}>
                <ProcessCard
                  number={step.number}
                  title={step.title}
                  description={step.description}
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="w-full bg-[#f6f7f9] py-16 md:py-20">
        <div className="site-container grid grid-cols-1 gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
          <Reveal>
            <p className="mb-3 font-['Inter'] text-sm font-bold uppercase tracking-[0.18em] text-[#0b4f4a]">
              Common questions
            </p>
            <h2 className="type-section-title mb-4 font-['Manrope'] font-bold text-black">
              Before you get started
            </h2>
            <p className="font-['Inter'] text-base leading-relaxed text-slate-600">
              Straight answers to the questions clients usually ask. If yours is
              not here, we are happy to discuss it directly.
            </p>
          </Reveal>

          <div className="space-y-4">
            {service.faqs.map((faq, index) => (
              <Reveal key={faq.q} delay={index * 60}>
                <details className="group rounded-[18px] border border-slate-200 bg-white p-5 shadow-sm md:p-6">
                  <summary className="flex cursor-pointer list-none items-start justify-between gap-4 font-['Manrope'] font-bold text-black marker:hidden">
                    <span>{faq.q}</span>
                    <ChevronDown
                      size={20}
                      className="mt-0.5 shrink-0 text-[#0b4f4a] transition-transform group-open:rotate-180"
                      aria-hidden="true"
                    />
                  </summary>
                  <p className="mt-3 font-['Inter'] text-sm leading-relaxed text-slate-600">
                    {faq.a}
                  </p>
                </details>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="w-full bg-[#cbdedc] py-12 md:py-16">
        <div className="site-container flex flex-col items-center text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-[11px] bg-[rgba(15,118,110,0.2)] px-5 py-2 font-['Inter'] font-bold text-[#0b4f4a]">
            <ServiceIcon size={18} aria-hidden="true" />
            <span>LET'S TALK</span>
          </div>
          <h2 className="type-section-title mb-4 max-w-4xl font-['Manrope'] font-bold leading-tight">
            {service.ctaTitle}
          </h2>
          <p className="type-lead mb-8 max-w-3xl font-['Inter'] text-gray-700">
            {service.ctaDescription}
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

      {/* RELATED SERVICES */}
      <section className="w-full bg-white py-16 md:py-20">
        <div className="site-container">
          <div className="mb-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="mb-2 font-['Inter'] text-sm font-bold uppercase tracking-[0.18em] text-[#0b4f4a]">
                Keep exploring
              </p>
              <h2 className="font-['Manrope'] text-2xl font-bold text-black md:text-3xl">
                Related services
              </h2>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 font-['Inter'] text-sm font-semibold text-[#0b4f4a] hover:underline"
            >
              View all services
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {related.map((item) => {
              const RelatedIcon = iconMap[item.icon] || Sparkles;

              return (
                <Link
                  key={item.slug}
                  to={`/services/${item.slug}`}
                  className="group rounded-[22px] border border-slate-200 bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:border-[#0b4f4a]/30 hover:shadow-md"
                >
                  <RelatedIcon
                    size={26}
                    className="mb-4 text-[#0b4f4a]"
                    aria-hidden="true"
                  />
                  <h3 className="mb-2 font-['Manrope'] font-bold text-lg text-black">
                    {item.shortTitle}
                  </h3>
                  <p className="mb-4 font-['Inter'] text-sm leading-relaxed text-slate-600">
                    {item.summary}
                  </p>
                  <span className="inline-flex items-center gap-2 font-['Inter'] text-sm font-semibold text-[#0b4f4a]">
                    Explore service
                    <ArrowRight
                      size={16}
                      className="transition-transform group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
