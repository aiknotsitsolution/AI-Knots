import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ChevronDown, Menu, X } from "lucide-react";
import { services } from "../data/services";
import RollingText from "./RollingText";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const location = useLocation();

  const serviceLinks = services.map((service) => ({
    name: service.title,
    path: `/services/${service.slug}`,
  }));

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
    { name: "Recent Work", path: "/recent-work" },
    {
      name: "Services",
      path: "/services",
      hasDropdown: true,
      subItems: serviceLinks,
    },
    { name: "Blog", path: "/blog" },
    { name: "Ai Technology", path: "/ai-technology" },
    { name: "Tech News", path: "/tech-news" },
    {
      name: "Contact",
      path: "/contact",
      hasDropdown: true,
      subItems: [
        { name: "Careers", path: "/careers" },
        { name: "Gallery", path: "/gallery" },
      ],
    },
  ];

  const isActive = (path) => {
    if (path === "/" && location.pathname === "/") return true;
    if (path !== "/" && location.pathname.startsWith(path)) return true;
    return false;
  };

  return (
    <header className="w-full sticky top-0 z-50 bg-white">
      {/* Top Banner Bar - Exact Figma: bg-[rgba(15,118,110,0.2)] */}
      <div className="w-full bg-[rgba(15,118,110,0.2)] px-6 sm:px-12 lg:px-20 py-3">
        <div className="max-w-[1382.4px] mx-auto flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <img
              src="/logo-lighttheme.png"
              alt="AI KNOTS IT Solution"
              className="h-14 sm:h-16 w-auto object-contain"
            />
          </Link>

          {/* Contact Us button - Exact Figma */}
          <div className="flex items-center gap-4">
            <Link
              to="/contact"
              className="group hidden sm:inline-flex items-center justify-center bg-[#0b4f4a] hover:bg-[#083a36] text-white font-['Poppins'] font-medium text-[12px] lg:text-[16px] px-10 py-3 rounded-[17.6px] shadow-sm transition-all"
            >
              <RollingText text="Contact Us" hoverText="Let's Talk" />
            </Link>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="min-[1280px]:hidden p-2 rounded-xl text-[#0b4f4a] hover:bg-white/40 focus:outline-none"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X size={22.5} /> : <Menu size={22.5} />}
            </button>
          </div>
        </div>
      </div>

      {/* Navigation Bar - Exact Figma: Text-[#0b4f4a], Active=Black, Font=22px Manrope Bold */}
      <div className="w-full bg-white border-y border-[rgba(0,0,0,0.15)] shadow-[0px_1px_3px_rgba(0,0,0,0.06)]">
        <div className="max-w-[1382.4px] mx-auto px-6 sm:px-12 lg:px-20">
          <nav className="hidden min-[1280px]:flex items-center justify-center gap-10 min-[1366px]:gap-14 py-3">
            {navLinks.map((item) => {
              const active = isActive(item.path);

              if (item.hasDropdown) {
                return (
                  <div
                    key={item.name}
                    className="relative"
                    onMouseEnter={() => setOpenDropdown(item.name)}
                    onMouseLeave={() => setOpenDropdown(null)}
                  >
                    <Link
                      to={item.path}
                      className={`flex items-center gap-1.5 font-['Manrope'] font-bold text-[12px] xl:text-[17.6px] transition-colors py-1 ${
                        active
                          ? "text-black border-b-[1.6px] border-[#0b4f4a]"
                          : "text-[#0b4f4a] hover:text-black"
                      }`}
                    >
                      <span>{item.name}</span>
                      <ChevronDown
                        size={12}
                        className={`transition-transform duration-200 ${
                          openDropdown === item.name ? "rotate-180" : ""
                        }`}
                      />
                    </Link>

                    {openDropdown === item.name && (
                      <div className="absolute top-full left-0 w-72 bg-white rounded-2xl shadow-xl border border-slate-100 py-3 z-50 animate-in fade-in duration-150">
                        {item.subItems.map((sub) => (
                          <Link
                            key={sub.name}
                            to={sub.path}
                            className="block px-5 py-3 text-base font-['Manrope'] font-semibold text-slate-700 hover:bg-teal-50 hover:text-[#0b4f4a] transition-colors"
                          >
                            {sub.name}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <Link
                  key={item.name}
                  to={item.path}
                  className={`font-['Manrope'] font-bold text-[12px] xl:text-[17.6px] transition-colors py-1 ${
                    active
                      ? "text-black border-b-[1.6px] border-[#0b4f4a]"
                      : "text-[#0b4f4a] hover:text-black"
                  }`}
                >
                  {item.name}
                </Link>
              );
            })}
          </nav>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="min-[1280px]:hidden bg-white border-b border-slate-200 px-6 py-5 shadow-xl space-y-3">
          {navLinks.map((item) => (
            <div key={item.name}>
              <Link
                to={item.path}
                onClick={() => setMobileMenuOpen(false)}
                className={`block py-2 font-['Manrope'] font-bold text-lg ${
                  isActive(item.path) ? "text-black" : "text-[#0b4f4a]"
                }`}
              >
                {item.name}
              </Link>

              {item.subItems ? (
                <div className="mb-2 ml-3 border-l border-[#0b4f4a]/20 pl-3">
                  {item.subItems.map((sub) => (
                    <Link
                      key={sub.name}
                      to={sub.path}
                      onClick={() => setMobileMenuOpen(false)}
                      className="block py-1.5 font-['Inter'] text-sm font-medium text-slate-600 hover:text-[#0b4f4a]"
                    >
                      {sub.name}
                    </Link>
                  ))}
                </div>
              ) : null}
            </div>
          ))}
          <div className="pt-2">
            <Link
              to="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="group w-full inline-flex items-center justify-center bg-[#0b4f4a] text-white font-['Poppins'] font-medium text-lg py-3 rounded-2xl shadow"
            >
              <RollingText text="Contact Us" hoverText="Let's Talk" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
