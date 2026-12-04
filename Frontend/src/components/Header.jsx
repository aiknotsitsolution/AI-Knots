import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ChevronDown, Menu, X } from "lucide-react";
import { serviceCategories } from "../data/services";
import RollingText from "./RollingText";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const location = useLocation();

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
    { name: "Recent Work", path: "/recent-work" },
    {
      name: "Services",
      path: "/services",
      hasDropdown: true,
      subItems: [
        ...serviceCategories,
        {
          name: "Design",
          services: [
            { slug: "ui-ux-design", shortTitle: "UI/UX Design", path: "/services/ui-ux-design" },
            { slug: "web-design-development", shortTitle: "Web Design & Development", path: "/services" },
            { slug: "branding", shortTitle: "Branding", path: "/services" },
          ],
        },
      ],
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
      <div className="w-full bg-[rgba(15,118,110,0.2)] px-6 sm:px-12 lg:px-20 py-1">
        <div className="max-w-[1382.4px] mx-auto flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <img
              src="/logo-lighttheme.png"
              alt="AI KNOTS IT Solution"
              className="h-16 sm:h-20 w-auto object-contain"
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
                      <div className="absolute left-0 top-full z-50 w-[min(46rem,calc(100vw-2rem))] rounded-2xl border border-slate-100 bg-white p-5 shadow-xl animate-in fade-in duration-150">
                        <div className="grid grid-cols-3 gap-5">
                          {item.subItems.map((category) => (
                            <section key={category.name}>
                              <h3 className="mb-2 font-['Inter'] text-xs font-bold uppercase tracking-wider text-[#0b4f4a]">
                                {category.name}
                              </h3>
                              {category.services.map((service) => (
                                <Link
                                  key={service.slug}
                                  to={service.path || `/services#${service.slug}`}
                                  onClick={(event) => {
                                    setOpenDropdown(null);
                                    if (location.pathname === "/services" && !service.path) {
                                      event.preventDefault();
                                      document
                                        .getElementById(service.slug)
                                        ?.scrollIntoView({ behavior: "smooth" });
                                    }
                                  }}
                                  className="block rounded-lg px-2 py-2 text-sm font-['Manrope'] font-semibold text-slate-700 hover:bg-teal-50 hover:text-[#0b4f4a] transition-colors"
                                >
                                  {service.shortTitle}
                                </Link>
                              ))}
                            </section>
                          ))}
                        </div>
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
                  {item.subItems.map((category) => (
                    <section key={category.name} className="py-2">
                      <h3 className="mb-1 font-['Inter'] text-xs font-bold uppercase tracking-wider text-[#0b4f4a]">
                        {category.name}
                      </h3>
                      {category.services.map((service) => (
                        <Link
                          key={service.slug}
                          to={service.path || `/services#${service.slug}`}
                          onClick={(event) => {
                            setMobileMenuOpen(false);
                            if (location.pathname === "/services" && !service.path) {
                              event.preventDefault();
                              document
                                .getElementById(service.slug)
                                ?.scrollIntoView({ behavior: "smooth" });
                            }
                          }}
                          className="block py-1.5 font-['Inter'] text-sm font-medium text-slate-600 hover:text-[#0b4f4a]"
                        >
                          {service.shortTitle}
                        </Link>
                      ))}
                    </section>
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
