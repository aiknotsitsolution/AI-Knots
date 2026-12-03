import React from "react";
import { Link } from "react-router-dom";
import { Mail } from "lucide-react";
import { services } from "../data/services";

export default function Footer() {
  return (
    <footer className="w-full bg-white border-t border-[#f2f2f2] pt-[52px] pb-10">
      <div className="max-w-[1304px] mx-auto px-6">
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
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[324fr_143fr_220fr_193fr_240fr] gap-x-[46.4px] gap-y-12 mt-[36px] text-center">
          {/* Col 1: Brand & Description */}
          <div className="flex flex-col items-center gap-6 text-center">
            <Link to="/" className="inline-block">
              <img
                src="/logo-lighttheme.png"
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

          {/* Col 3: Our Services */}
          <div className="flex flex-col items-center gap-4 text-center">
            <h3 className="w-full text-left font-['Outfit'] font-semibold text-[18.4px] sm:text-[19.2px] text-black">
              Our Services
            </h3>
            <ul className="flex w-full flex-col items-start gap-3 text-left font-['Outfit'] font-normal text-[15.2px] text-[#475569]">
              {[...services]
                .sort((a, b) => {
                  const titleA =
                    a.slug === "flow-management-system" ? a.shortTitle : a.title;
                  const titleB =
                    b.slug === "flow-management-system" ? b.shortTitle : b.title;
                  return titleA.length - titleB.length;
                })
                .map((service) => (
                  <li key={service.slug}>
                    <Link
                      to={`/services/${service.slug}`}
                      className="hover:text-[#0b4f4a] transition-colors"
                    >
                      {service.slug === "flow-management-system"
                        ? service.shortTitle
                        : service.title}
                    </Link>
                  </li>
                ))}
            </ul>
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
              <div className="flex items-center justify-center gap-2 text-[#475569] text-[15.2px]">
                <Mail size={15.2} className="text-[#0b4f4a] shrink-0" />
                <a
                  href="mailto:support@aiknotsit.com"
                  className="hover:text-[#0b4f4a] underline transition-colors break-all"
                >
                  support@aiknotsit.com
                </a>
              </div>
              <Link
                to="/contact"
                className="font-['Outfit'] text-[15.2px] text-[#475569] hover:text-[#0b4f4a] transition-colors"
              >
                Contact Support
              </Link>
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
                  <img src="/footer-whatsapp.svg" alt="WhatsApp" className="size-[26.4px] object-contain transition-[filter] duration-200 group-hover:brightness-0 group-hover:invert" />
                </a>
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noreferrer"
                  className="group p-0.5 rounded-full transition-colors duration-200 hover:bg-[#1877F2]"
                  aria-label="Facebook"
                >
                  <img src="/footer-facebook.svg" alt="Facebook" className="size-[26.4px] object-contain transition-[filter] duration-200 group-hover:brightness-0 group-hover:invert" />
                </a>
                <a
                  href="https://youtube.com"
                  target="_blank"
                  rel="noreferrer"
                  className="group p-0.5 rounded-full transition-colors duration-200 hover:bg-[#FF0000]"
                  aria-label="YouTube"
                >
                  <img src="/footer-youtube.svg" alt="YouTube" className="size-[26.4px] object-contain transition-[filter] duration-200 group-hover:brightness-0 group-hover:invert" />
                </a>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noreferrer"
                  className="group p-0.5 rounded-full transition-colors duration-200 hover:bg-[#0A66C2]"
                  aria-label="LinkedIn"
                >
                  <img src="/footer-linkedin.svg" alt="LinkedIn" className="size-[26.4px] object-contain transition-[filter] duration-200 group-hover:brightness-0 group-hover:invert" />
                </a>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  className="group p-0.5 rounded-full bg-clip-padding transition-colors duration-200 hover:bg-gradient-to-tr hover:from-[#FEDA75] hover:via-[#D62976] hover:to-[#4F5BD5]"
                  aria-label="Instagram"
                >
                  <img src="/footer-instagram.svg" alt="Instagram" className="size-[26.4px] object-contain transition-[filter] duration-200 group-hover:brightness-0 group-hover:invert" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <hr className="border-0 border-t border-[#cccccc] mt-[29.6px]" />

        {/* Copyright */}
        <div className="text-center mt-[36px]">
          <p className="font-['Inter'] font-normal text-[15.2px] text-[#475569]">
            Copyright &copy; 2026 <span className="font-semibold text-[#1e1e1e]">AI KNOTS</span>. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
