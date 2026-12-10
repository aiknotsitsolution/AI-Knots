import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";
import
{
  ArrowRight,
  ShieldCheck,
  Workflow,
  Sparkles,
  Bot,
  Share2,
  Database,
  Plus,
  Minus,
  Clock,
  TrendingUp,
  Target,
  Zap,
  Eye,
  Sliders,
  Sprout,
  RotateCw,
  Headphones,
  Box,
  Brain
} from "lucide-react";
import GradientCard from "../../components/Cards/GradientCard";
import PlainCard from "../../components/Cards/PlainCard";
import CountUp from "../../components/animations/CountUp";
import FadeUpReveal from "../../components/animations/FadeUpReveal";
import TextSplitReveal from "../../components/animations/TextSplitReveal";
import HeroPattern from "../../components/Sections/HeroPattern";
import { PageMeta } from "../../components/Sections";
import RollingText from "../../components/animations/RollingText";
import { homeContent } from "../../data/fallbackData";

// Rotating word data — colors match Figma spec
const ROTATING_WORDS = [
  { text: "Future possibilities.", color: "#F5C400" },
  { text: "Digital Experience.", color: "#7561FF" },
  { text: "Smart Solution.", color: "#EF4444" },
];

const HOLD_MS = 2800;   // visible time per phrase
const EXIT_MS = 450;    // matches CSS slideOutUp duration
const TYPEWRITER_INTERVAL_MS = 55;

export default function Home()
{
  const [displayIndex, setDisplayIndex] = useState(0);
  const [phase, setPhase] = useState("idle"); // "idle" | "exit" | "enter"
  const statsRef = useRef(null);
  const heroRef = useRef(null);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
  const [typedText, setTypedText] = useState(() =>
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? ROTATING_WORDS[0].text
      : ""
  );

  useEffect(() =>
  {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setPrefersReducedMotion(mediaQuery.matches);

    updatePreference();
    mediaQuery.addEventListener("change", updatePreference);
    return () => mediaQuery.removeEventListener("change", updatePreference);
  }, []);

  useEffect(() =>
  {
    const word = ROTATING_WORDS[displayIndex].text;
    if (prefersReducedMotion)
    {
      setTypedText(word);
      return;
    }

    let characterIndex = 0;
    let timerId;
    setTypedText("");

    const typeNextCharacter = () =>
    {
      characterIndex += 1;
      setTypedText(word.slice(0, characterIndex));
      if (characterIndex < word.length)
      {
        timerId = window.setTimeout(typeNextCharacter, TYPEWRITER_INTERVAL_MS);
      }
    };

    timerId = window.setTimeout(typeNextCharacter, TYPEWRITER_INTERVAL_MS);
    return () => window.clearTimeout(timerId);
  }, [displayIndex, prefersReducedMotion]);

  useEffect(() =>
  {
    // Kick off the hold timer
    const holdTimer = setTimeout(() =>
    {
      setPhase("exit");
    }, HOLD_MS);
    return () => clearTimeout(holdTimer);
  }, [displayIndex]); // restart whenever the visible word changes

  useEffect(() =>
  {
    if (phase !== "exit") return;
    // After exit animation completes, advance index and enter
    const exitTimer = setTimeout(() =>
    {
      setDisplayIndex((prev) => (prev + 1) % ROTATING_WORDS.length);
      setPhase("enter");
    }, EXIT_MS);
    return () => clearTimeout(exitTimer);
  }, [phase]);

  useEffect(() =>
  {
    if (phase !== "enter") return;
    // Let enter animation play, then go idle (hold timer restarts via displayIndex dep)
    const enterTimer = setTimeout(() =>
    {
      setPhase("idle");
    }, 600); // slightly longer than CSS enter (0.55s)
    return () => clearTimeout(enterTimer);
  }, [phase]);

  // FAQ Accordion
  const [openFaq, setOpenFaq] = useState(0);
  const motionReduced = useReducedMotion();
  const disableMotion = prefersReducedMotion || motionReduced;

  // Interactive 3D tilt for hero dashboard visual
  const heroTiltX = useMotionValue(0);
  const heroTiltY = useMotionValue(0);
  const smoothRotateX = useSpring(useTransform(heroTiltY, [-0.5, 0.5], [5.5, -5.5]), {
    stiffness: 180,
    damping: 22,
  });
  const smoothRotateY = useSpring(useTransform(heroTiltX, [-0.5, 0.5], [-5.5, 5.5]), {
    stiffness: 180,
    damping: 22,
  });

  const handleDashboardPointerMove = (event) => {
    if (disableMotion) return;
    const rect = event.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    heroTiltX.set((event.clientX - rect.left) / rect.width - 0.5);
    heroTiltY.set((event.clientY - rect.top) / rect.height - 0.5);
  };

  const resetDashboardTilt = () => {
    heroTiltX.set(0);
    heroTiltY.set(0);
  };

  const faqs = [
    {
      q: "01. What is AI KNOTS and how does it help businesses?",
      a: "AI KNOTS is an AI-powered automation platform that streamlines marketing and business operations. It helps companies automate repetitive tasks, manage WhatsApp and Email conversations, improve response times, and scale customer engagement efficiently."
    },
    {
      q: "02. Which communication channels does AI KNOTS support?",
      a: "AI KNOTS supports multiple enterprise channels including WhatsApp Business API, Email, Web Chatbots, SMS, and major social CRM platforms for seamless omnichannel engagement."
    },
    {
      q: "03. Who should use AI KNOTS?",
      a: "Startups, small and mid-sized enterprises, retail, real estate, healthcare, and educational institutions looking to automate repetitive business processes, reduce operational costs, and boost conversion rates."
    },
    {
      q: "04. Can AI KNOTS integrate with my existing tools?",
      a: "Yes! AI KNOTS offers ready APIs, webhooks, and direct integrations with popular CRM systems, ERPs, databases, Google Workspace, and e-commerce platforms."
    },
    {
      q: "05. Does AI KNOTS provide customer support and training?",
      a: "Absolutely. We provide comprehensive dedicated onboarding, employee training, and 24/7 L2 technical support to ensure your business processes run smoothly without interruptions."
    }
  ];

  return (
    <div className="w-full bg-white flex flex-col items-center">
      <PageMeta
        title={homeContent.meta.title}
        description={homeContent.meta.description}
        canonicalPath="/"
      />

      {/* ========================================================
          1. HERO SECTION (Exact Figma: Brick Wall Pattern, 48px Headline on One Line)
          ======================================================== */}
      <section ref={heroRef} className="w-full relative pt-4 md:pt-6 pb-0 overflow-visible">
        {/* Exact Brick Background Pattern from Figma - soft low tint */}
        <HeroPattern interactive containerRef={heroRef} />

        <div className="relative max-w-[1280px] mx-auto px-6 sm:px-10 lg:px-14 z-10">
          <div className="grid w-full grid-cols-1 items-center gap-8 lg:grid-cols-[minmax(0,1.7fr)_minmax(0,0.9fr)] lg:gap-4">
            <div className="flex flex-col items-start text-left">
              <div className="inline-flex items-center gap-2.5 bg-[rgba(15,118,110,0.2)] text-[#0b4f4a] px-5 py-2 rounded-[8.8px] mb-5 font-['Inter'] font-bold text-[12px] whitespace-nowrap">
                <ShieldCheck size={17.5} className="text-[#0b4f4a]" />
                <span>YOUR VISION, OUR EXPERTISE</span>
              </div>

              <div className="mb-4 w-full">
                <h1
                  className="max-w-[760px] text-left text-[clamp(1.7rem,2.5vw,2rem)] font-['Manrope'] font-bold tracking-tight text-black"
                  style={{ lineHeight: "1.3" }}
                >
                  We transform ideas into{" "}
                  <span
                    className="inline-block align-bottom overflow-hidden"
                    style={{
                      height: "1.3em",
                      verticalAlign: "bottom",
                    }}
                  >
                    <span className="sr-only" aria-live="polite" aria-atomic="true">
                      {ROTATING_WORDS[displayIndex].text}
                    </span>
                    <span
                      key={displayIndex}
                      className={`block font-['Manrope'] font-bold tracking-tight whitespace-nowrap ${phase === "exit" ? "hero-word-exit" : "hero-word-enter"}`}
                      style={{
                        color: ROTATING_WORDS[displayIndex].color,
                        lineHeight: "1.3",
                      }}
                      aria-hidden="true"
                    >
                      <span className="hero-word-slot">
                        <span className="hero-word-measure">
                          {ROTATING_WORDS[displayIndex].text}
                        </span>
                        <span className="hero-word-typed">
                          {typedText}
                          <span className="hero-word-cursor" />
                        </span>
                      </span>
                    </span>
                  </span>
                </h1>
              </div>

              <p className="type-lead mb-6 max-w-[680px] text-left font-['Inter'] font-normal text-[#475569]">
                We bring together creativity, technology, and strategy to build digital
                experiences that solve real business challenges, strengthen your online
                presence, and drive measurable growth.
              </p>

              <div className="flex flex-wrap items-center justify-start gap-4">
                <Link
                  to="/contact"
                  className="group inline-flex items-center justify-center gap-3 bg-[#0b4f4a] hover:bg-[#083a36] text-white font-['Poppins'] font-semibold text-lg md:text-[20px] px-8 sm:px-10 py-4 rounded-[17.6px] shadow-md transition-all transform hover:-translate-y-0.5"
                >
                  <RollingText text="Schedule a demo" hoverText="Book your call" />
                  <ArrowRight size={21.2} />
                </Link>

                <Link
                  to="/services"
                  className="inline-flex items-center justify-center bg-white/40 border-[2.4px] border-[#0b4f4a] hover:bg-[#0b4f4a]/5 text-[#0b4f4a] font-['Poppins'] font-semibold text-lg md:text-[20px] px-8 sm:px-9 py-4 rounded-[17.6px] shadow-xs transition-all transform hover:-translate-y-0.5"
                >
                  Discover More
                </Link>
              </div>
            </div>

            <div
              className="flex items-center justify-center lg:justify-end"
              onPointerMove={handleDashboardPointerMove}
              onPointerLeave={resetDashboardTilt}
              style={{ perspective: 1000 }}
            >
              <motion.div
                initial={disableMotion ? false : { opacity: 0, y: 18, scale: 0.97 }}
                animate={disableMotion ? { opacity: 1, y: 0, scale: 1 } : { opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                style={
                  disableMotion
                    ? undefined
                    : {
                        rotateX: smoothRotateX,
                        rotateY: smoothRotateY,
                        transformStyle: "preserve-3d",
                      }
                }
                className="w-full max-w-[430px] md:max-w-[490px]"
              >
                <motion.img
                  src="/home/Home_dashboard.webp"
                  alt="AI Knots dashboard showing customer insights, campaign performance, and automation tools"
                  className="h-auto w-full object-contain drop-shadow-[0_18px_36px_rgba(11,79,74,0.12)]"
                  fetchPriority="high"
                  animate={disableMotion ? undefined : { y: [0, -7, 0] }}
                  transition={
                    disableMotion
                      ? undefined
                      : { duration: 5.5, repeat: Infinity, ease: "easeInOut" }
                  }
                />
              </motion.div>
            </div>
          </div>

          {/* 4 Feature Cards (Figma: rounded-[24px], border border-slate-200/80, shadow-[0px_8px_30px_rgba(0,0,0,0.06)]) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full relative z-30 mt-3 lg:translate-y-1/4">
            <FadeUpReveal trigger="load" delay={60} distance={20} className="flex h-full">
              <PlainCard className="bg-white p-7 shadow-[0px_8px_30px_rgba(0,0,0,0.06)] border-[1.6px] border-slate-200/80 flex flex-col items-center justify-center text-center min-h-[168px] hover:shadow-xl transition-all">
                <h3 className="font-['Manrope'] font-bold text-2xl lg:text-[20.8px] text-black mb-2">
                  AI &amp; Automation
                </h3>
                <p className="font-['Inter'] text-slate-600 text-base lg:text-[15.2px] leading-relaxed">
                  Streamline operations with intelligent automation.
                </p>
              </PlainCard>
            </FadeUpReveal>

            <FadeUpReveal trigger="load" delay={135} distance={20} className="flex h-full">
              <PlainCard className="bg-white p-7 shadow-[0px_8px_30px_rgba(0,0,0,0.06)] border-[1.6px] border-slate-200/80 flex flex-col items-center justify-center text-center min-h-[168px] hover:shadow-xl transition-all">
                <h3 className="font-['Manrope'] font-bold text-2xl lg:text-[20.8px] text-black mb-2">
                  Web Development
                </h3>
                <p className="font-['Inter'] text-slate-600 text-base lg:text-[15.2px] leading-relaxed">
                  Build responsive websites that drive business growth.
                </p>
              </PlainCard>
            </FadeUpReveal>

            <FadeUpReveal trigger="load" delay={210} distance={20} className="flex h-full">
              <PlainCard className="bg-white p-7 shadow-[0px_8px_30px_rgba(0,0,0,0.06)] border-[1.6px] border-slate-200/80 flex flex-col items-center justify-center text-center min-h-[168px] hover:shadow-xl transition-all">
                <h3 className="font-['Manrope'] font-bold text-2xl lg:text-[20.8px] text-black mb-2">
                  Business Solutions
                </h3>
                <p className="font-['Inter'] text-slate-600 text-base lg:text-[15.2px] leading-relaxed">
                  Transform complex workflows into simple processes.
                </p>
              </PlainCard>
            </FadeUpReveal>

            <FadeUpReveal trigger="load" delay={285} distance={20} className="flex h-full">
              <PlainCard className="bg-white p-7 shadow-[0px_8px_30px_rgba(0,0,0,0.06)] border-[1.6px] border-slate-200/80 flex flex-col items-center justify-center text-center min-h-[168px] hover:shadow-xl transition-all">
                <h3 className="font-['Manrope'] font-bold text-2xl lg:text-[20.8px] text-black mb-2">
                  Digital Growth
                </h3>
                <p className="font-['Inter'] text-slate-600 text-base lg:text-[15.2px] leading-relaxed">
                  Grow your online presence and reach the right audience.
                </p>
              </PlainCard>
            </FadeUpReveal>
          </div>
        </div>
      </section>

      {/* ========================================================
          2. WHO WE ARE SECTION (Figma: Frame 2147229629)
          ======================================================== */}
      <section className="w-full pt-20 md:pt-28 lg:pt-[156px] pb-20 md:pb-28 bg-white relative z-0">
        <div className="max-w-[1280px] mx-auto px-6 sm:px-10 lg:px-14">
          <div className="flex flex-col items-center text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-[rgba(15,118,110,0.2)] text-[#0b4f4a] px-5 py-2 rounded-[8.8px] mb-4 font-['Inter'] font-bold text-[12px]">
              <ShieldCheck size={16.2} />
              <span>WHO WE ARE</span>
            </div>
            <TextSplitReveal
              as="h2"
              text="Technology that moves your business forward."
              stagger={50}
              duration={550}
              className="type-section-title font-['Manrope'] font-bold text-black mb-4"
            />
            <p className="font-['Inter'] font-normal text-lg sm:text-2xl md:text-[20.8px] text-[#475569] max-w-4xl leading-[30.4px]">
              AI Knots helps businesses thrive in the digital world through innovative
              technology, creative thinking, and strategic solutions that simplify
              processes and strengthen brands.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 flex flex-col items-start gap-6">
              <h3 className="font-['Manrope'] font-semibold text-2xl! md:text-[27.2px]! lg:text-[28.8px]! text-black leading-snug">
                Building Smarter Digital Experiences That Move Businesses Forward with
                Innovation and Excellence.
              </h3>
              <p className="font-['Inter'] font-normal text-lg md:text-[17.6px] lg:text-[19.2px] text-slate-700 leading-relaxed">
                At AI Knots, we believe technology should do more than solve problems — it
                should create opportunities. We bring together innovation, creativity,
                and technical expertise to help businesses simplify operations,
                strengthen their digital presence, and achieve their goals. From building
                powerful digital platforms to developing intelligent business solutions,
                we focus on creating meaningful technology that delivers lasting value and
                prepares businesses for tomorrow&apos;s{" "}
                <strong className="text-black font-bold">
                  ever-changing digital world with confidence and growth.
                </strong>
              </p>
              <div className="pt-2">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-3 bg-[#0b4f4a] hover:bg-[#083a36] text-white font-['Poppins'] font-semibold text-xl md:text-[19.2px] px-10 py-5 rounded-[17.6px] shadow-sm transition-all"
                >
                  <span>Read Our Full Story</span>
                  <ArrowRight size={17.5} />
                </Link>
              </div>
            </div>

            <FadeUpReveal distance={24} delay={120} className="lg:col-span-5 flex justify-center">
              <div className="relative flex w-full max-w-[440px] items-center justify-center">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-6 rounded-full bg-[radial-gradient(circle,rgba(15,118,110,0.16)_0%,rgba(20,184,166,0.06)_50%,transparent_72%)] blur-xl dark:bg-[radial-gradient(circle,rgba(20,184,166,0.22)_0%,rgba(15,118,110,0.08)_50%,transparent_72%)]"
                />
                <video
                  src="/home/Robot2-eErN8a3K.webm"
                  poster="/home/robot-poster.webp"
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="metadata"
                  aria-label="AI Knots animated assistant"
                  className="relative z-10 h-auto w-full max-h-[420px] object-contain drop-shadow-[0_18px_32px_rgba(11,79,74,0.16)]"
                />
              </div>
            </FadeUpReveal>
          </div>
        </div>
      </section>

      {/* ========================================================
          3. AUTOMATE THE COMPLEX (Exact Figma: Image 3 Cards)
          ======================================================== */}
      <section className="w-full py-20 md:py-28 bg-[#f8fafc] border-y border-slate-200">
        <div className="max-w-[1280px] mx-auto px-6 sm:px-10 lg:px-14">
          <div className="flex flex-col items-center text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-[rgba(15,118,110,0.2)] text-[#0b4f4a] px-5 py-2 rounded-[8.8px] mb-4 font-['Inter'] font-bold text-[12px]">
              <ShieldCheck size={16.2} />
              <span>INTELLIGENT BUSINESS AUTOMATION</span>
            </div>
            <TextSplitReveal
              as="h2"
              text="Automate the Complex. Focus on What Matters."
              stagger={50}
              duration={550}
              className="type-section-title font-['Manrope'] font-bold text-black mb-4"
            />
            <p className="font-['Inter'] font-normal text-lg sm:text-2xl md:text-[20.8px] text-[#475569] max-w-4xl leading-[30.4px]">
              Simplify complex business operations with intelligent AI-powered automation.
              Reduce repetitive tasks, connect your workflows, and give your team more
              time to focus on growth.
            </p>
          </div>

          {/* 4 Cards: Figma gradient stroke border */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            <FadeUpReveal delay={0} distance={22} className="flex h-full">
              <GradientCard className="automation-figma-card p-8 flex flex-col items-center text-center min-h-[179.2px] shadow-[0px_4px_20px_rgba(0,0,0,0.06)]">
                <div className="text-[#0b4f4a] mb-5">
                  <Workflow size={37.5} strokeWidth={1.8} />
                </div>
                <h4 className="font-['Manrope'] font-bold text-2xl lg:text-[19.2px] text-black mb-2">
                  Workflow Automation
                </h4>
                <p className="font-['Inter'] text-[#475569] text-base lg:text-[15px] leading-relaxed">
                  Connect tasks and processes seamlessly.
                </p>
              </GradientCard>
            </FadeUpReveal>

            <FadeUpReveal delay={75} distance={22} className="flex h-full">
              <GradientCard className="automation-figma-card p-8 flex flex-col items-center text-center min-h-[179.2px] shadow-[0px_4px_20px_rgba(0,0,0,0.06)]">
                <div className="text-[#0b4f4a] mb-5 relative flex items-center justify-center">
                  <Brain size={37.5} strokeWidth={1.8} />
                  <Sparkles size={12} className="absolute top-1 right-0 text-[#0b4f4a]" />
                </div>
                <h4 className="font-['Manrope'] font-bold text-2xl lg:text-[19.2px] text-black mb-2">
                  AI Integration
                </h4>
                <p className="font-['Inter'] text-[#475569] text-base lg:text-[15px] leading-relaxed">
                  Make smarter, faster decisions with AI-powered insights.
                </p>
              </GradientCard>
            </FadeUpReveal>

            <FadeUpReveal delay={150} distance={22} className="flex h-full">
              <GradientCard className="automation-figma-card p-8 flex flex-col items-center text-center min-h-[179.2px] shadow-[0px_4px_20px_rgba(0,0,0,0.06)]">
                <div className="text-[#0b4f4a] mb-5">
                  <RotateCw size={37.5} strokeWidth={1.8} />
                </div>
                <h4 className="font-['Manrope'] font-bold text-2xl lg:text-[19.2px] text-black mb-2">
                  Process Optimization
                </h4>
                <p className="font-['Inter'] text-[#475569] text-base lg:text-[15px] leading-relaxed">
                  Eliminate repetitive manual business work.
                </p>
              </GradientCard>
            </FadeUpReveal>

            <FadeUpReveal delay={225} distance={22} className="flex h-full">
              <GradientCard className="automation-figma-card p-8 flex flex-col items-center text-center min-h-[179.2px] shadow-[0px_4px_20px_rgba(0,0,0,0.06)]">
                <div className="text-[#0b4f4a] mb-5">
                  <TrendingUp size={37.5} strokeWidth={1.8} />
                </div>
                <h4 className="font-['Manrope'] font-bold text-2xl lg:text-[19.2px] text-black mb-2">
                  Scalable Solutions
                </h4>
                <p className="font-['Inter'] text-[#475569] text-base lg:text-[15px] leading-relaxed">
                  Build scalable systems that grow seamlessly with you.
                </p>
              </GradientCard>
            </FadeUpReveal>
          </div>
        </div>

        {/* Stats Counter Strip - Figma full-width light teal band */}
        <div ref={statsRef} className="w-full bg-[#c9dede] py-12 md:py-16">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center divide-y-2 sm:divide-y-0 sm:divide-x-2 divide-black/50">
              {homeContent.automation.stats.map((stat) => (
                <div key={stat.label} className="p-4">
                  <CountUp value={stat.value} className="font-['Manrope'] font-bold text-4xl sm:text-5xl text-[#0b4f4a] block mb-2" triggerRef={statsRef} />
                  <span className="font-['Poppins'] font-medium text-lg text-[#0b4f4a]">
                    {stat.label}
                  </span>
                </div>
              ))}
          </div>
        </div>
      </section>

      {/* ========================================================
          4. SERVICES GRID (Exact Figma: Image 4 Cards, 502px x 250px)
          ======================================================== */}
      <section className="w-full py-20 md:py-28 bg-white">
        <div className="max-w-[1280px] mx-auto px-6 sm:px-10 lg:px-14">
          <div className="flex flex-col items-center text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-[rgba(15,118,110,0.2)] text-[#0b4f4a] px-5 py-2 rounded-[8.8px] mb-4 font-['Inter'] font-bold text-[12px]">
              <ShieldCheck size={16.2} />
              <span>WHY CHOOSE AI KNOTS</span>
            </div>
            <TextSplitReveal
              as="h2"
              text="Everything You Need to Move Your Business Forward."
              stagger={50}
              duration={550}
              className="type-section-title font-['Manrope'] font-bold text-black mb-4"
            />
            <p className="font-['Inter'] font-normal text-lg sm:text-2xl md:text-[20.8px] text-[#475569] max-w-4xl leading-[30.4px]">
              Discover the right mix of innovation, technology, and expertise to
              simplify operations and accelerate business growth.
            </p>
          </div>

          {/* Cards Grid: 3 columns, clean white cards matching Screenshot 4 */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* 1 */}
            <FadeUpReveal delay={0} distance={22} className="flex h-full">
              <GradientCard className="section-stroke-card why-choose-stroke-card flex flex-col items-center text-center justify-center transition-all">
                <div className="text-[#0b4f4a] mb-4">
                  <Workflow size={37.5} strokeWidth={1.8} />
                </div>
                <h3 className="font-['Poppins'] font-semibold text-2xl lg:text-[19.2px] text-black mb-2">
                  {homeContent.whyChoose.items[0].title}
                </h3>
                <p className="font-['Inter'] text-[#475569] text-base lg:text-[15px] leading-relaxed">
                  {homeContent.whyChoose.items[0].description}
                </p>
              </GradientCard>
            </FadeUpReveal>

            {/* 2 */}
            <FadeUpReveal delay={70} distance={22} className="flex h-full">
              <GradientCard className="section-stroke-card why-choose-stroke-card flex flex-col items-center text-center justify-center transition-all">
                <div className="text-[#0b4f4a] mb-4">
                  <Sprout size={37.5} strokeWidth={1.8} />
                </div>
                <h3 className="font-['Poppins'] font-semibold text-2xl lg:text-[19.2px] text-black mb-2">
                  Development
                </h3>
                <p className="font-['Inter'] text-[#475569] text-base lg:text-[15px] leading-relaxed">
                  Custom software solutions built around your business needs.
                </p>
              </GradientCard>
            </FadeUpReveal>

            {/* 3 */}
            <FadeUpReveal delay={140} distance={22} className="flex h-full">
              <GradientCard className="section-stroke-card why-choose-stroke-card flex flex-col items-center text-center justify-center transition-all">
                <div className="text-[#0b4f4a] mb-4">
                  <RotateCw size={37.5} strokeWidth={1.8} />
                </div>
                <h3 className="font-['Poppins'] font-semibold text-2xl lg:text-[19.2px] text-black mb-2">
                  Testing
                </h3>
                <p className="font-['Inter'] text-[#475569] text-base lg:text-[15px] leading-relaxed">
                  Ensure your software is reliable, secure, and bug-free.
                </p>
              </GradientCard>
            </FadeUpReveal>

            {/* 4 */}
            <FadeUpReveal delay={0} distance={22} className="flex h-full">
              <GradientCard className="section-stroke-card why-choose-stroke-card flex flex-col items-center text-center justify-center transition-all">
                <div className="text-[#0b4f4a] mb-4">
                  <Headphones size={37.5} strokeWidth={1.8} />
                </div>
                <h3 className="font-['Poppins'] font-semibold text-2xl lg:text-[19.2px] text-black mb-2">
                  {homeContent.whyChoose.items[3].title}
                </h3>
                <p className="font-['Inter'] text-[#475569] text-base lg:text-[15px] leading-relaxed">
                  {homeContent.whyChoose.items[3].description}
                </p>
              </GradientCard>
            </FadeUpReveal>

            {/* 5 */}
            <FadeUpReveal delay={70} distance={22} className="flex h-full">
              <GradientCard className="section-stroke-card why-choose-stroke-card flex flex-col items-center text-center justify-center transition-all">
                <div className="text-[#0b4f4a] mb-4">
                  <Box size={37.5} strokeWidth={1.8} />
                </div>
                <h3 className="font-['Poppins'] font-semibold text-2xl lg:text-[19.2px] text-black mb-2">
                  {homeContent.whyChoose.items[4].title}
                </h3>
                <p className="font-['Inter'] text-[#475569] text-base lg:text-[15px] leading-relaxed">
                  {homeContent.whyChoose.items[4].description}
                </p>
              </GradientCard>
            </FadeUpReveal>

            {/* 6 - Exact SEO Screen Icon */}
            <FadeUpReveal delay={140} distance={22} className="flex h-full">
              <GradientCard className="section-stroke-card why-choose-stroke-card flex flex-col items-center text-center justify-center transition-all">
                <div className="text-[#0b4f4a] mb-4 flex flex-col items-center justify-center">
                  <div className="w-12 h-8 border-[1.6px] border-[#0b4f4a] rounded-[4px] flex items-center justify-center relative">
                    <span className="text-[12px] font-extrabold tracking-wider text-[#0b4f4a]">SEO</span>
                    <div className="absolute -bottom-2 w-2 h-2 bg-[#0b4f4a]" />
                    <div className="absolute -bottom-2.5 w-6 h-[1.6px] bg-[#0b4f4a] rounded-full" />
                  </div>
                </div>
                <h3 className="font-['Poppins'] font-semibold text-2xl lg:text-[19.2px] text-black mb-2">
                  Search Engine Optimization
                </h3>
                <p className="font-['Inter'] text-[#475569] text-base lg:text-[15px] leading-relaxed">
                  Boost your online visibility and reach a wider audience.
                </p>
              </GradientCard>
            </FadeUpReveal>

            {/* 7 */}
            <FadeUpReveal delay={0} distance={22} className="flex h-full">
              <GradientCard className="section-stroke-card why-choose-stroke-card flex flex-col items-center text-center justify-center transition-all">
                <div className="text-[#0b4f4a] mb-4">
                  <Share2 size={37.5} strokeWidth={1.8} />
                </div>
                <h3 className="font-['Poppins'] font-semibold text-2xl lg:text-[19.2px] text-black mb-2">
                  Social Media Marketing
                </h3>
                <p className="font-['Inter'] text-[#475569] text-base lg:text-[15px] leading-relaxed">
                  Engage your audience with meaningful content and creative campaigns.
                </p>
              </GradientCard>
            </FadeUpReveal>

            {/* 8 */}
            <FadeUpReveal delay={70} distance={22} className="flex h-full">
              <GradientCard className="section-stroke-card why-choose-stroke-card flex flex-col items-center text-center justify-center transition-all">
                <div className="text-[#0b4f4a] mb-4">
                  <Target size={37.5} strokeWidth={1.8} />
                </div>
                <h3 className="font-['Poppins'] font-semibold text-2xl lg:text-[19.2px] text-black mb-2">
                  Google &amp; Meta Ads Management
                </h3>
                <p className="font-['Inter'] text-[#475569] text-base lg:text-[15px] leading-relaxed">
                  Boost your ROI with smarter, targeted advertising.
                </p>
              </GradientCard>
            </FadeUpReveal>

            {/* 9 */}
            <FadeUpReveal delay={140} distance={22} className="flex h-full">
              <GradientCard className="section-stroke-card why-choose-stroke-card flex flex-col items-center text-center justify-center transition-all">
                <div className="text-[#0b4f4a] mb-4">
                  <Bot size={37.5} strokeWidth={1.8} />
                </div>
                <h3 className="font-['Poppins'] font-semibold text-2xl lg:text-[19.2px] text-black mb-2">
                  Voice, Chat &amp; Email Bot
                </h3>
                <p className="font-['Inter'] text-[#475569] text-base lg:text-[15px] leading-relaxed">
                  Enhance customer engagement through personalized interactions.
                </p>
              </GradientCard>
            </FadeUpReveal>
          </div>

          {/* Row 4: 2 Cards Centered (Exact Figma) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-[848px] mx-auto mt-8">
            {/* 10 */}
            <FadeUpReveal delay={0} distance={22} className="flex h-full">
              <GradientCard className="section-stroke-card why-choose-stroke-card flex flex-col items-center text-center justify-center transition-all">
                <div className="text-[#0b4f4a] mb-4">
                  <Database size={37.5} strokeWidth={1.8} />
                </div>
                <h3 className="font-['Poppins'] font-semibold text-2xl lg:text-[19.2px] text-black mb-2">
                  Cataloguing &amp; Enrichment
                </h3>
                <p className="font-['Inter'] text-[#475569] text-base lg:text-[15px] leading-relaxed">
                  Organize, manage, and enhance your product data for better efficiency.
                </p>
              </GradientCard>
            </FadeUpReveal>

            {/* 11 */}
            <FadeUpReveal delay={70} distance={22} className="flex h-full">
              <GradientCard className="section-stroke-card why-choose-stroke-card flex flex-col items-center text-center justify-center transition-all">
                <div className="text-[#0b4f4a] mb-4">
                  <ShieldCheck size={37.5} strokeWidth={1.8} />
                </div>
                <h3 className="font-['Poppins'] font-semibold text-2xl lg:text-[19.2px] text-black mb-2">
                  Quality Assurance
                </h3>
                <p className="font-['Inter'] text-[#475569] text-base lg:text-[15px] leading-relaxed">
                  Ensure your software is reliable, secure, and performs flawlessly.
                </p>
              </GradientCard>
            </FadeUpReveal>
          </div>
        </div>
      </section>

      {/* ========================================================
          5. INDUSTRY VERTICALS (Figma: Frame 2147229649)
          ======================================================== */}
      <section className="w-full py-20 md:py-28 bg-[#f8fafc] border-t border-slate-200">
        <div className="max-w-[1280px] mx-auto px-6 sm:px-10 lg:px-14">
          <div className="flex flex-col items-center text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-[rgba(15,118,110,0.2)] text-[#0b4f4a] px-5 py-2 rounded-[8.8px] mb-4 font-['Inter'] font-bold text-[12px]">
              <ShieldCheck size={16.2} />
              <span>INDUSTRY VERTICALS</span>
            </div>
            <TextSplitReveal
              as="h2"
              text="Empowering Businesses Across Industries."
              stagger={50}
              duration={550}
              className="type-section-title font-['Manrope'] font-bold text-black mb-4"
            />
            <p className="font-['Inter'] font-normal text-lg sm:text-2xl md:text-[20.8px] text-[#475569] max-w-4xl leading-[30.4px]">
              From emerging startups to established enterprises, we deliver digital solutions
              that help businesses adapt, innovate, and grow in an ever-evolving digital landscape.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <FadeUpReveal delay={0} distance={22} className="flex h-full">
              <GradientCard className="section-stroke-card industry-stroke-card flex flex-col transition-all">
                <span className="font-['Manrope'] font-bold text-5xl text-[#0b4f4a] mb-10">01</span>
                <div>
                  <h3 className="font-['Poppins'] font-semibold text-2xl lg:text-[22.4px] text-black mb-3">
                    Retail &amp; E-Commerce
                  </h3>
                  <p className="font-['Inter'] text-slate-600 text-lg lg:text-[16px] leading-relaxed">
                    Build seamless shopping experiences and strengthen your digital presence.
                  </p>
                </div>
              </GradientCard>
            </FadeUpReveal>

            <FadeUpReveal delay={70} distance={22} className="flex h-full">
              <GradientCard className="section-stroke-card industry-stroke-card flex flex-col transition-all">
                <span className="font-['Manrope'] font-bold text-5xl text-[#0b4f4a] mb-10">02</span>
                <div>
                  <h3 className="font-['Poppins'] font-semibold text-2xl lg:text-[22.4px] text-black mb-3">
                    Healthcare
                  </h3>
                  <p className="font-['Inter'] text-slate-600 text-lg lg:text-[16px] leading-relaxed">
                    Simplify operations and improve patient experiences through digital solutions.
                  </p>
                </div>
              </GradientCard>
            </FadeUpReveal>

            <FadeUpReveal delay={140} distance={22} className="flex h-full">
              <GradientCard className="section-stroke-card industry-stroke-card flex flex-col transition-all">
                <span className="font-['Manrope'] font-bold text-5xl text-[#0b4f4a] mb-10">03</span>
                <div>
                  <h3 className="font-['Poppins'] font-semibold text-2xl lg:text-[22.4px] text-black mb-3">
                    Education
                  </h3>
                  <p className="font-['Inter'] text-slate-600 text-lg lg:text-[16px] leading-relaxed">
                    Create engaging digital platforms for learning and educational management.
                  </p>
                </div>
              </GradientCard>
            </FadeUpReveal>

            <FadeUpReveal delay={0} distance={22} className="flex h-full">
              <GradientCard className="section-stroke-card industry-stroke-card flex flex-col transition-all">
                <span className="font-['Manrope'] font-bold text-5xl text-[#0b4f4a] mb-10">04</span>
                <div>
                  <h3 className="font-['Poppins'] font-semibold text-2xl lg:text-[22.4px] text-black mb-3">
                    Real Estate
                  </h3>
                  <p className="font-['Inter'] text-slate-600 text-lg lg:text-[16px] leading-relaxed">
                    Enhance property discovery, lead generation, and customer engagement.
                  </p>
                </div>
              </GradientCard>
            </FadeUpReveal>

            <FadeUpReveal delay={70} distance={22} className="flex h-full">
              <GradientCard className="section-stroke-card industry-stroke-card flex flex-col transition-all">
                <span className="font-['Manrope'] font-bold text-5xl text-[#0b4f4a] mb-10">05</span>
                <div>
                  <h3 className="font-['Poppins'] font-semibold text-2xl lg:text-[22.4px] text-black mb-3">
                    Corporate Service
                  </h3>
                  <p className="font-['Inter'] text-slate-600 text-lg lg:text-[16px] leading-relaxed">
                    Streamline business workflows and build stronger digital identities.
                  </p>
                </div>
              </GradientCard>
            </FadeUpReveal>

            <FadeUpReveal delay={140} distance={22} className="flex h-full">
              <GradientCard className="section-stroke-card industry-stroke-card flex flex-col transition-all">
                <span className="font-['Manrope'] font-bold text-5xl text-[#0b4f4a] mb-10">06</span>
                <div>
                  <h3 className="font-['Poppins'] font-semibold text-2xl lg:text-[22.4px] text-black mb-3">
                    Manufacturing
                  </h3>
                  <p className="font-['Inter'] text-slate-600 text-lg lg:text-[16px] leading-relaxed">
                    Improve operational efficiency with smarter digital processes.
                  </p>
                </div>
              </GradientCard>
            </FadeUpReveal>
          </div>
        </div>
      </section>

      {/* ========================================================
          6. BENEFITS OF PROCESS AUTOMATION
          ======================================================== */}
      <section className="w-full py-20 md:py-28 bg-white">
        <div className="max-w-[1280px] mx-auto px-6 sm:px-10 lg:px-14">
          <div className="flex flex-col items-center text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-[rgba(15,118,110,0.2)] text-[#0b4f4a] px-5 py-2 rounded-[8.8px] mb-4 font-['Inter'] font-bold text-[12px]">
              <ShieldCheck size={16.2} />
              <span>KEY BENEFITS</span>
            </div>
            <TextSplitReveal
              as="h2"
              text="Benefits of Business Process Automation by AI Knots"
              stagger={50}
              duration={550}
              className="type-section-title font-['Manrope'] font-bold text-black mb-4"
            />
            <p className="font-['Inter'] font-normal text-lg sm:text-2xl md:text-[20.8px] text-[#475569] max-w-4xl leading-[30.4px]">
              Transform the way your business operates with intelligent automation.
              Simplify everyday tasks, reduce manual effort, and create more efficient
              workflows that support long-term growth.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <FadeUpReveal delay={0} distance={22} className="flex h-full">
              <GradientCard className="section-stroke-card benefits-stroke-card text-center flex flex-col items-center justify-center transition-all">
                <Clock size={45} className="text-[#0b4f4a] mb-4" strokeWidth={1.8} />
                <h3 className="font-['Poppins'] font-semibold text-2xl text-black mb-2">
                  Save Valuable Time
                </h3>
                <p className="font-['Inter'] text-slate-700 text-lg leading-relaxed">
                  Automate repetitive tasks and give your team more time for important work.
                </p>
              </GradientCard>
            </FadeUpReveal>

            <FadeUpReveal delay={70} distance={22} className="flex h-full">
              <GradientCard className="section-stroke-card benefits-stroke-card text-center flex flex-col items-center justify-center transition-all">
                <TrendingUp size={45} className="text-[#0b4f4a] mb-4" strokeWidth={1.8} />
                <h3 className="font-['Poppins'] font-semibold text-2xl text-black mb-2">
                  Reduce Operational Costs
                </h3>
                <p className="font-['Inter'] text-slate-700 text-lg leading-relaxed">
                  Optimize resources and minimize unnecessary manual effort.
                </p>
              </GradientCard>
            </FadeUpReveal>

            <FadeUpReveal delay={140} distance={22} className="flex h-full">
              <GradientCard className="section-stroke-card benefits-stroke-card text-center flex flex-col items-center justify-center transition-all">
                <Target size={45} className="text-[#0b4f4a] mb-4" strokeWidth={1.8} />
                <h3 className="font-['Poppins'] font-semibold text-2xl text-black mb-2">
                  Improve Accuracy
                </h3>
                <p className="font-['Inter'] text-slate-700 text-lg leading-relaxed">
                  Create consistent workflows and reduce errors in routine processes.
                </p>
              </GradientCard>
            </FadeUpReveal>

            <FadeUpReveal delay={0} distance={22} className="flex h-full">
              <GradientCard className="section-stroke-card benefits-stroke-card text-center flex flex-col items-center justify-center transition-all">
                <Zap size={45} className="text-[#0b4f4a] mb-4" strokeWidth={1.8} />
                <h3 className="font-['Poppins'] font-semibold text-2xl text-black mb-2">
                  Boost Productivity
                </h3>
                <p className="font-['Inter'] text-slate-700 text-lg leading-relaxed">
                  Help teams focus on meaningful tasks instead of repetitive work.
                </p>
              </GradientCard>
            </FadeUpReveal>

            <FadeUpReveal delay={70} distance={22} className="flex h-full">
              <GradientCard className="section-stroke-card benefits-stroke-card text-center flex flex-col items-center justify-center transition-all">
                <Eye size={45} className="text-[#0b4f4a] mb-4" strokeWidth={1.8} />
                <h3 className="font-['Poppins'] font-semibold text-2xl text-black mb-2">
                  Better Process Visibility
                </h3>
                <p className="font-['Inter'] text-slate-700 text-lg leading-relaxed">
                  Track workflows and gain better visibility into everyday operations.
                </p>
              </GradientCard>
            </FadeUpReveal>

            <FadeUpReveal delay={140} distance={22} className="flex h-full">
              <GradientCard className="section-stroke-card benefits-stroke-card text-center flex flex-col items-center justify-center transition-all">
                <Sliders size={45} className="text-[#0b4f4a] mb-4" strokeWidth={1.8} />
                <h3 className="font-['Poppins'] font-semibold text-2xl text-black mb-2">
                  Scale with Confidence
                </h3>
                <p className="font-['Inter'] text-slate-700 text-lg leading-relaxed">
                  Build flexible processes that adapt as your business grows.
                </p>
              </GradientCard>
            </FadeUpReveal>
          </div>
        </div>
      </section>


      {/* ========================================================
    7. OUR PROCESS, YOUR PATH TO PROGRESS
    Compact Zigzag Cards + Dashed S-Curve + Red Dots
    ======================================================== */}

      <section className="w-full py-28 md:py-40 bg-[#f8fafc] border-y border-slate-200 overflow-hidden">

        <div className="max-w-[1280px] mx-auto px-6 sm:px-10 lg:px-14">

          {/* Section Heading */}
          <div className="flex flex-col items-center text-center mb-16">

            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-[rgba(15,118,110,0.20)] text-[#0b4f4a] px-5 py-2 rounded-[8.8px] mb-4 font-['Inter'] font-bold text-[12px]">
              <ShieldCheck size={16.2} />
              <span>HOW WE WORK</span>
            </div>

            {/* Title */}
            <TextSplitReveal
              as="h2"
              text="Our Process, Your Path to Progress."
              stagger={50}
              duration={550}
              className="type-section-title font-['Manrope'] font-bold text-black mb-4"
            />

            {/* Description */}
            <p className="font-['Inter'] font-normal text-lg sm:text-2xl md:text-[20.8px] text-[#475569] max-w-4xl leading-[30.4px]">
              From understanding your business needs to delivering the right digital solutions, we follow a structured approach to turn ideas into meaningful results.
            </p>

          </div>

          {/* Zigzag Process Diagram */}
          <div className="relative w-full">

            {/* Dashed S-Curve with smooth left-to-right dashed reveal */}
            <svg
              className="absolute top-0 left-0 w-full h-[348px] pointer-events-none hidden lg:block z-0"
              viewBox="0 0 1030 280"
              preserveAspectRatio="none"
              style={{ overflow: "visible" }}
            >
              {!disableMotion && (
                <defs>
                  <clipPath id="process-curve-reveal" clipPathUnits="userSpaceOnUse">
                    <motion.rect
                      x="-20"
                      y="-120"
                      height="420"
                      initial={{ width: 0 }}
                      whileInView={{ width: 1100 }}
                      viewport={{ once: true, amount: 0.35 }}
                      transition={{ duration: 1.3, ease: [0.22, 1, 0.36, 1] }}
                    />
                  </clipPath>
                </defs>
              )}

              {/* Connecting Dashed Curve */}
              <path
                d="
            M 122.36 16.5
            C 208 -70, 328 -10, 383.98 91.17
            C 450 -10, 570 -50, 645.81 16.5
            C 732 -10, 852 -60, 907.84 96.32
          "
                stroke="#999999"
                strokeWidth="1.6"
                strokeDasharray="5 6"
                fill="none"
                vectorEffect="non-scaling-stroke"
                clipPath={disableMotion ? undefined : "url(#process-curve-reveal)"}
              />

            </svg>

            {/* Process Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-[20px] items-start pt-[24.8px] relative z-10">

              {/* CARD 01 */}
              <div className="relative lg:-rotate-[2deg]">

                {/* Centered red marker + short red stem */}
                <div className="pointer-events-none absolute left-[calc(50%+4px)] -top-[8.6px] z-20 hidden -translate-x-1/2 flex-col items-center lg:flex lg:rotate-[2deg]">
                  <span className="relative flex h-[8.8px] w-[8.8px] items-center justify-center">
                    {!disableMotion && (
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#D01424]/50" />
                    )}
                    <span className="relative h-[8.8px] w-[8.8px] rounded-full bg-[#D01424]" />
                  </span>
                  <span className="h-[8px] w-[1.6px] bg-[#D01424]" />
                </div>

                <FadeUpReveal delay={60} distance={24}>
                  <GradientCard className="process-card flex flex-col items-center text-center">

                    <span className="font-['Manrope'] font-bold text-[28.8px] leading-none text-[#0b4f4a] mb-4">
                      01
                    </span>

                    <h3 className="font-['Poppins'] font-semibold text-[16px] text-black leading-tight mb-3">
                      Discover &amp; Understand
                    </h3>

                    <p className="font-['Inter'] text-[12px] text-[#475569] leading-[1.5] max-w-[260.8px]">
                      We analyze your needs to find the right solutions.
                    </p>

                  </GradientCard>
                </FadeUpReveal>
              </div>

              {/* CARD 02 */}
              <div className="relative lg:translate-y-[92.8px] lg:rotate-[2deg]">

                {/* Centered red marker + short red stem */}
                <div className="pointer-events-none absolute left-[calc(50%-4px)] -top-[8.6px] z-20 hidden -translate-x-1/2 flex-col items-center lg:flex lg:-rotate-[2deg]">
                  <span className="relative flex h-[8.8px] w-[8.8px] items-center justify-center">
                    {!disableMotion && (
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#D01424]/50 [animation-delay:0.4s]" />
                    )}
                    <span className="relative h-[8.8px] w-[8.8px] rounded-full bg-[#D01424]" />
                  </span>
                  <span className="h-[8px] w-[1.6px] bg-[#D01424]" />
                </div>

                <FadeUpReveal delay={180} distance={24}>
                  <GradientCard className="process-card flex flex-col items-center text-center">

                    <span className="font-['Manrope'] font-bold text-[28.8px] leading-none text-[#0b4f4a] mb-4">
                      02
                    </span>

                    <h3 className="font-['Poppins'] font-semibold text-[16px] text-black leading-tight mb-3">
                      Plan &amp; Strategize
                    </h3>

                    <p className="font-['Inter'] text-[12px] text-[#475569] leading-[1.5] max-w-[260.8px]">
                      We define the roadmap, strategy, and right technologies.
                    </p>

                  </GradientCard>
                </FadeUpReveal>
              </div>

              {/* CARD 03 */}
              <div className="relative lg:rotate-[2deg]">

                {/* Centered red marker + short red stem */}
                <div className="pointer-events-none absolute left-[calc(50%-4px)] -top-[8.6px] z-20 hidden -translate-x-1/2 flex-col items-center lg:flex lg:-rotate-[2deg]">
                  <span className="relative flex h-[8.8px] w-[8.8px] items-center justify-center">
                    {!disableMotion && (
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#D01424]/50 [animation-delay:0.8s]" />
                    )}
                    <span className="relative h-[8.8px] w-[8.8px] rounded-full bg-[#D01424]" />
                  </span>
                  <span className="h-[8px] w-[1.6px] bg-[#D01424]" />
                </div>

                <FadeUpReveal delay={300} distance={24}>
                  <GradientCard className="process-card flex flex-col items-center text-center">

                    <span className="font-['Manrope'] font-bold text-[28.8px] leading-none text-[#0b4f4a] mb-4">
                      03
                    </span>

                    <h3 className="font-['Poppins'] font-semibold text-[16px] text-black leading-tight mb-3">
                      Build &amp; Implement
                    </h3>

                    <p className="font-['Inter'] text-[12px] text-[#475569] leading-[1.5] max-w-[260.8px]">
                      We build tailored solutions and refine them at every stage.
                    </p>

                  </GradientCard>
                </FadeUpReveal>
              </div>

              {/* CARD 04 */}
              <div className="relative lg:translate-y-[99.2px] lg:-rotate-[2deg]">

                {/* Centered red marker + short red stem */}
                <div className="pointer-events-none absolute left-[calc(50%+4px)] -top-[8.6px] z-20 hidden -translate-x-1/2 flex-col items-center lg:flex lg:rotate-[2deg]">
                  <span className="relative flex h-[8.8px] w-[8.8px] items-center justify-center">
                    {!disableMotion && (
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#D01424]/50 [animation-delay:1.2s]" />
                    )}
                    <span className="relative h-[8.8px] w-[8.8px] rounded-full bg-[#D01424]" />
                  </span>
                  <span className="h-[8px] w-[1.6px] bg-[#D01424]" />
                </div>

                <FadeUpReveal delay={420} distance={24}>
                  <GradientCard className="process-card flex flex-col items-center text-center">

                    <span className="font-['Manrope'] font-bold text-[28.8px] leading-none text-[#0b4f4a] mb-4">
                      04
                    </span>

                    <h3 className="font-['Poppins'] font-semibold text-[16px] text-black leading-tight mb-3">
                      Deliver &amp; Optimize
                    </h3>

                    <p className="font-['Inter'] text-[12px] text-[#475569] leading-[1.5] max-w-[260.8px]">
                      We support your growth with scalable, evolving solutions.
                    </p>

                  </GradientCard>
                </FadeUpReveal>
              </div>

            </div>

          </div>

        </div>

      </section>


      {/* ========================================================
          8. TESTIMONIALS (Figma: Frame 2147229664)
          ======================================================== */}
      <section className="w-full py-20 md:py-28 bg-[#f7f8fa] border-y border-slate-200">
        <div className="max-w-[1280px] mx-auto px-6 sm:px-10 lg:px-14">
          <div className="flex flex-col items-center text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-[rgba(15,118,110,0.2)] text-[#0b4f4a] px-5 py-2 rounded-[8.8px] mb-4 font-['Inter'] font-bold text-[12px]">
              <ShieldCheck size={16.2} />
              <span>CLIENT EXPERIENCES</span>
            </div>
            <TextSplitReveal
              as="h2"
              text="What Our Clients Say"
              stagger={50}
              duration={550}
              className="type-section-title font-['Manrope'] font-bold text-black mb-4"
            />
            <p className="font-['Inter'] font-normal text-lg sm:text-2xl md:text-[20.8px] text-[#475569] max-w-4xl leading-[30.4px]">
              Real experiences, meaningful partnerships, and digital solutions that make a difference.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-[52px] gap-y-[57.6px]">
            {homeContent.testimonials.items.map((testimonial, index) => (
              <FadeUpReveal
                key={testimonial.name}
                delay={(index % 3) * 75}
                distance={24}
                className="flex h-full"
              >
                <GradientCard className="testimonial-figma-card flex flex-col items-center text-center">
                  <img
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    className="testimonial-avatar mb-5"
                  />
                  <h4 className="font-['Poppins'] font-semibold text-[22.4px] leading-tight text-black mb-3">
                    {testimonial.name}
                  </h4>
                  <p className="font-['Inter'] text-[#5e5e5e] text-[16.8px] leading-[24px]">
                    {testimonial.quote}
                  </p>
                </GradientCard>
              </FadeUpReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================
          9. FAQ SECTION (Figma: Frame 2147229675)
          ======================================================== */}
      <section className="w-full py-20 bg-[#f7f8fa]">
        <div className="max-w-[1152px] mx-auto px-6 sm:px-10">
          <div className="flex flex-col items-center text-center mb-14">
            <div className="inline-flex items-center gap-2 bg-[rgba(15,118,110,0.2)] text-[#0b4f4a] px-5 py-2 rounded-[8.8px] mb-5 font-['Inter'] font-bold text-[12px]">
              <ShieldCheck size={16.2} />
              <span>FAQ</span>
            </div>
            <TextSplitReveal
              as="h2"
              text="Frequently Asked Questions"
              stagger={50}
              duration={550}
              className="type-section-title font-['Manrope'] font-bold text-black mb-4"
            />
            <p className="font-['Inter'] font-normal text-lg md:text-[20.8px] text-[#475569]">
              Everything you need to know about AI KNOTS
            </p>
          </div>

          <div className="flex flex-col">
            {faqs.map((faq, index) => {
              const isOpen = openFaq === index;
              return (
                <div key={faq.q} className="py-5">
                  <button
                    id={`home-faq-button-${index}`}
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : index)}
                    aria-expanded={isOpen}
                    aria-controls={`home-faq-panel-${index}`}
                    className="w-full cursor-pointer rounded-md text-left flex items-center justify-between gap-6 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0b4f4a] focus-visible:ring-offset-2"
                  >
                    <span className="font-['Poppins'] font-semibold text-[17.6px] sm:text-[22.4px] md:text-[25.6px] text-black">
                      {faq.q}
                    </span>
                    <motion.span
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ duration: disableMotion ? 0 : 0.24, ease: [0.22, 1, 0.36, 1] }}
                      className={`shrink-0 flex items-center justify-center rounded-full w-[30.4px] h-[30.4px] transition-colors duration-200 ${
                        isOpen ? "bg-[#d01424] text-white" : "bg-[#c5dbdb] text-black"
                      }`}
                    >
                      {isOpen ? (
                        <Minus size={16.2} strokeWidth={2.5} />
                      ) : (
                        <Plus size={16.2} strokeWidth={2.5} />
                      )}
                    </motion.span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key="faq-content"
                        id={`home-faq-panel-${index}`}
                        role="region"
                        aria-labelledby={`home-faq-button-${index}`}
                        initial={disableMotion ? { opacity: 1, height: "auto" } : { opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={disableMotion ? { opacity: 0, height: 0 } : { opacity: 0, height: 0 }}
                        transition={{ duration: disableMotion ? 0 : 0.28, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="pt-5 pr-10 text-[#313132] font-['Inter'] text-lg md:text-[19.2px] leading-[1.65]">
                          {faq.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ========================================================
          10. BOTTOM CALL TO ACTION STRIP
          ======================================================== */}
      {/* <section className="w-full py-16 bg-[#0b4f4a] text-white text-center">
        <div className="max-w-[1200px] mx-auto px-4 flex flex-col items-center gap-6">
          <h2 className="type-section-title font-['Manrope'] font-bold">
            Ready to Accelerate Your Business Growth?
          </h2>
          <p className="font-['Inter'] text-lg md:text-xl text-teal-100 max-w-2xl leading-relaxed">
            Let&apos;s build intelligent digital solutions together. Get in touch with our team today.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-3 bg-white text-[#0b4f4a] hover:bg-teal-50 font-['Poppins'] font-semibold text-lg md:text-xl px-10 py-4 rounded-[20px] shadow-lg transition-all transform hover:-translate-y-0.5"
          >
            <span>Get Started Now</span>
            <ArrowRight size={22} />
          </Link>
        </div>
      </section> */}
    </div>
  );
}
