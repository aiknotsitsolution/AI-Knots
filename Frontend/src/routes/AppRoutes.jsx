import React, { Suspense, lazy } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import { MainLayout } from "../layouts";
import { PageRouteSkeleton } from "../components/Skeleton";

const Home = lazy(() => import("../pages/Home"));
const About = lazy(() => import("../pages/About"));
const Services = lazy(() => import("../pages/Services"));
const UiUxDesign = lazy(() => import("../pages/UiUxDesign"));
const ServiceDetailPage = lazy(() => import("../pages/ServiceDetailPage"));
const RecentWork = lazy(() => import("../pages/RecentWork"));
const AiTechnology = lazy(() => import("../pages/AiTechnology"));
const TechNews = lazy(() => import("../pages/TechNews"));
const Blog = lazy(() => import("../pages/Blog"));
const BlogDetails = lazy(() => import("../pages/BlogDetails"));
const Careers = lazy(() => import("../pages/Careers"));
const Gallery = lazy(() => import("../pages/Gallery"));
const Contact = lazy(() => import("../pages/Contact"));
const Legal = lazy(() => import("../pages/Legal"));
const NotFound = lazy(() => import("../pages/NotFound"));

function RouteFallback() {
  return <PageRouteSkeleton />;
}

export default function AppRoutes() {
  return (
    <MainLayout>
      <Suspense fallback={<RouteFallback />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/services/ui-ux-design" element={<UiUxDesign />} />
          <Route
            path="/services/:serviceSlug"
            element={<ServiceDetailPage />}
          />
          <Route
            path="/services/*"
            element={<Navigate to="/services" replace />}
          />
          <Route path="/recent-work" element={<RecentWork />} />
          <Route path="/ai-technology" element={<AiTechnology />} />
          <Route path="/ai-technology/:slug" element={<AiTechnology />} />
          <Route path="/tech-news" element={<TechNews />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:slug" element={<BlogDetails />} />
          <Route path="/careers" element={<Careers />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/privacy-policy" element={<Legal type="privacy" />} />
          <Route path="/terms-of-service" element={<Legal type="terms" />} />
          <Route path="/cookie-policy" element={<Legal type="cookies" />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </MainLayout>
  );
}
