import React from "react";
import { legalContent } from "../../data/fallbackData";
import { PageMeta } from "../../components/Sections";
import NotFound from "../NotFound";

const ROUTE_BY_TYPE = {
  privacy: "/privacy-policy",
  terms: "/terms-of-service",
  cookies: "/cookie-policy",
};

export default function Legal({ type = "privacy" }) {
  const doc = legalContent[type] || null;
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
        {doc.sections.map((section) => {
          const email = "support@aiknotsit.com";
          const hasEmail = section.body.includes(email);
          const [beforeEmail, afterEmail] = hasEmail
            ? section.body.split(email)
            : [section.body, ""];

          return (
            <React.Fragment key={section.heading}>
              <h2 className="font-['Manrope'] font-bold text-2xl text-black">
                {section.heading}
              </h2>
              <p>
                {hasEmail ? (
                  <>
                    {beforeEmail}
                    <a
                      href={`mailto:${email}`}
                      className="text-[#0b4f4a] underline"
                    >
                      {email}
                    </a>
                    {afterEmail}
                  </>
                ) : (
                  section.body
                )}
              </p>
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
}
