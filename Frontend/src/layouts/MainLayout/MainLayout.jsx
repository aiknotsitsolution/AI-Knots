import React, { useEffect } from "react";
import { useSelector } from "react-redux";
import { useLocation } from "react-router-dom";
import { Header } from "../Header";
import { Footer } from "../Footer";
import { ToastRegion } from "../../components/Sections";
import { selectTheme } from "../../store/selectors";

function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
}

export default function MainLayout({ children }) {
  const theme = useSelector(selectTheme);

  useEffect(() => {
    const isDark = theme === "dark";
    document.documentElement.classList.toggle("dark", isDark);
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  return (
    <div className="min-h-screen flex flex-col justify-between w-full bg-white text-slate-800 selection:bg-teal-100 selection:text-[#0b4f4a] dark:bg-[#0b1215] dark:text-slate-100 dark:selection:bg-teal-900 dark:selection:text-teal-100">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[2000] focus:rounded-lg focus:bg-[#0b4f4a] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>
      <ScrollToTop />
      <Header />
      <main id="main-content" className="flex-grow w-full">
        {children}
      </main>
      <Footer />
      <ToastRegion />
    </div>
  );
}
