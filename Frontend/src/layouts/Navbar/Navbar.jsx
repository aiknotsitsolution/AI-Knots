import React from "react";
import { Link } from "react-router-dom";
import {
  Brain,
  ChevronDown,
  Cloud,
  Code2,
  Database,
  Figma,
  Globe,
  MapPin,
  Megaphone,
  Palette,
  PenTool,
  Search,
  Share2,
  ShoppingBag,
  Smartphone,
} from "lucide-react";
import { RollingText, AnimatedNavLink } from "../../components/animations";
import {
  navigationData,
  servicesMegaMenu,
} from "../../data/navigationData";

const serviceIconMap = {
  Figma,
  Globe,
  Palette,
  Code2,
  Smartphone,
  ShoppingBag,
  Database,
  Cloud,
  Brain,
  Search,
  Share2,
  Megaphone,
  PenTool,
  MapPin,
};

export default function Navbar({
  mode = "desktop",
  openDropdown,
  openMenu,
  scheduleClose,
  clearCloseTimer,
  closeAll,
  reduceMotion = false,
  mobileMenuOpen,
  pathname = "/",
}) {
  const navLinks = navigationData.mainLinks.map((item) =>
    item.name === "Services"
      ? { ...item, megaMenu: servicesMegaMenu }
      : item
  );

  const isActive = (path) => {
    if (path === "/" && pathname === "/") return true;
    if (path !== "/" && pathname.startsWith(path)) return true;
    return false;
  };

  if (mode === "mobile") {
    if (!mobileMenuOpen) return null;

    return (
      <div
        id="mobile-navigation-drawer"
        className="min-[1280px]:hidden max-h-[70dvh] overflow-y-auto overscroll-contain bg-white border-b border-slate-200 px-6 py-5 shadow-xl space-y-3"
      >
        {navLinks.map((item) => (
          <div key={item.name}>
            <Link
              to={item.path}
              onClick={() => closeAll()}
              className={`block py-2 font-['Manrope'] font-bold text-lg ${
                isActive(item.path) ? "text-black" : "text-[#0b4f4a]"
              }`}
            >
              {item.name}
            </Link>

            {item.megaMenu ? (
              <div className="mb-2 ml-3 border-l border-[#0b4f4a]/20 pl-3">
                {item.megaMenu.map((column) => (
                  <section key={column.heading} className="py-2">
                    <h3 className="mb-1 font-['Inter'] text-xs font-bold uppercase tracking-wider text-[#0b4f4a]">
                      {column.heading}
                    </h3>
                    {column.items.map((menuItem) => {
                      const Icon = serviceIconMap[menuItem.icon];
                      return (
                        <Link
                          key={menuItem.label}
                          to={menuItem.path}
                          onClick={() => closeAll()}
                          className="flex items-center gap-2.5 py-1.5 font-['Inter'] text-sm font-medium text-slate-600 hover:text-[#0b4f4a]"
                        >
                          {Icon && (
                            <Icon
                              size={15}
                              strokeWidth={1.9}
                              className="shrink-0 text-[#0b4f4a]"
                              aria-hidden="true"
                            />
                          )}
                          <span>{menuItem.label}</span>
                        </Link>
                      );
                    })}
                  </section>
                ))}
              </div>
            ) : item.subItems ? (
              <div className="mb-2 ml-3 border-l border-[#0b4f4a]/20 pl-3">
                {item.subItems.map((subItem) => (
                  <Link
                    key={subItem.name}
                    to={subItem.path}
                    onClick={() => closeAll()}
                    className="block py-1.5 font-['Inter'] text-sm font-medium text-slate-600 hover:text-[#0b4f4a]"
                  >
                    {subItem.name}
                  </Link>
                ))}
              </div>
            ) : null}
          </div>
        ))}
        <div className="pt-2">
          <Link
            to="/contact"
            onClick={() => closeAll()}
            className="group w-full inline-flex items-center justify-center bg-[#0b4f4a] text-white font-['Poppins'] font-medium text-lg py-3 rounded-2xl shadow"
          >
            <RollingText text="Contact Us" hoverText="Let's Talk" />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <nav className="relative hidden min-[1280px]:flex items-center justify-center gap-10 min-[1366px]:gap-14 py-3">
      {navLinks.map((item) => {
        const active = isActive(item.path);

        if (item.hasDropdown) {
          return (
            <div
              key={item.name}
              className={item.megaMenu ? undefined : "relative"}
              onMouseEnter={() => openMenu(item.name)}
              onMouseLeave={scheduleClose}
            >
              <AnimatedNavLink
                href={item.path}
                label={item.name}
                onFocus={() => openMenu(item.name)}
                aria-expanded={openDropdown === item.name}
                underline={active}
                className={`flex items-center gap-1.5 font-['Manrope'] font-bold text-[12px] xl:text-[17.6px] transition-colors py-1 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B514B]/40 ${
                  active ? "text-black" : "text-[#0b4f4a] hover:text-black"
                }`}
              >
                <ChevronDown
                  size={12}
                  className={`transition-transform duration-200 ${
                    openDropdown === item.name ? "rotate-180" : ""
                  }`}
                />
              </AnimatedNavLink>

              <div
                aria-hidden={openDropdown !== item.name}
                inert={openDropdown !== item.name}
                style={{
                  opacity: openDropdown === item.name ? 1 : 0,
                  transform: "translateX(-50%)",
                  transition: reduceMotion
                    ? "none"
                    : "opacity 200ms ease-out",
                  pointerEvents:
                    openDropdown === item.name ? "auto" : "none",
                }}
                className={`absolute left-1/2 top-full z-50 rounded-b-[18px] rounded-t-[6px] border border-[#E2EAE7] bg-white shadow-[0_20px_44px_-12px_rgba(11,81,75,0.20)] ${
                  item.megaMenu
                    ? "w-[min(48rem,calc(100vw-2rem))] p-5"
                    : "w-[min(10.5rem,calc(100vw-2rem))] p-2"
                }`}
              >
                <div
                  style={{
                    transform: `translateY(${
                      openDropdown === item.name ? 0 : -8
                    }px)`,
                    transition: reduceMotion
                      ? "none"
                      : "transform 200ms ease-out",
                  }}
                >
                  {item.megaMenu ? (
                    <div className="grid grid-cols-3 items-start gap-6">
                      {item.megaMenu.map((column) => (
                        <section key={column.heading} className="min-w-0">
                          <h3 className="mb-3 border-b border-[#E2EAE7] pb-2 font-['Manrope'] text-lg font-semibold text-[#0B514B]">
                            {column.heading}
                          </h3>
                          <ul className="space-y-0.5">
                            {column.items.map((menuItem) => {
                              const Icon = serviceIconMap[menuItem.icon];
                              return (
                                <li key={menuItem.label}>
                                  <Link
                                    to={menuItem.path}
                                    onClick={() => {
                                      clearCloseTimer();
                                      closeAll();
                                    }}
                                    className="flex items-center gap-2.5 rounded-md px-2.5 py-1.5 font-['Inter'] text-sm font-medium text-[#252525] transition-colors hover:bg-[#EAF4F1] hover:text-[#0B514B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B514B]/40"
                                  >
                                    {Icon && (
                                      <Icon
                                        size={16}
                                        strokeWidth={1.9}
                                        className="shrink-0 text-[#0b4f4a]"
                                        aria-hidden="true"
                                      />
                                    )}
                                    <span>{menuItem.label}</span>
                                  </Link>
                                </li>
                              );
                            })}
                          </ul>
                        </section>
                      ))}
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 gap-1">
                      {item.subItems.map((subItem) => (
                        <Link
                          key={subItem.name}
                          to={subItem.path}
                          onClick={() => {
                            clearCloseTimer();
                            closeAll();
                          }}
                          className="block rounded-md px-2 py-2 font-['Inter'] text-[15px] font-medium text-[#252525] transition-colors hover:bg-[#EAF4F1] hover:text-[#0B514B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B514B]/40"
                        >
                          {subItem.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        }

        return (
          <AnimatedNavLink
            key={item.name}
            href={item.path}
            label={item.name}
            underline={active}
            className={`font-['Manrope'] font-bold text-[12px] xl:text-[17.6px] transition-colors py-1 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B514B]/40 ${
              active ? "text-black" : "text-[#0b4f4a] hover:text-black"
            }`}
          />
        );
      })}
    </nav>
  );
}
