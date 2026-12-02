import React from "react";
import { Link } from "react-router-dom";
import { Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="w-full bg-white border-t border-[#f2f2f2] pt-12 pb-[33.6px]">
      <div className="max-w-[1104px] mx-auto px-6">
        {/* Top Callout Heading */}
        <div className="text-center">
          <h2 className="type-section-title font-['Manrope'] font-bold text-black tracking-tight leading-[1.15]">
            Build Your Future with Smarter Technology.
          </h2>
        </div>

        {/* Divider */}
        <hr className="border-0 border-t border-[#f2f2f2] mt-[30.4px]" />
        {/* <hr className="w-full h-[1px] min-h-[1px] border-0 bg-[#d1d5db] mt-[38px]" /> */}

        {/* 5 Column Grid - Figma proportions */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[324fr_143fr_220fr_193fr_240fr] gap-x-[46.4px] gap-y-12 mt-[36px] text-center">
          {/* Col 1: Brand & Description */}
          <div className="flex flex-col items-center gap-6 text-center">
            <Link to="/" className="inline-block">
              <img
                src="/figma-logo.png"
                alt="AI KNOTS IT Solution"
                className="h-16 w-auto object-contain"
              />
            </Link>
            <p className="font-['Outfit'] font-normal text-[12px] sm:text-[12px] text-[#475569] leading-[1.45]">
              We help businesses transform and grow through innovative technology,
              smart digital solutions, and intelligent automation that simplify operations
              and drive lasting results.
            </p>
          </div>

          {/* Col 2: Quick Links */}
          <div className="flex flex-col items-center gap-4 text-center">
            <h3 className="font-['Outfit'] font-semibold text-[16px] sm:text-[17.6px] text-black">
              Quick Links
            </h3>
            <ul className="flex flex-col gap-3 font-['Outfit'] font-normal text-[12px] sm:text-[12px] text-[#475569]">
              <li>
                <Link to="/" className="hover:text-[#0b4f4a] transition-colors">
                  Home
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
                <Link to="/services" className="hover:text-[#0b4f4a] transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link to="/blog" className="hover:text-[#0b4f4a] transition-colors">
                  Blog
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
            <h3 className="font-['Outfit'] font-semibold text-[16px] sm:text-[17.6px] text-black">
              Our Services
            </h3>
            <ul className="flex flex-col gap-3 font-['Outfit'] font-normal text-[12px] sm:text-[12px] text-[#475569]">
              <li>
                <Link to="/services#digital-marketing" className="hover:text-[#0b4f4a] transition-colors">
                  Digital Marketing
                </Link>
              </li>
              <li>
                <Link to="/services#seo" className="hover:text-[#0b4f4a] transition-colors">
                  SEO Services
                </Link>
              </li>
              <li>
                <Link to="/services#social-media" className="hover:text-[#0b4f4a] transition-colors">
                  Social Media Marketing
                </Link>
              </li>
              <li>
                <Link to="/services#paid-ads" className="hover:text-[#0b4f4a] transition-colors">
                  Paid Advertisement
                </Link>
              </li>
              <li>
                <Link to="/services#graphic-design" className="hover:text-[#0b4f4a] transition-colors">
                  Graphic Design
                </Link>
              </li>
              <li>
                <Link to="/services#local-marketing" className="hover:text-[#0b4f4a] transition-colors">
                  Local Marketing
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Legal & Policies */}
          <div className="flex flex-col items-center gap-4 text-center">
            <h3 className="font-['Outfit'] font-semibold text-[16px] sm:text-[17.6px] text-black">
              Legal &amp; Policies
            </h3>
            <ul className="flex flex-col gap-3 font-['Outfit'] font-normal text-[12px] sm:text-[12px] text-[#475569]">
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
              <li>
                <Link to="/cookie-policy" className="hover:text-[#0b4f4a] transition-colors">
                  Cookie Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 5: Contact & Social */}
          <div className="flex flex-col items-center gap-4 text-center">
            <div className="flex flex-col items-center gap-3 w-full text-center">
              <h3 className="font-['Outfit'] font-semibold text-[16px] sm:text-[17.6px] text-black">
                Contact
              </h3>
              <div className="flex items-center justify-center gap-2 text-[#475569] text-[12px] sm:text-[12px]">
                <Mail size={12} className="text-[#0b4f4a] shrink-0" />
                <a
                  href="mailto:support@aiknotsit.com"
                  className="hover:text-[#0b4f4a] underline transition-colors break-all"
                >
                  support@aiknotsit.com
                </a>
              </div>
              <Link
                to="/contact"
                className="font-['Outfit'] text-[12px] sm:text-[12px] text-[#475569] hover:text-[#0b4f4a] transition-colors"
              >
                Contact Support
              </Link>
            </div>

            {/* Social Icons */}
            <div className="flex flex-col items-center gap-3 w-full mt-3 text-center">
              <h4 className="font-['Outfit'] font-semibold text-[12px] text-black">
                Social
              </h4>
              <div className="flex items-center justify-center gap-2">
                <a
                  href="https://wa.me/919630466070"
                  target="_blank"
                  rel="noreferrer"
                  className="p-0.5 rounded-full hover:bg-teal-50 transition-colors"
                  aria-label="WhatsApp"
                >
                  <img src="/footer-whatsapp.svg" alt="WhatsApp" className="size-6 object-contain" />
                </a>
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noreferrer"
                  className="p-0.5 rounded-full hover:bg-teal-50 transition-colors"
                  aria-label="Facebook"
                >
                  <img src="/footer-facebook.svg" alt="Facebook" className="size-6 object-contain" />
                </a>
                <a
                  href="https://youtube.com"
                  target="_blank"
                  rel="noreferrer"
                  className="p-0.5 rounded-full hover:bg-teal-50 transition-colors"
                  aria-label="YouTube"
                >
                  <img src="/footer-youtube.svg" alt="YouTube" className="size-6 object-contain" />
                </a>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noreferrer"
                  className="p-0.5 rounded-full hover:bg-teal-50 transition-colors"
                  aria-label="LinkedIn"
                >
                  <img src="/footer-linkedin.svg" alt="LinkedIn" className="size-6 object-contain" />
                </a>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  className="p-0.5 rounded-full hover:bg-teal-50 transition-colors"
                  aria-label="Instagram"
                >
                  <img src="/footer-instagram.svg" alt="Instagram" className="size-6 object-contain" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <hr className="border-0 border-t border-[#cccccc] mt-[29.6px]" />

        {/* Copyright */}
        <div className="text-center mt-[36px]">
          <p className="font-['Inter'] font-normal text-[12px] sm:text-[12px] text-[#475569]">
            Copyright &copy; 2026 <span className="font-semibold text-[#1e1e1e]">AI KNOTS</span>. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
