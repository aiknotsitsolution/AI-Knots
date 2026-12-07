import React from "react";
import { cmsService } from "../../services/cms/cmsService";
import { PageMeta } from "../../components/Sections";
import NotFound from "../NotFound";

const ROUTE_BY_TYPE = {
  privacy: "/privacy-policy",
  terms: "/terms-of-service",
  cookies: "/cookie-policy",
};

export default function Legal({ type = "privacy" }) {
  const doc = cmsService.getLegalContent(type);
  if (!doc) return <NotFound />;

  return (
    <div className="w-full bg-white py-16 px-4 max-w-4xl mx-auto font-['Inter']">
      <PageMeta
        title={doc.metaTitle}
        description={doc.metaDescription}
        canonicalPath={ROUTE_BY_TYPE[type] || "/privacy-policy"}
      />
      <h1 className="font-['Manrope'] font-bold text-black mb-6">{doc.title}</h1>
      <p className="text-slate-600 mb-4">
        Effective Date: {doc.effectiveDate}
      </p>
      <div className="space-y-6 text-slate-700 leading-relaxed">
        {doc.intro && <p>{doc.intro}</p>}
        {doc.sections.map((section) => (
          <React.Fragment key={section.heading}>
            <h2 className="font-['Manrope'] font-bold text-2xl text-black">
              {section.heading}
            </h2>
            <p>
              {section.body.includes("support@aiknotsit.com") ? (
                <>
                  {section.body.replace("support@aiknotsit.com", "")}
                  <a
                    href="mailto:support@aiknotsit.com"
                    className="text-[#0b4f4a] underline"
                  >
                    support@aiknotsit.com
                  </a>
                  .
                </>
              ) : (
                section.body
              )}
            </p>
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}
