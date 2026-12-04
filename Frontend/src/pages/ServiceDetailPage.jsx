import React from "react";
import { Navigate, useParams } from "react-router-dom";
import ServiceDetailTemplate from "../components/ServiceDetailTemplate";
import { servicePagesBySlug } from "../data/servicePages";

export default function ServiceDetailPage() {
  const { serviceSlug } = useParams();
  const page = serviceSlug ? servicePagesBySlug[serviceSlug] : null;

  if (!page) {
    return <Navigate to="/services" replace />;
  }

  return <ServiceDetailTemplate key={page.slug} page={page} />;
}
