import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import RecentWork from "./pages/RecentWork";
import AiTechnology from "./pages/AiTechnology";
import TechNews from "./pages/TechNews";
import Blog from "./pages/Blog";
import Careers from "./pages/Careers";
import Gallery from "./pages/Gallery";
import Contact from "./pages/Contact";
import UiUxDesign from "./pages/UiUxDesign";
import ServiceDetailPage from "./pages/ServiceDetailPage";
import NotFound from "./pages/NotFound";
import { PrivacyPolicy, TermsOfService, CookiePolicy } from "./pages/Legal";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="services" element={<Services />} />
          <Route path="services/ui-ux-design" element={<UiUxDesign />} />
          <Route path="services/:serviceSlug" element={<ServiceDetailPage />} />
          <Route
            path="services/*"
            element={<Navigate to="/services" replace />}
          />
          <Route path="recent-work" element={<RecentWork />} />
          <Route path="ai-technology" element={<AiTechnology />} />
          <Route path="tech-news" element={<TechNews />} />
          <Route path="blog" element={<Blog />} />
          <Route path="blog/:id" element={<Blog />} />
          <Route path="careers" element={<Careers />} />
          <Route path="gallery" element={<Gallery />} />
          <Route path="contact" element={<Contact />} />
          <Route path="privacy-policy" element={<PrivacyPolicy />} />
          <Route path="terms-of-service" element={<TermsOfService />} />
          <Route path="cookie-policy" element={<CookiePolicy />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
