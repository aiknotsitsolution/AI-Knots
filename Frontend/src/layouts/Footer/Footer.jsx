import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { ArrowUp, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { servicesMegaMenu } from "../../data/navigationData";
import { selectTheme } from "../../store/selectors";

export default function Footer() {
  const [showBackToTop, setShowBackToTop] = useState(false);
  const isDark = useSelector(selectTheme) === "dark";

  useEffect(() => {
    const updateBackToTopVisibility = () => {
      setShowBackToTop(window.scrollY > 160);
    };

    updateBackToTopVisibility();
    window.addEventListener("scroll", updateBackToTopVisibility, {
      passive: true,
    });
    return () =>
      window.removeEventListener("scroll", updateBackToTopVisibility);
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
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[270fr_120fr_410fr_150fr_230fr] gap-x-[36px] gap-y-12 mt-[36px] text-center">
          {/* Col 1: Brand & Description */}
          <div className="flex flex-col items-center gap-6 text-center">
            <Link to="/" className="inline-block">
              <img
                src={isDark ? "/logo-darktheme.png" : "/logo-lighttheme.png"}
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
                  Ai technology
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Our Services (matches Header Services mega-menu) */}
          <div className="flex flex-col items-start gap-4 text-left sm:col-span-2 lg:col-span-1">
            <h3 className="w-full text-left font-['Outfit'] font-semibold text-[18.4px] sm:text-[19.2px] text-black">
              Our Services
            </h3>
            <div className="grid w-full grid-cols-1 gap-x-6 gap-y-5 sm:grid-cols-2">
              <div className="flex flex-col gap-5">
                {[servicesMegaMenu[0], servicesMegaMenu[2]].map((category) => (
                  <div key={category.heading} className="w-full">
                    <h4 className="mb-2 w-full text-left font-['Outfit'] text-xs font-semibold uppercase tracking-wide text-[#0b4f4a]">
                      {category.heading}
                    </h4>
                    <ul className="flex w-full flex-col items-start gap-2 text-left font-['Outfit'] font-normal text-[14.6px] text-[#475569]">
                      {category.items.map((item) => (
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
                  </div>
                ))}
              </div>
              <div className="w-full">
                <h4 className="mb-2 w-full text-left font-['Outfit'] text-xs font-semibold uppercase tracking-wide text-[#0b4f4a]">
                  {servicesMegaMenu[1].heading}
                </h4>
                <ul className="flex w-full flex-col items-start gap-2 text-left font-['Outfit'] font-normal text-[14.6px] text-[#475569]">
                  {servicesMegaMenu[1].items.map((item) => (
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
              </div>
            </div>
          </div>

          {/* Col 4: Legal & Policies */}
          <div className="flex flex-col items-center gap-4 text-center">
            <h3 className="w-full text-left font-['Outfit'] font-semibold text-[18.4px] sm:text-[19.2px] text-black">
              Legal &amp; Policies
            </h3>
            <ul className="flex w-full flex-col items-start gap-3 text-left font-['Outfit'] font-normal text-[15.2px] text-[#475569]">
              <li>
                <Link to="/cookie-policy" className="hover:text-[#0b4f4a] transition-colors">
                  Cookie Policy
                </Link>
              </li>
              <li>
                <Link to="/privacy-policy" className="hover:text-[#0b4f4a] transition-colors">
                  Legal Center
                </Link>
              </li>
              <li>
                <Link to="/privacy-policy" className="hover:text-[#0b4f4a] transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms-of-service" className="hover:text-[#0b4f4a] transition-colors">
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 5: Contact & Social */}
          <div className="flex flex-col items-center gap-4 text-center">
            <div className="flex flex-col items-center gap-3 w-full text-center">
              <h3 className="font-['Outfit'] font-semibold text-[18.4px] sm:text-[19.2px] text-black">
                Contact
              </h3>
              <a
                href="https://maps.google.com/?q=AI+Knots+IT+Solution,+103+Goyal+Vihar,+Plot+No+31-C,+Zone+2,+MP+Nagar,+Bhopal,+Madhya+Pradesh+462011"
                target="_blank"
                rel="noreferrer"
                className="group flex w-full items-start gap-2 text-left text-[15.2px] text-[#475569] transition-all duration-200 hover:-translate-y-0.5 hover:text-[#0b4f4a] hover:underline"
              >
                <MapPin size={15.2} className="mt-1 shrink-0 text-[#0b4f4a] transition-transform duration-200 group-hover:scale-110" />
                <span>
                  103, Goyal Vihar, Plot No 31-C, Zone 2, M.P. Nagar, Bhopal -
                  462011, Madhya Pradesh, India
                </span>
              </a>
              <a
                href="tel:+919630466070"
                className="group flex items-center justify-center gap-2 text-[15.2px] text-[#475569] transition-all duration-200 hover:-translate-y-0.5 hover:text-[#0b4f4a] hover:underline"
              >
                <Phone size={15.2} className="shrink-0 text-[#0b4f4a] transition-transform duration-200 group-hover:scale-110" />
                <span>+91 9630466070</span>
              </a>
              <a
                href="mailto:support@aiknotsit.com"
                className="group flex items-center justify-center gap-2 text-[15.2px] text-[#475569] transition-all duration-200 hover:-translate-y-0.5 hover:text-[#0b4f4a]"
              >
                <Mail size={15.2} className="shrink-0 text-[#0b4f4a] transition-transform duration-200 group-hover:scale-110" />
                <span className="break-all underline decoration-transparent transition-colors group-hover:decoration-current">
                  support@aiknotsit.com
                </span>
              </a>
            </div>

            {/* Social Icons */}
            <div className="flex flex-col items-center gap-3 w-full mt-3 text-center">
              <h4 className="font-['Outfit'] font-semibold text-[15.2px] text-black">
                Social
              </h4>
              <div className="flex items-center justify-center gap-2">
                <a
                  href="https://wa.me/919630466070"
                  target="_blank"
                  rel="noreferrer"
                  className="group p-0.5 rounded-full transition-colors duration-200 hover:bg-[#25D366]"
                  aria-label="WhatsApp"
                >
                  <img src="/footer-whatsapp.svg" alt="WhatsApp" className="size-[26.4px] object-contain transition-[filter] duration-200 dark:brightness-0 dark:invert group-hover:brightness-0 group-hover:invert" />
                </a>
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noreferrer"
                  className="group p-0.5 rounded-full transition-colors duration-200 hover:bg-[#1877F2]"
                  aria-label="Facebook"
                >
                  <img src="/footer-facebook.svg" alt="Facebook" className="size-[26.4px] object-contain transition-[filter] duration-200 dark:brightness-0 dark:invert group-hover:brightness-0 group-hover:invert" />
                </a>
                <a
                  href="https://youtube.com"
                  target="_blank"
                  rel="noreferrer"
                  className="group p-0.5 rounded-full transition-colors duration-200 hover:bg-[#FF0000]"
                  aria-label="YouTube"
                >
                  <img src="/footer-youtube.svg" alt="YouTube" className="size-[26.4px] object-contain transition-[filter] duration-200 dark:brightness-0 dark:invert group-hover:brightness-0 group-hover:invert" />
                </a>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noreferrer"
                  className="group p-0.5 rounded-full transition-colors duration-200 hover:bg-[#0A66C2]"
                  aria-label="LinkedIn"
                >
                  <img src="/footer-linkedin.svg" alt="LinkedIn" className="size-[26.4px] object-contain transition-[filter] duration-200 dark:brightness-0 dark:invert group-hover:brightness-0 group-hover:invert" />
                </a>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  className="group p-0.5 rounded-full bg-clip-padding transition-colors duration-200 hover:bg-gradient-to-tr hover:from-[#FEDA75] hover:via-[#D62976] hover:to-[#4F5BD5]"
                  aria-label="Instagram"
                >
                  <img src="/footer-instagram.svg" alt="Instagram" className="size-[26.4px] object-contain transition-[filter] duration-200 dark:brightness-0 dark:invert group-hover:brightness-0 group-hover:invert" />
                </a>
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
          className="group flex size-14 items-center justify-center rounded-full bg-[#0b4f4a] text-white shadow-xl transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#083a36] hover:shadow-2xl"
        >
          <MessageCircle
            size={26}
            strokeWidth={2}
            className="transition-transform duration-200 group-hover:scale-110"
            aria-hidden="true"
          />
        </a>
        {showBackToTop && (
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label="Back to top"
            title="Back to top"
            className="group flex size-14 items-center justify-center rounded-full bg-[#0b4f4a] text-white shadow-xl transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#083a36] hover:shadow-2xl"
          >
            <ArrowUp
              size={26}
              strokeWidth={2}
              className="transition-transform duration-200 group-hover:scale-110"
              aria-hidden="true"
            />
          </button>
        )}
      </div>
    </footer>
  );
}
