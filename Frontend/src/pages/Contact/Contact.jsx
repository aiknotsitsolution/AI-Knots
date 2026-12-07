import React, { useEffect, useRef, useState } from "react";
import ReCAPTCHA from "react-google-recaptcha";
import { useSelector } from "react-redux";
import { useSearchParams } from "react-router-dom";
import {
  ArrowRight,
  Building2,
  Briefcase,
  Phone,
  Mail,
  ShieldCheck,
  CheckCircle2,
  Loader2,
} from "lucide-react";
import { useSubmitContactMutation } from "../../services/api";
import { APP_CONFIG } from "../../constants/appConfig";
import { PageMeta } from "../../components/Sections";
import { selectTheme } from "../../store/selectors";
import { validateContactForm } from "../../utils/validators";

const PROFESSION_OPTIONS = [
  "Business Owner / Founder",
  "CTO / Tech Lead",
  "Product Manager",
  "Marketing Director",
  "Developer / Engineer",
  "Other",
];

export default function Contact() {
  const [searchParams] = useSearchParams();
  const initialService = searchParams.get("service") || "";

  const [submitContact, { isLoading }] = useSubmitContactMutation();
  const recaptchaRef = useRef(null);
  const theme = useSelector(selectTheme);
  const isDark = theme === "dark";

  useEffect(() => {
    setCaptchaToken(null);
    setCaptchaError("");
  }, [theme]);

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    profession: "",
    query: initialService ? `Inquiry regarding: ${initialService}\n` : "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [captchaToken, setCaptchaToken] = useState(null);
  const [captchaError, setCaptchaError] = useState("");
  const [formError, setFormError] = useState("");

  const handleChange = (field) => (event) => {
    setFormData((current) => ({ ...current, [field]: event.target.value }));
    if (formError) setFormError("");
    if (captchaError) setCaptchaError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError("");
    setCaptchaError("");

    const validationError = validateContactForm(formData);
    if (validationError) {
      setFormError(validationError);
      return;
    }

    if (!APP_CONFIG.recaptchaSiteKey) {
      setCaptchaError(
        "reCAPTCHA is not configured. Set VITE_RECAPTCHA_SITE_KEY for this deployment."
      );
      return;
    }

    if (!captchaToken) {
      setCaptchaError("Please complete the reCAPTCHA challenge.");
      return;
    }

    try {
      await submitContact({
        username: formData.fullName.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim(),
        subject: formData.profession.trim(),
        message: formData.query.trim(),
        captcha: captchaToken,
      }).unwrap();
      setSubmitted(true);
    } catch (err) {
      setFormError(
        err?.data?.message ||
          err?.data?.error ||
          "Unable to submit your inquiry right now. Please try again or email support@aiknotsit.com."
      );
    }
  };

  return (
    <div className="w-full bg-white flex flex-col items-center">
      <PageMeta
        title="Contact Us"
        description="Get in touch with AI Knots IT Solution in Bhopal for software development, UI/UX design, custom ERP, AI automation, and digital growth."
        canonicalPath="/contact"
      />

      {/* Banner Header */}
      <section className="w-full py-16 md:py-20 bg-[#f8fafc] border-b border-slate-200 text-center">
        <div className="max-w-[1254.4px] mx-auto px-4 sm:px-8 flex flex-col items-center">
          <div className="inline-flex items-center gap-2 bg-[rgba(15,118,110,0.2)] text-[#0b4f4a] px-4 py-1.5 rounded-[8.8px] mb-4 font-['Inter'] font-bold text-sm tracking-wide">
            <ShieldCheck size={12} />
            <span>GET IN TOUCH</span>
          </div>
          <h1 className="font-['Manrope'] font-bold text-black mb-4">
            Let&apos;s Connect and Create Something Meaningful.
          </h1>
          <p className="font-['Inter'] font-normal text-lg md:text-[17.6px] text-[#475569] max-w-4xl leading-relaxed">
            Have a project in mind or looking for the right technology partner?
            Let&apos;s connect and explore how we can turn your ideas into practical digital solutions.
          </p>
        </div>
      </section>

      {/* Main Form & Map / Office Info Section */}
      <section className="w-full py-16 md:py-24 max-w-[1254.4px] mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Contact Form (Exact Figma fields: Name, Email, Phone, Profession, Query, Submit) */}
          <div className="site-card site-card--large lg:col-span-7 bg-white border border-slate-200 shadow-sm">
            <h2 className="font-['Manrope'] font-bold text-2xl md:text-3xl text-black mb-2">
              Send Us a Message
            </h2>
            <p className="font-['Inter'] text-slate-600 mb-8">
              Fill out the form below and our team will get back to you within 24 hours.
            </p>

            {submitted ? (
              <div className="p-8 bg-teal-50 border border-teal-200 rounded-2xl text-center flex flex-col items-center gap-3">
                <CheckCircle2 size={37.5} className="text-[#0b4f4a]" />
                <h3 className="font-['Manrope'] font-bold text-2xl text-[#0b4f4a]">
                  Thank You!
                </h3>
                <p className="font-['Inter'] text-slate-700">
                  Your query has been submitted successfully. We will reach out to you shortly.
                </p>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setCaptchaToken(null);
                    setCaptchaError("");
                    setFormError("");
                    setFormData({
                      fullName: "",
                      email: "",
                      phone: "",
                      profession: "",
                      query: "",
                    });
                    recaptchaRef.current?.reset();
                  }}
                  className="mt-4 px-6 py-2 bg-[#0b4f4a] text-white rounded-xl font-medium"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Full Name */}
                  <div className="flex flex-col gap-2">
                    <label
                      htmlFor="contact-full-name"
                      className="font-['Manrope'] font-semibold text-slate-700 text-sm"
                    >
                      Full Name *
                    </label>
                    <input
                      id="contact-full-name"
                      type="text"
                      required
                      aria-required="true"
                      placeholder="Enter your full name"
                      value={formData.fullName}
                      onChange={handleChange("fullName")}
                      className="w-full px-5 py-4 rounded-xl border border-slate-300 focus:border-[#0b4f4a] focus:ring-2 focus:ring-[#0b4f4a]/20 outline-none text-slate-800 placeholder-slate-400 font-['Inter']"
                    />
                  </div>

                  {/* Email Address */}
                  <div className="flex flex-col gap-2">
                    <label
                      htmlFor="contact-email"
                      className="font-['Manrope'] font-semibold text-slate-700 text-sm"
                    >
                      Email Address *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      aria-required="true"
                      placeholder="Enter your email address"
                      value={formData.email}
                      onChange={handleChange("email")}
                      className="w-full px-5 py-4 rounded-xl border border-slate-300 focus:border-[#0b4f4a] focus:ring-2 focus:ring-[#0b4f4a]/20 outline-none text-slate-800 placeholder-slate-400 font-['Inter']"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Phone Number */}
                  <div className="flex flex-col gap-2">
                    <label
                      htmlFor="contact-phone"
                      className="font-['Manrope'] font-semibold text-slate-700 text-sm"
                    >
                      Phone Number *
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      required
                      aria-required="true"
                      placeholder="Enter your phone number"
                      value={formData.phone}
                      onChange={handleChange("phone")}
                      className="w-full px-5 py-4 rounded-xl border border-slate-300 focus:border-[#0b4f4a] focus:ring-2 focus:ring-[#0b4f4a]/20 outline-none text-slate-800 placeholder-slate-400 font-['Inter']"
                    />
                  </div>

                  {/* Profession / Requirement */}
                  <div className="flex flex-col gap-2">
                    <label
                      htmlFor="contact-profession"
                      className="font-['Manrope'] font-semibold text-slate-700 text-sm"
                    >
                      Select Profession *
                    </label>
                    <select
                      id="contact-profession"
                      required
                      aria-required="true"
                      value={formData.profession}
                      onChange={handleChange("profession")}
                      className="w-full px-5 py-4 rounded-xl border border-slate-300 focus:border-[#0b4f4a] focus:ring-2 focus:ring-[#0b4f4a]/20 outline-none text-slate-800 font-['Inter'] bg-white"
                    >
                      <option value="">Select Profession</option>
                      {PROFESSION_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Message Query */}
                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="contact-query"
                    className="font-['Manrope'] font-semibold text-slate-700 text-sm"
                  >
                    Query / Message *
                  </label>
                  <textarea
                    id="contact-query"
                    rows={4}
                    required
                    aria-required="true"
                    placeholder="Write your query here..."
                    value={formData.query}
                    onChange={handleChange("query")}
                    className="w-full px-5 py-4 rounded-xl border border-slate-300 focus:border-[#0b4f4a] focus:ring-2 focus:ring-[#0b4f4a]/20 outline-none text-slate-800 placeholder-slate-400 font-['Inter'] resize-none"
                  ></textarea>
                </div>

                <div className="flex flex-col gap-2">
                  {APP_CONFIG.recaptchaSiteKey ? (
                    <div className="w-fit max-w-full overflow-hidden rounded-[6px] border border-slate-200/80 bg-[#f9f9f9] shadow-xs dark:border-[#2c434a] dark:bg-[#222222] max-[360px]:origin-top-left max-[360px]:scale-[0.88]">
                      <ReCAPTCHA
                        key={theme}
                        ref={recaptchaRef}
                        theme={isDark ? "dark" : "light"}
                        sitekey={APP_CONFIG.recaptchaSiteKey}
                        onChange={(token) => {
                          setCaptchaToken(token);
                          setCaptchaError("");
                        }}
                        onExpired={() => {
                          setCaptchaToken(null);
                          setCaptchaError("The reCAPTCHA expired. Please verify again.");
                        }}
                        onErrored={() => {
                          setCaptchaToken(null);
                          setCaptchaError("reCAPTCHA could not load. Please try again.");
                        }}
                      />
                    </div>
                  ) : (
                    <p className="font-['Inter'] text-sm text-red-700" role="alert">
                      reCAPTCHA is not configured. Set VITE_RECAPTCHA_SITE_KEY for this deployment.
                    </p>
                  )}
                  {captchaError && (
                    <p className="font-['Inter'] text-sm text-red-700" role="alert">
                      {captchaError}
                    </p>
                  )}
                  {formError && (
                    <p className="font-['Inter'] text-sm text-red-700" role="alert">
                      {formError}
                    </p>
                  )}
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isLoading}
                  className="group w-full inline-flex items-center justify-center gap-3 bg-[#0b4f4a] hover:bg-[#083a36] text-white font-['Poppins'] font-semibold text-xl py-4 rounded-2xl shadow-md transition-all transform hover:-translate-y-0.5 mt-2 disabled:opacity-60"
                >
                  {isLoading ? (
                    <>
                      <span>Sending...</span>
                      <Loader2 size={18} className="animate-spin" aria-hidden="true" />
                    </>
                  ) : (
                    <>
                      <span>Start a Conversation</span>
                      <ArrowRight
                        size={18}
                        className="transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>

          {/* Interactive Google Map / Office Showcase */}
          <div className="lg:col-span-5 rounded-[22.4px] overflow-hidden border border-slate-200 shadow-sm h-[320px] lg:h-auto min-h-[336px] relative bg-slate-100">
            <iframe
              title="AI KNOTS Bhopal Office Location"
              src="https://maps.google.com/maps?q=AI+Knots+IT+Solution,+103+Goyal+Vihar,+Plot+No+31-C,+Zone+2,+MP+Nagar,+Bhopal,+Madhya+Pradesh+462011&output=embed"
              className="w-full h-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </section>

      {/* Contact Information */}
      <section className="w-full bg-[#f8fafc] py-8 md:py-10">
        <div className="max-w-[1254.4px] mx-auto w-full px-4 sm:px-8">
          <div className="rounded-2xl bg-white p-5 md:p-7">
            <h2 className="type-section-title mb-5 text-left font-['Manrope'] font-bold text-black">
              Contact Information
            </h2>
            <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-[1fr_1fr_0.82fr]">
              <div className="flex min-h-[188px] flex-col items-center justify-center rounded-xl border border-slate-200 bg-white p-5 text-center shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="flex size-14 shrink-0 items-center justify-center rounded-full bg-[#e2eee8] text-[#0b4f4a]">
                    <Building2 size={24} />
                  </div>
                  <h3 className="font-['Manrope'] text-xl font-bold text-black">
                    Office Address
                  </h3>
                </div>
                <a
                  href="https://maps.google.com/?q=AI+Knots+IT+Solution,+103+Goyal+Vihar,+Plot+No+31-C,+Zone+2,+MP+Nagar,+Bhopal,+Madhya+Pradesh+462011"
                  target="_blank"
                  rel="noreferrer"
                  className="mt-2 max-w-[360px] font-['Inter'] text-[15px] leading-[1.5] text-slate-600 hover:text-[#0b4f4a] hover:underline"
                >
                  103, Goyal Vihar, Plot No 31-C, Zone 2, M.P. Nagar, Bhopal -
                  462011, Madhya Pradesh, India
                </a>
              </div>

              <div className="flex min-h-[188px] flex-col items-center justify-center rounded-xl border border-slate-200 bg-white p-5 text-center shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="flex size-14 shrink-0 items-center justify-center rounded-full bg-[#e2eee8] text-[#0b4f4a]">
                    <Briefcase size={24} />
                  </div>
                  <h3 className="font-['Manrope'] text-xl font-bold text-black">
                    Working Hours
                  </h3>
                </div>
                <p className="mt-2 font-['Inter'] text-[15px] leading-[1.5] text-slate-600">
                  Mon – Sat: 10:00 AM – 7:00 PM<br />
                  Sunday: Closed
                </p>
              </div>

              <div className="flex flex-col gap-2 md:col-span-2 lg:col-span-1">
                <div className="flex min-h-[90px] items-center gap-3 rounded-xl border border-slate-200 bg-white p-3 shadow-sm">
                  <div className="flex size-14 shrink-0 items-center justify-center rounded-full bg-[#e2eee8] text-[#0b4f4a]">
                    <Phone size={22} />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-['Manrope'] text-lg font-bold text-black">
                      Phone
                    </h3>
                    <a
                      href="tel:+919630466070"
                      className="font-['Inter'] text-[15px] text-slate-600 hover:text-[#0b4f4a] hover:underline"
                    >
                      +91 9630466070
                    </a>
                  </div>
                </div>
                <div className="flex min-h-[90px] items-center gap-3 rounded-xl border border-slate-200 bg-white p-3 shadow-sm">
                  <div className="flex size-14 shrink-0 items-center justify-center rounded-full bg-[#e2eee8] text-[#0b4f4a]">
                    <Mail size={22} />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-['Manrope'] text-lg font-bold text-black">
                      Email
                    </h3>
                    <a
                      href="mailto:support@aiknotsit.com"
                      className="break-all font-['Inter'] text-[15px] text-slate-600 hover:text-[#0b4f4a] hover:underline"
                    >
                      support@aiknotsit.com
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
