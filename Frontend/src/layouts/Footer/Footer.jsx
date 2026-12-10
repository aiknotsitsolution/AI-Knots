import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUp, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { SITE_CONFIG } from "../../constants/siteConfig";
import { selectTheme } from "../../store/selectors";

const BACK_TO_TOP_RADIUS = 27;
const BACK_TO_TOP_CIRCUMFERENCE = 2 * Math.PI * BACK_TO_TOP_RADIUS;

const FOOTER_SERVICE_COLUMNS = [
  [
    { label: "Branding", path: "/services/branding" },
    { label: "UI/UX Design", path: "/services/ui-ux-design" },
    { label: "Graphic Design", path: "/services/graphic-design" },
    { label: "Custom ERP Software", path: "/services/custom-erp-software" },
    { label: "Ai & Machine Learning", path: "/services/ai-machine-learning" },
    { label: "Social Media Marketing", path: "/services/social-media-marketing" },
    { label: "Mobile App Development", path: "/services/mobile-app-development" },
  ],
  [
    { label: "E-Commerce", path: "/services/e-commerce" },
    { label: "SEO Services", path: "/services/seo-services" },
    { label: "Cloud Service", path: "/services/cloud-service" },
    { label: "Local Marketing", path: "/services/local-marketing" },
    { label: "Paid Advertising", path: "/services/paid-advertising" },
    { label: "Software Development", path: "/services/software-development" },
    { label: "Web Design & Development", path: "/services/web-design-development" },
  ],
];

const SOCIAL_LINKS = SITE_CONFIG.socialLinks;

export default function Footer() {
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const isDark = useSelector(selectTheme) === "dark";
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const updateScrollState = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;

      setShowBackToTop(scrollTop > 160);
      setScrollProgress(
        docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0
      );
    };

    updateScrollState();
    window.addEventListener("scroll", updateScrollState, {
      passive: true,
    });
    window.addEventListener("resize", updateScrollState, {
      passive: true,
    });
    return () => {
      window.removeEventListener("scroll", updateScrollState);
      window.removeEventListener("resize", updateScrollState);
    };
  }, []);

  return (
    <footer className="w-full border-t border-[#f2f2f2] bg-white pt-[52px]">
      <div className="mx-auto max-w-[1304px] px-6 pb-8">
        {/* Top Callout Heading */}
        <div className="text-center">
          <h2 className="type-section-title text-[clamp(1.36rem,2.3vw,1.98rem)] font-['Manrope'] font-bold text-black tracking-tight leading-[1.15]">
            Build Your Future with Smarter Technology.
          </h2>
        </div>

        {/* Divider */}
        {/* <hr className="border-0 border-t border-[#f2f2f2] mt-[30.4px]" /> */}
        <hr className="w-full h-[1px] min-h-[1px] border-0 bg-[#d1d5db] mt-[38px]" />

        {/* 5 Column Grid - Figma proportions */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[270fr_120fr_410fr_230fr] gap-x-[36px] gap-y-12 mt-[36px] text-center">
          {/* Col 1: Brand & Description */}
          <div className="flex flex-col items-center gap-6 text-center">
            <Link to="/" className="inline-block">
              <img
                src={isDark ? "/logo-darktheme.webp" : "/logo-lighttheme.webp"}
                alt="AI KNOTS IT Solution"
                className="h-[80px] w-auto object-contain"
              />
            </Link>
            <p className="w-full text-left font-['Outfit'] font-normal text-[15.2px] text-[#475569] leading-[1.45]">
              We help businesses transform and grow through innovative technology,
              smart digital solutions, and intelligent automation that simplify operations
              and drive lasting results.
            </p>
          </div>

          {/* Col 2: Quick Links */}
          <div className="flex flex-col items-center gap-4 text-center">
            <h3 className="w-full text-left font-['Outfit'] font-semibold text-[18.4px] sm:text-[19.2px] text-black">
              Quick Links
            </h3>
            <ul className="flex w-full flex-col items-start gap-3 text-left font-['Outfit'] font-normal text-[15.2px] text-[#475569]">
              <li>
                <Link to="/" className="hover:text-[#0b4f4a] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/blog" className="hover:text-[#0b4f4a] transition-colors">
                  Blog
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-[#0b4f4a] transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#0b4f4a] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/recent-work" className="hover:text-[#0b4f4a] transition-colors">
                  Recent Work
                </Link>
              </li>
              <li>
                <Link to="/ai-technology" className="hover:text-[#0b4f4a] transition-colors">
                  AI Technology
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Our Services */}
          <div className="flex flex-col items-start gap-4 text-left sm:col-span-2 lg:col-span-1">
            <h3 className="w-full text-left font-['Outfit'] font-semibold text-[18.4px] sm:text-[19.2px] text-black">
              Our Services
            </h3>
            <div className="grid w-full grid-cols-1 gap-x-6 gap-y-2 sm:grid-cols-2">
              {FOOTER_SERVICE_COLUMNS.map((column, colIndex) => (
                <ul
                  key={colIndex}
                  className="flex w-full flex-col items-start gap-2 text-left font-['Outfit'] font-normal text-[14.6px] text-[#475569]"
                >
                  {column.map((item) => (
                    <li key={item.path}>
                      <Link
                        to={item.path}
                        className="hover:text-[#0b4f4a] transition-colors"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          </div>

          {/* Col 4: Contact & Social */}
          <div className="flex flex-col items-start gap-5 text-left">
            <div className="flex w-full flex-col items-start gap-3 text-left">
              <h3 className="w-full text-left font-['Outfit'] font-semibold text-[18.4px] sm:text-[19.2px] text-black">
                Contact
              </h3>
              <a
                href="https://maps.google.com/?q=AI+Knots+IT+Solution,+103+Goyal+Vihar,+Plot+No+31-C,+Zone+2,+MP+Nagar,+Bhopal,+Madhya+Pradesh+462011"
                target="_blank"
                rel="noreferrer"
                className="group flex w-full items-start gap-2.5 text-left font-['Outfit'] text-[14.6px] leading-[1.5] text-[#475569] transition-all duration-200 hover:-translate-y-0.5 hover:text-[#0b4f4a] hover:underline"
              >
                <MapPin size={16} className="mt-1 shrink-0 text-[#0b4f4a] transition-transform duration-200 group-hover:scale-110" />
                <span>
                  103, Goyal Vihar, Plot No 31-C, Zone 2, M.P. Nagar, Bhopal -
                  462011, Madhya Pradesh, India
                </span>
              </a>
              <a
                href="tel:+919630466070"
                className="group flex items-center gap-2.5 text-left font-['Outfit'] text-[14.6px] text-[#475569] transition-all duration-200 hover:-translate-y-0.5 hover:text-[#0b4f4a] hover:underline"
              >
                <Phone size={16} className="shrink-0 text-[#0b4f4a] transition-transform duration-200 group-hover:scale-110" />
                <span>+91 9630466070</span>
              </a>
              <a
                href="mailto:support@aiknotsit.com"
                className="group flex items-center gap-2.5 text-left font-['Outfit'] text-[14.6px] text-[#475569] transition-all duration-200 hover:-translate-y-0.5 hover:text-[#0b4f4a]"
              >
                <Mail size={16} className="shrink-0 text-[#0b4f4a] transition-transform duration-200 group-hover:scale-110" />
                <span className="break-all underline decoration-transparent transition-colors group-hover:decoration-current">
                  support@aiknotsit.com
                </span>
              </a>
            </div>

            {/* Social Icons */}
            <div className="flex w-full flex-col items-start gap-3 text-left">
              <h4 className="w-full text-left font-['Outfit'] font-semibold text-[15.2px] text-black">
                Social
              </h4>
              <div className="flex flex-wrap items-center justify-start gap-2.5">
                {SOCIAL_LINKS.map((item) => (
                  <a
                    key={item.name}
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={item.name}
                    title={item.name}
                    className="group inline-flex size-9 items-center justify-center rounded-xl border border-[#0b4f4a]/15 bg-[#e2eee8] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0b4f4a] hover:bg-[#0b4f4a] hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0b4f4a]/40 dark:border-[#24434b] dark:hover:border-[#0d9488]"
                  >
                    <img
                      src={item.icon}
                      alt={item.name}
                      className="size-[18px] object-contain opacity-80 transition-[filter,opacity] duration-200 group-hover:opacity-100 group-hover:brightness-0 group-hover:invert dark:opacity-90 dark:brightness-0 dark:invert"
                    />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

      </div>

      <div className="w-full border-t border-slate-200">
        <div className="mx-auto flex max-w-[1304px] flex-col items-center justify-between gap-3 px-6 py-5 pb-24 text-center sm:flex-row sm:pb-6 sm:pr-40 sm:text-left">
          <p className="font-['Inter'] text-sm text-[#475569]">
            © 2026{" "}
            <Link
              to="/"
              className="inline-block font-semibold transition-all duration-200 hover:-translate-y-0.5 hover:text-[#0b4f4a] hover:underline"
            >
              AI Knots IT Solution
            </Link>
            . All rights reserved.
          </p>
          <nav
            aria-label="Footer legal links"
            className="flex flex-wrap justify-center gap-x-6 gap-y-2 font-['Inter'] text-sm text-[#475569] sm:justify-end"
          >
            <Link
              to="/privacy-policy"
              className="inline-block transition-all duration-200 hover:-translate-y-0.5 hover:text-[#0b4f4a] hover:underline"
            >
              Privacy Policy
            </Link>
            <Link
              to="/terms-of-service"
              className="inline-block transition-all duration-200 hover:-translate-y-0.5 hover:text-[#0b4f4a] hover:underline"
            >
              Terms of Service
            </Link>
            <Link
              to="/cookie-policy"
              className="inline-block transition-all duration-200 hover:-translate-y-0.5 hover:text-[#0b4f4a] hover:underline"
            >
              Cookie Policy
            </Link>
          </nav>
        </div>
      </div>

      <div className="fixed bottom-4 right-4 z-[60] flex items-center gap-3 sm:bottom-6 sm:right-6">
        <a
          href="https://wa.me/919630466070"
          target="_blank"
          rel="noreferrer"
          aria-label="Chat with us on WhatsApp"
          title="Chat with us"
          className="group flex size-[60px] items-center justify-center rounded-full bg-[#0b4f4a] text-white shadow-xl transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#083a36] hover:shadow-2xl"
        >
          <MessageCircle
            size={30}
            strokeWidth={2}
            className="transition-transform duration-200 group-hover:scale-110"
            aria-hidden="true"
          />
        </a>
        <AnimatePresence>
          {showBackToTop && (
            <motion.button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              aria-label="Back to top"
              title="Back to top"
              initial={reduceMotion ? false : { opacity: 0, scale: 0.85, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.85, y: 12 }}
              transition={{ duration: reduceMotion ? 0 : 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="group relative flex size-[60px] items-center justify-center rounded-full bg-[#0b4f4a] text-white shadow-xl transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#083a36] hover:shadow-2xl"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 60 60"
                className="pointer-events-none absolute inset-0 size-full -rotate-90"
              >
                <circle
                  cx="30"
                  cy="30"
                  r={BACK_TO_TOP_RADIUS}
                  fill="none"
                  stroke="rgba(255, 255, 255, 0.2)"
                  strokeWidth="2.5"
                />
                <circle
                  cx="30"
                  cy="30"
                  r={BACK_TO_TOP_RADIUS}
                  fill="none"
                  stroke="#5eead4"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeDasharray={BACK_TO_TOP_CIRCUMFERENCE}
                  strokeDashoffset={BACK_TO_TOP_CIRCUMFERENCE * (1 - scrollProgress)}
                />
              </svg>
              <ArrowUp
                size={28}
                strokeWidth={2}
                className="relative z-10 transition-transform duration-200 group-hover:scale-110"
                aria-hidden="true"
              />
            </motion.button>
          )}
        </AnimatePresence>
      </div>
    </footer>
  );
}
