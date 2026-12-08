import React, { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { Menu, Moon, Sun, X } from "lucide-react";
import Navbar from "../Navbar/Navbar";
import { SITE_CONFIG } from "../../constants/siteConfig";
import {
  selectMobileMenuOpen,
  selectOpenNavDropdown,
  selectTheme,
} from "../../store/selectors";
import {
  setMobileMenuOpen,
  setOpenNavDropdown,
  toggleMobileMenu,
  toggleTheme,
} from "../../store/slices/uiSlice";
import { RollingText } from "../../components/animations";

export default function Header() {
  const dispatch = useDispatch();
  const location = useLocation();
  const headerRef = useRef(null);
  const closeTimer = useRef(null);

  const mobileMenuOpen = useSelector(selectMobileMenuOpen);
  const openDropdown = useSelector(selectOpenNavDropdown);
  const theme = useSelector(selectTheme);
  const isDark = theme === "dark";
  const [reduceMotion, setReduceMotion] = useState(false);

  const clearCloseTimer = () => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  };

  const closeAll = () => {
    clearCloseTimer();
    dispatch(setMobileMenuOpen(false));
    dispatch(setOpenNavDropdown(null));
  };

  const openMenu = (name) => {
    clearCloseTimer();
    dispatch(setOpenNavDropdown(name));
  };

  const scheduleClose = () => {
    clearCloseTimer();
    closeTimer.current = setTimeout(() => {
      dispatch(setOpenNavDropdown(null));
    }, 250);
  };

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduceMotion(mq.matches);
    const handler = (event) => setReduceMotion(event.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  useEffect(() => {
    const handlePointer = (event) => {
      if (headerRef.current && !headerRef.current.contains(event.target)) {
        clearCloseTimer();
        dispatch(setOpenNavDropdown(null));
      }
    };
    const handleKey = (event) => {
      if (event.key === "Escape") {
        closeAll();
      }
    };
    document.addEventListener("mousedown", handlePointer);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handlePointer);
      document.removeEventListener("keydown", handleKey);
      clearCloseTimer();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dispatch]);

  return (
    <header ref={headerRef} className="sticky top-0 z-50 w-full bg-white">
      {/* Top Banner Bar – logo + contact */}
      <div className="w-full bg-[rgba(15,118,110,0.2)] px-6 py-1 sm:px-12 lg:px-20">
        <div className="mx-auto flex max-w-[1382.4px] items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <img
              src={isDark ? SITE_CONFIG.darkLogo : SITE_CONFIG.logo}
              alt={SITE_CONFIG.brandName}
              className="h-16 w-auto object-contain sm:h-20"
            />
          </Link>

          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => dispatch(toggleTheme())}
              aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
              aria-pressed={isDark}
              title={isDark ? "Switch to light mode" : "Switch to dark mode"}
              className="inline-flex size-10 cursor-pointer items-center justify-center rounded-full text-[#0b4f4a] transition-colors hover:bg-white/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0b4f4a]/40 dark:text-amber-300 dark:hover:bg-white/10"
            >
              {isDark ? (
                <Sun size={20} strokeWidth={2} aria-hidden="true" />
              ) : (
                <Moon size={20} strokeWidth={2} aria-hidden="true" />
              )}
            </button>

            <Link
              to="/contact"
              className="group hidden items-center justify-center rounded-[17.6px] bg-[#0b4f4a] px-10 py-3 font-['Poppins'] text-[12px] font-medium text-white shadow-sm transition-all hover:bg-[#083a36] sm:inline-flex lg:text-[16px]"
            >
              <RollingText text="Contact Us" hoverText="Let's Talk" />
            </Link>

            <button
              type="button"
              onClick={() => dispatch(toggleMobileMenu())}
              className="rounded-xl p-2 text-[#0b4f4a] hover:bg-white/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0b4f4a]/40 focus-visible:ring-offset-2 min-[1280px]:hidden"
              aria-label="Toggle Menu"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation-drawer"
            >
              {mobileMenuOpen ? <X size={22.5} /> : <Menu size={22.5} />}
            </button>
          </div>
        </div>
      </div>

      {/* Navigation Bar */}
      <div className="w-full border-y border-[rgba(0,0,0,0.15)] bg-white shadow-[0px_1px_3px_rgba(0,0,0,0.06)]">
        <div className="mx-auto max-w-[1382.4px] px-6 sm:px-12 lg:px-20">
          <Navbar
            mode="desktop"
            openDropdown={openDropdown}
            openMenu={openMenu}
            scheduleClose={scheduleClose}
            clearCloseTimer={clearCloseTimer}
            closeAll={closeAll}
            reduceMotion={reduceMotion}
            pathname={location.pathname}
          />
        </div>
      </div>

      <Navbar
        mode="mobile"
        mobileMenuOpen={mobileMenuOpen}
        closeAll={closeAll}
        pathname={location.pathname}
      />
    </header>
  );
}
