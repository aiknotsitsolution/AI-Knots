import React from "react";
import { useParams } from "react-router-dom";
import { cmsService } from "../../services/cms/cmsService";
import { ServiceDetailTemplate } from "../../components/Sections";
import NotFound from "../NotFound";

export default function ServiceDetails({ forcedSlug }) {
  const { serviceSlug } = useParams();
  const slug = forcedSlug || serviceSlug;
  const servicePage = cmsService.getServiceDetail(slug);

  if (!servicePage) {
    return <NotFound />;
  }

  return <ServiceDetailTemplate page={servicePage} />;
}
