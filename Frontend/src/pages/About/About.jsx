
import React from "react";
import { Link } from "react-router-dom";
import {
  ShieldCheck,
  Target,
  Award,
  Users,
  Lightbulb,
  ArrowRight,
  TrendingUp,
  Headphones,
  Brain,
  Network,
  FileText,
  RefreshCw,
  Telescope,
} from "lucide-react";
import GradientCard from "../../components/Cards/GradientCard";
import { PageMeta } from "../../components/Sections";
import RollingText from "../../components/Animations/RollingText";
import PixelCurtainImage from "../../components/Animations/PixelCurtainImage";
import { aboutContent } from "../../data/fallbackData";

export default function About() {
  const whyAiKnots = [
    {
      title: "Tailored Solutions",
      desc: "Built around your unique business needs.",
      icon: <Lightbulb size={37.5} strokeWidth={1.8} className="text-[#0b4f4a]" />,
    },
    {
      title: "Creative Thinking",
      desc: "Fresh ideas backed by clear strategy.",
      icon: <Brain size={37.5} strokeWidth={1.8} className="text-[#0b4f4a]" />,
    },
    {
      title: "Reliable Support",
      desc: "Support that continues beyond delivery.",
      icon: <Headphones size={37.5} strokeWidth={1.8} className="text-[#0b4f4a]" />,
    },
    {
      title: "Connected Expertise",
      desc: "Technology, Marketing & Business Solutions.",
      icon: <Network size={37.5} strokeWidth={1.8} className="text-[#0b4f4a]" />,
    },
  ];

  const coreValues = [
    {
      title: "Innovation",
      desc: "Embracing new ideas and better ways of working.",
      icon: <Lightbulb size={37.5} strokeWidth={1.8} className="text-[#0b4f4a]" />,
    },
    {
      title: "Integrity",
      desc: "Building relationships through honesty and transparency.",
      icon: <ShieldCheck size={37.5} strokeWidth={1.8} className="text-[#0b4f4a]" />,
    },
    {
      title: "Collaboration",
      desc: "Working closely with clients to achieve shared goals.",
      icon: <Users size={37.5} strokeWidth={1.8} className="text-[#0b4f4a]" />,
    },
    {
      title: "Excellence",
      desc: "Maintaining quality in every detail, every step of the way.",
      icon: <Award size={37.5} strokeWidth={1.8} className="text-[#0b4f4a]" />,
    },
    {
      title: "Growth",
      desc: "Continuously learning, improving, and evolving.",
      icon: <TrendingUp size={37.5} strokeWidth={1.8} className="text-[#0b4f4a]" />,
    },
  ];

  const approachSteps = [
    {
      title: "Understand",
      desc: "Learn about your business and its challenges.",
      icon: <Brain size={37.5} strokeWidth={1.8} className="text-[#0b4f4a]" />,
    },
    {
      title: "Strategize",
      desc: "Identify the right approach and technology.",
      icon: <FileText size={37.5} strokeWidth={1.8} className="text-[#0b4f4a]" />,
    },
    {
      title: "Create",
      desc: "Develop solutions that address your needs.",
      icon: <RefreshCw size={37.5} strokeWidth={1.8} className="text-[#0b4f4a]" />,
    },
    {
      title: "Grow",
      desc: "Support improvements as your business evolves.",
      icon: <TrendingUp size={37.5} strokeWidth={1.8} className="text-[#0b4f4a]" />,
    },
  ];

  const leadershipTeam = [
    {
      name: "Ghulam Haider",
      title: "(Founder)",
      experience: "15+ Years of Experience",
      desc: "A visionary leader with 15+ years of experience in IT and digital transformation.",
      avatar: "/leadership/ghulam-haider.webp",
    },
    {
      name: "Rakesh Nagar",
      title: "(Chief Executive)",
      experience: "15+ Years of Experience",
      desc: "Strategic leader with over 15 years of experience in driving business growth and innovation.",
      avatar: "/leadership/rakesh-nagar.webp",
    },
    {
      name: "Alquma Jabeen",
      title: "(Managing Director)",
      experience: "7+ Years of Experience",
      desc: "With over 7 years of expertise in the Banking sector and 3+ years of experience in Business Process Outsourcing (BPO).",
      avatar: "/leadership/alquma-jabeen.webp",
    },
    {
      name: "Azhar Uddin",
      title: "(Chief Technical)",
      experience: "7+ Years of Experience",
      desc: "Leading technical innovation, architecture, and engineering teams to deliver cutting-edge solutions.",
      avatar: "/leadership/azhar-uddin.webp",
    },
  ];

  return (
    <div className="w-full bg-white flex flex-col items-center">
      <PageMeta
        title={aboutContent.meta.title}
        description={aboutContent.meta.description}
        canonicalPath="/about"
      />

{/* 1. WHO WE ARE SECTION */}
<section className="w-full pt-16 md:pt-24 pb-16 md:pb-20 bg-white">
  <div className="max-w-[1280px] mx-auto px-6 sm:px-10 lg:px-14">
    <div className="flex flex-col items-center text-center mb-12 md:mb-16">
      <div className="inline-flex items-center gap-2 bg-[rgba(15,118,110,0.2)] text-[#0b4f4a] px-5 py-2 rounded-[8.8px] mb-4 font-['Inter'] font-bold text-[12px]">
        <ShieldCheck size={16.2} />
        <span>WHO WE ARE</span>
      </div>

      <h1 className="font-['Manrope'] font-bold text-black mb-4 leading-tight">
        Technology that moves your business forward.
      </h1>

      <p className="font-['Inter'] font-normal text-lg sm:text-xl md:text-[19.2px] text-[#475569] max-w-4xl leading-[28.8px]">
        AI Knots helps businesses thrive in the digital world through innovative technology, creative thinking, and strategic solutions that simplify processes and strengthen brands.
      </p>
    </div>

    {/* Main Content + Image */}
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">

      <div className="lg:col-span-7 flex flex-col items-start gap-5">
        <h2 className="type-section-title font-['Manrope'] font-bold text-black leading-snug">
          Building Smarter Digital Experiences That Move Businesses Forward with Innovation and Excellence.
        </h2>

        <p className="font-['Inter'] font-normal text-base md:text-[17.6px] text-slate-700 leading-relaxed">
          At AI Knots, we believe technology should do more than solve problems — it should create opportunities. We bring together innovation, creativity, and technical expertise to help businesses simplify operations, strengthen their digital presence, and achieve their goals. From building powerful digital platforms to developing intelligent business solutions, we focus on creating meaningful technology that delivers lasting value and prepares businesses for tomorrow&apos;s{" "}
          <strong className="text-black font-semibold">
            ever-changing digital world with confidence and growth.
          </strong>
        </p>

        <p className="font-['Inter'] font-normal text-base md:text-[17.6px] text-slate-700 leading-relaxed">
          We believe every business has unique needs and goals, which is why we emphasize solutions that align with its vision and support its growth.
        </p>
      </div>

      <div className="lg:col-span-5 flex justify-center">
        <div className="w-full max-w-[480px] h-[352px] sm:h-[336px] rounded-[4px] overflow-hidden shadow-xl bg-slate-100 border border-slate-200">
          <img
            src="/who-we-are.webp"
            alt="AI Knots Team Collaboration"
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </div>

    {/* Full Width Last Paragraph */}
    <div className="w-full mt-6 md:mt-8">
      <p className="font-['Inter'] font-normal text-base md:text-[17.6px] text-slate-700 leading-relaxed">
        Our approach brings together creativity and technical expertise to turn challenges into opportunities and ideas into practical solutions. As technology continues to evolve, we remain focused on helping businesses adapt, improve, and move forward. We strive to create solutions that not only meet today&apos;s needs but also prepare businesses for tomorrow&apos;s ever-changing digital world with confidence and growth.
      </p>
    </div>

  </div>
</section>


      {/* 2. WHY AI KNOTS */}
      <section className="w-full py-16 md:py-20 bg-[#f8fafc] border-y border-slate-200">
        <div className="max-w-[1280px] mx-auto px-6 sm:px-10 lg:px-14">
          <div className="flex flex-col items-center text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-[rgba(15,118,110,0.2)] text-[#0b4f4a] px-5 py-2 rounded-[8.8px] mb-4 font-['Inter'] font-bold text-[12px]">
              <ShieldCheck size={16.2} />
              <span>WHY AI KNOTS</span>
            </div>
            <h2 className="type-section-title font-['Manrope'] font-bold text-black mb-4">
              The Right Thinking Behind Every Solution.
            </h2>
            <p className="font-['Inter'] font-normal text-base md:text-[17.6px] text-[#475569] max-w-full leading-relaxed">
              We combine creative ideas, technical expertise, and a practical approach to deliver solutions that make a difference.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyAiKnots.map((item, idx) => (
              <GradientCard
                key={idx}
                className="automation-figma-card p-8 flex flex-col items-center text-center min-h-[179.2px] shadow-[0px_4px_20px_rgba(0,0,0,0.06)]"
              >
                <div className="p-3.5  rounded-2xl">{item.icon}</div>
                <h3 className="font-['Manrope'] font-bold text-xl text-black mb-2">
                  {item.title}
                </h3>
                <p className="font-['Inter'] text-[#475569] text-sm md:text-base leading-relaxed">
                  {item.desc}
                </p>
              </GradientCard>
            ))}
          </div>
        </div>
      </section>

      {/* 3. MISSION & VISION */}
      <section className="w-full py-16 md:py-20 bg-white">
        <div className="max-w-[1280px] mx-auto px-6 sm:px-10 lg:px-14">
          <div className="flex flex-col items-center text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-[rgba(15,118,110,0.2)] text-[#0b4f4a] px-5 py-2 rounded-[8.8px] mb-4 font-['Inter'] font-bold text-[12px]">
              <ShieldCheck size={16.2} />
              <span>Innovating Today, Inspiring Tomorrow.</span>
            </div>
            <h2 className="type-section-title font-['Manrope'] font-bold text-black mb-4">
              Our Mission &amp; Vision
            </h2>
            <p className="font-['Inter'] font-normal text-base md:text-[17.6px] text-[#475569] max-w-full leading-relaxed">
              Our mission is to simplify business challenges through innovative technology, while our vision is to create a smarter, more connected digital future where businesses can grow, adapt, and succeed with confidence.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <GradientCard className="section-stroke-card p-8 md:p-10 flex flex-col items-start min-h-[208px]">
              <div className="p-4  rounded-2xl mb-6">
                <Target className="w-10 h-10 text-[#0b4f4a]" />
              </div>
              <h3 className="font-['Manrope'] font-bold text-2xl md:text-3xl text-black mb-4">
                Our Mission
              </h3>
              <p className="font-['Inter'] text-[#475569] text-base md:text-[15px] leading-relaxed">
                To empower businesses with practical technology and innovative digital solutions that simplify everyday operations, solve complex challenges, improve efficiency, and create new opportunities for sustainable growth.
              </p>
            </GradientCard>

            <GradientCard className="section-stroke-card p-8 md:p-10 flex flex-col items-start min-h-[208px]">
              <div className="p-4  rounded-2xl mb-6">
                <Telescope className="w-10 h-10 text-[#0b4f4a]" />
              </div>
              <h3 className="font-['Manrope'] font-bold text-2xl md:text-3xl text-black mb-4">
                Our Vision
              </h3>
              <p className="font-['Inter'] text-[#475569] text-base md:text-[15px] leading-relaxed">
                To become a trusted technology partner, helping businesses embrace innovation, simplify processes, and build a smarter, connected, and digitally empowered future through practical solutions that drive growth and success.
              </p>
            </GradientCard>
          </div>
        </div>
      </section>

      {/* 4. CORE VALUES */}
      <section className="w-full py-16 md:py-20 bg-[#f8fafc] border-y border-slate-200">
        <div className="max-w-[1200px] mx-auto px-6 sm:px-10 lg:px-14">
          <div className="flex flex-col items-center text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-[rgba(15,118,110,0.2)] text-[#0b4f4a] px-5 py-2 rounded-[8.8px] mb-4 font-['Inter'] font-bold text-[12px]">
              <ShieldCheck size={16.2} />
              <span>WHAT GUIDES US</span>
            </div>
            <h2 className="type-section-title font-['Manrope'] font-bold text-black mb-4">
              Our Core Values
            </h2>
            <p className="font-['Inter'] font-normal text-base md:text-[17.6px] text-[#475569] max-w-full leading-relaxed">
              The principles that guide our work, shape our decisions, and drive us to deliver meaningful technology solutions.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
            {coreValues.slice(0, 3).map((val, idx) => (
              <GradientCard
                key={idx}
                className="section-stroke-card p-7 flex flex-col items-center text-center min-h-[168px]"
              >
                <div className="mb-4">{val.icon}</div>
                <h4 className="font-['Manrope'] font-bold text-xl text-black mb-2">
                  {val.title}
                </h4>
                <p className="font-['Inter'] text-[#475569] text-sm md:text-base leading-relaxed">
                  {val.desc}
                </p>
              </GradientCard>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-3xl mx-auto">
            {coreValues.slice(3).map((val, idx) => (
              <GradientCard
                key={idx + 3}
                className="section-stroke-card p-7 flex flex-col items-center text-center min-h-[168px]"
              >
                <div className="mb-4">{val.icon}</div>
                <h4 className="font-['Manrope'] font-bold text-xl text-black mb-2">
                  {val.title}
                </h4>
                <p className="font-['Inter'] text-[#475569] text-sm md:text-base leading-relaxed">
                  {val.desc}
                </p>
              </GradientCard>
            ))}
          </div>
        </div>
      </section>

      {/* 5. OUR APPROACH */}
      <section className="w-full py-16 md:py-20 bg-white">
        <div className="max-w-[1280px] mx-auto px-6 sm:px-10 lg:px-14">
          <div className="flex flex-col items-center text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-[rgba(15,118,110,0.2)] text-[#0b4f4a] px-5 py-2 rounded-[8.8px] mb-4 font-['Inter'] font-bold text-[12px]">
              <ShieldCheck size={16.2} />
              <span>WHAT GUIDES US</span>
            </div>
            <h2 className="type-section-title font-['Manrope'] font-bold text-black mb-4">
              Our Approach
            </h2>
            <p className="font-['Inter'] font-normal text-base md:text-[17.6px] text-[#475569] max-w-full leading-relaxed">
              A structured, transparent methodology designed to solve business problems and deliver high-impact results.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {approachSteps.map((step, idx) => (
              <GradientCard
                key={idx}
                className="section-stroke-card p-7 flex flex-col items-center text-center min-h-[160px]"
              >
                <div className="p-3.5  rounded-2xl">{step.icon}</div>
                <h3 className="font-['Manrope'] font-bold text-xl text-black mb-2">
                  {step.title}
                </h3>
                <p className="font-['Inter'] text-[#475569] text-sm md:text-base leading-relaxed">
                  {step.desc}
                </p>
              </GradientCard>
            ))}
          </div>
        </div>
      </section>

      {/* 6. MEET OUR TEAM */}
      <section className="w-full py-16 md:py-20 bg-[#f8fafc] border-y border-slate-200">
        <div className="max-w-[1280px] mx-auto px-6 sm:px-10 lg:px-14">
          <div className="flex flex-col items-center text-center mb-10">
            <div className="inline-flex items-center gap-2 bg-[rgba(15,118,110,0.2)] text-[#0b4f4a] px-5 py-2 rounded-[8.8px] mb-4 font-['Inter'] font-bold text-[12px]">
              <ShieldCheck size={16.2} />
              <span>THE PEOPLE BEHIND THE WORK</span>
            </div>
            <h2 className="type-section-title font-['Manrope'] font-bold text-black mb-4">
              Meet Our Team
            </h2>
          </div>

          <div className="w-full max-w-6xl mx-auto rounded-[19.2px] overflow-hidden shadow-lg border border-slate-200">
            <PixelCurtainImage
              src="/team-group.webp"
              alt="AI Knots Team"
              className="w-full"
              imageClassName="h-auto w-full object-cover"
            />
          </div>
        </div>
      </section>

      
{/* 7. MEET OUR LEADERSHIP */}
<section className="w-full py-14 md:py-16 bg-[#f6f7f9]">
  <div className="max-w-[1160px] mx-auto px-5 sm:px-8 lg:px-12">

    {/* Section Heading */}
    <div className="flex flex-col items-center text-center mb-8 md:mb-9">

      <div className="inline-flex items-center gap-2 bg-[#dcebe8] text-[#0b4f4a] px-4 py-1.5 rounded-lg mb-3 font-['Inter'] font-bold text-[12px]">
        <ShieldCheck size={12} />
        <span>WHAT GUIDES US</span>
      </div>

      <h2 className="type-section-title font-['Manrope'] font-bold text-black mb-3">
        Meet Our Leadership
      </h2>

      <p className="font-['Inter'] text-base md:text-lg text-[#475569]">
        The visionaries driving <strong>AI KNOTS</strong> toward innovation and excellence
      </p>
    </div>

    {/* Leadership Cards */}
    <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-[1024px] mx-auto">

      {leadershipTeam.map((leader, idx) => (
        <GradientCard
          key={idx}
          className="section-stroke-card w-full min-h-[156px] p-5 md:p-6 flex flex-col sm:flex-row items-center sm:items-start gap-4 md:gap-5 text-center sm:text-left"
        >

          {/* Profile Image */}
          <div className="w-32 h-32 md:w-[113.6px] md:h-[125.6px] rounded-lg overflow-hidden shrink-0 border border-slate-200">
            <img
              src={leader.avatar}
              alt={leader.name}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Content */}
          <div className="flex flex-col flex-1 min-w-0">

            <h3 className="font-['Manrope'] font-bold text-lg md:text-[15px] text-black leading-snug">
              {leader.name}
              <span className="font-normal text-sm md:text-[13px] text-[#333] ml-2">
                {leader.title}
              </span>
            </h3>

            <p className="font-['Inter'] text-[12px] text-[#333] mt-2 mb-2">
              {leader.experience}
            </p>

            <p className="font-['Inter'] text-[12px] text-[#333] leading-[1.55]">
              {leader.desc}
            </p>

          </div>
        </GradientCard>
      ))}

    </div>
  </div>
</section>

      {/* 8. CTA BANNER */}
      <section className="w-full bg-[#c9dede] py-16 md:py-20 text-black">
        <div className="max-w-[1280px] mx-auto px-6 sm:px-10 lg:px-14 flex flex-col items-center text-center">
          <div className="inline-flex items-center gap-2 bg-[rgba(15,118,110,0.2)] text-[#0b4f4a] px-5 py-2 rounded-[8.8px] mb-4 font-['Inter'] font-bold text-[12px]">
            <ShieldCheck size={12} />
            <span>LET&apos;S BUILD SOMETHING MEANINGFUL</span>
          </div>

          <h2 className="type-section-title font-['Manrope'] font-bold leading-tight mb-5 max-w-4xl">
            Your Next Big Idea Deserves the Right Technology Partner.
          </h2>

          <p className="type-lead font-['Inter'] font-normal text-gray-700 max-w-3xl mb-10">
            Let&apos;s discuss your goals and find the right digital solutions to move your business forward.
          </p>

          <Link
            to="/contact"
            className="group inline-flex items-center gap-3  bg-[#0b4f4a] text-white hover: font-['Poppins'] font-semibold text-xl px-10 py-5 rounded-[17.6px] shadow-lg transition-all transform hover:-translate-y-0.5"
          >
            <RollingText text="Start a Conversation" hoverText="Let's talk" />
            <ArrowRight size={17.5} />
          </Link>
        </div>
      </section>
    </div>
  );
}