import React from "react";
import { Check, Mail, MapPin, Phone, ShieldCheck } from "lucide-react";
import { legalContent } from "../../data/fallbackData";
import { PageMeta } from "../../components/Sections";
import NotFound from "../NotFound";

const ROUTE_BY_TYPE = {
  privacy: "/privacy-policy",
  terms: "/terms-of-service",
  cookies: "/cookie-policy",
};

function renderTextWithEmail(text) {
  const email = "Support@aiknotsit.com";
  const index = text.toLowerCase().indexOf(email.toLowerCase());
  if (index === -1) return text;

  const before = text.slice(0, index);
  const matched = text.slice(index, index + email.length);
  const after = text.slice(index + email.length);

  return (
    <>
      {before}
      <a
        href={`mailto:${matched}`}
        className="font-semibold text-[#0b4f4a] underline hover:text-[#083a36] dark:text-teal-300 dark:hover:text-teal-200"
      >
        {matched}
      </a>
      {after}
    </>
  );
}

export default function Legal({ type = "privacy" }) {
  const doc = legalContent[type] || null;
  if (!doc) return <NotFound />;

  const { contactBlock } = doc;

  return (
    <div className="w-full bg-white py-14 md:py-20">
      <PageMeta
        title={doc.metaTitle}
        description={doc.metaDescription}
        canonicalPath={ROUTE_BY_TYPE[type] || "/privacy-policy"}
      />

      <div className="mx-auto max-w-4xl px-5 sm:px-8 font-['Inter']">
        {/* Header */}
        <div className="mb-10 border-b border-slate-200 pb-8 dark:border-[#1f343b]">
          <div className="mb-4 inline-flex items-center gap-2 rounded-[8.8px] bg-[rgba(15,118,110,0.2)] px-4 py-1.5 font-['Inter'] text-xs font-bold uppercase tracking-wider text-[#0b4f4a]">
            <ShieldCheck size={15} aria-hidden="true" />
            <span>{doc.badge || "Legal"}</span>
          </div>

          <h1 className="font-['Manrope'] text-3xl font-bold text-black sm:text-4xl mb-4">
            {doc.title}
          </h1>

          {doc.intro && (
            <p className="text-base sm:text-lg leading-relaxed text-slate-700">
              {doc.intro}
            </p>
          )}
        </div>

        {/* Sections */}
        <div className="space-y-10 text-slate-700 leading-relaxed">
          {doc.sections.map((section) => (
            <section key={section.heading} className="space-y-4">
              <h2 className="font-['Manrope'] text-xl sm:text-2xl font-bold text-black">
                {section.heading}
              </h2>

              {section.lead && <p className="text-slate-700">{section.lead}</p>}

              {section.paragraphs?.map((paragraph, idx) => (
                <p key={idx} className="text-slate-700">
                  {renderTextWithEmail(paragraph)}
                </p>
              ))}

              {section.groups && (
                <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                  {section.groups.map((group) => (
                    <div
                      key={group.title}
                      className="rounded-2xl border border-slate-200 bg-[#f8fafc] p-5 dark:border-[#21373d] dark:bg-[#122024]"
                    >
                      <h3 className="mb-3 font-['Poppins'] text-base font-semibold text-black">
                        {group.title}
                      </h3>
                      <ul className="list-disc space-y-2 pl-5 text-sm sm:text-base text-slate-700">
                        {group.bullets.map((bullet, idx) => (
                          <li key={idx}>{bullet}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              )}

              {section.numberedItems && (
                <div className="space-y-3">
                  {section.numberedItems.map((item) => (
                    <div
                      key={item.badge}
                      className="flex items-start gap-3.5 rounded-xl border border-slate-200 bg-[#f8fafc] p-4 dark:border-[#21373d] dark:bg-[#122024]"
                    >
                      <span className="inline-flex h-8 min-w-8 shrink-0 items-center justify-center rounded-lg bg-[#c9e1de] px-2 font-['Manrope'] text-xs font-bold text-[#0b4f4a] dark:bg-[#133130] dark:text-teal-300">
                        {item.badge}
                      </span>
                      <p className="pt-0.5 text-slate-700">{item.text}</p>
                    </div>
                  ))}
                </div>
              )}

              {section.checks && (
                <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {section.checks.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 rounded-xl border border-slate-200 bg-[#f8fafc] px-4 py-3 text-slate-700 dark:border-[#21373d] dark:bg-[#122024]"
                    >
                      <Check
                        size={18}
                        strokeWidth={2.5}
                        className="mt-0.5 shrink-0 text-[#0b4f4a] dark:text-teal-300"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}

              {section.bullets && (
                <ul className="list-disc space-y-2 pl-5 text-slate-700">
                  {section.bullets.map((bullet, idx) => (
                    <li key={idx}>{bullet}</li>
                  ))}
                </ul>
              )}

              {section.labeledBullets && (
                <ul className="space-y-2.5 text-slate-700">
                  {section.labeledBullets.map((item) => (
                    <li
                      key={item.label}
                      className="rounded-xl border border-slate-200 bg-[#f8fafc] p-4 dark:border-[#21373d] dark:bg-[#122024]"
                    >
                      <strong className="font-semibold text-black">
                        {item.label}{" "}
                      </strong>
                      <span>{item.text}</span>
                    </li>
                  ))}
                </ul>
              )}

              {section.cards && (
                <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                  {section.cards.map((card) => (
                    <div
                      key={card.title}
                      className="rounded-2xl border border-slate-200 bg-[#f8fafc] p-5 dark:border-[#21373d] dark:bg-[#122024]"
                    >
                      <h3 className="mb-2 font-['Poppins'] text-base font-semibold text-black">
                        {card.title}
                      </h3>
                      <p className="text-sm sm:text-base text-slate-700">
                        {card.body}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              {section.note && (
                <p className="pt-1 text-slate-700">
                  {renderTextWithEmail(section.note)}
                </p>
              )}
            </section>
          ))}

          {/* Contact / Questions Block */}
          {contactBlock && (
            <section className="rounded-2xl border border-[#0b4f4a]/20 bg-[#f0f7f6] p-6 sm:p-8 dark:border-[#1f3d42] dark:bg-[#112126]">
              <h2 className="mb-2 font-['Manrope'] text-xl sm:text-2xl font-bold text-black">
                {contactBlock.heading}
              </h2>
              <p className="mb-6 text-slate-700">{contactBlock.description}</p>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <a
                  href={`mailto:${contactBlock.email}`}
                  className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-4 transition-colors hover:border-[#0b4f4a] dark:border-[#223940] dark:bg-[#15282e]"
                >
                  <Mail
                    size={18}
                    className="mt-0.5 shrink-0 text-[#0b4f4a] dark:text-teal-300"
                    aria-hidden="true"
                  />
                  <div className="min-w-0">
                    <span className="block text-xs font-semibold uppercase tracking-wide text-slate-500">
                      Email
                    </span>
                    <span className="break-all text-sm font-medium text-black">
                      {contactBlock.email}
                    </span>
                  </div>
                </a>

                <a
                  href="tel:+919630466070"
                  className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-4 transition-colors hover:border-[#0b4f4a] dark:border-[#223940] dark:bg-[#15282e]"
                >
                  <Phone
                    size={18}
                    className="mt-0.5 shrink-0 text-[#0b4f4a] dark:text-teal-300"
                    aria-hidden="true"
                  />
                  <div>
                    <span className="block text-xs font-semibold uppercase tracking-wide text-slate-500">
                      Phone
                    </span>
                    <span className="text-sm font-medium text-black">
                      {contactBlock.phone}
                    </span>
                  </div>
                </a>

                <div className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-4 dark:border-[#223940] dark:bg-[#15282e]">
                  <MapPin
                    size={18}
                    className="mt-0.5 shrink-0 text-[#0b4f4a] dark:text-teal-300"
                    aria-hidden="true"
                  />
                  <div>
                    <span className="block text-xs font-semibold uppercase tracking-wide text-slate-500">
                      {contactBlock.locationLabel || "Location"}
                    </span>
                    <span className="text-sm font-medium text-black">
                      {contactBlock.location}
                    </span>
                  </div>
                </div>
              </div>

              {contactBlock.acknowledgement && (
                <p className="mt-6 border-t border-slate-200 pt-4 text-sm text-slate-600 dark:border-[#223940]">
                  {contactBlock.acknowledgement}
                </p>
              )}
            </section>
          )}
        </div>
      </div>
    </div>
  );
}
