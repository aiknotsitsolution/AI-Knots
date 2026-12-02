import React, { useState } from "react";
import ReCAPTCHA from "react-google-recaptcha";
import {
  MapPin,
  Clock,
  Phone,
  Mail,
  Send,
  ShieldCheck,
  CheckCircle2
} from "lucide-react";

const RECAPTCHA_TEST_SITE_KEY = "6LeIxAcTAAAAAJcZVRqyHh71UMIEGNQ_MXjiZKhI";

export default function Contact() {
  const siteKey =
    import.meta.env.VITE_RECAPTCHA_SITE_KEY ||
    (import.meta.env.DEV ? RECAPTCHA_TEST_SITE_KEY : "");
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    profession: "",
    query: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [captchaToken, setCaptchaToken] = useState(null);
  const [captchaError, setCaptchaError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!captchaToken) {
      setCaptchaError("Please complete the reCAPTCHA challenge.");
      return;
    }
    setSubmitted(true);
  };

  return (
    <div className="w-full bg-white flex flex-col items-center">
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
                  }}
                  className="mt-4 px-6 py-2 bg-[#0b4f4a] text-white rounded-xl font-medium"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Full Name */}
                  <div className="flex flex-col gap-2">
                    <label className="font-['Manrope'] font-semibold text-slate-700 text-sm">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Enter your full name"
                      value={formData.fullName}
                      onChange={(e) =>
                        setFormData({ ...formData, fullName: e.target.value })
                      }
                      className="w-full px-5 py-4 rounded-xl border border-slate-300 focus:border-[#0b4f4a] focus:ring-2 focus:ring-[#0b4f4a]/20 outline-none text-slate-800 placeholder-slate-400 font-['Inter']"
                    />
                  </div>

                  {/* Email Address */}
                  <div className="flex flex-col gap-2">
                    <label className="font-['Manrope'] font-semibold text-slate-700 text-sm">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="Enter your email address"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      className="w-full px-5 py-4 rounded-xl border border-slate-300 focus:border-[#0b4f4a] focus:ring-2 focus:ring-[#0b4f4a]/20 outline-none text-slate-800 placeholder-slate-400 font-['Inter']"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Phone Number */}
                  <div className="flex flex-col gap-2">
                    <label className="font-['Manrope'] font-semibold text-slate-700 text-sm">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="Enter your phone number"
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData({ ...formData, phone: e.target.value })
                      }
                      className="w-full px-5 py-4 rounded-xl border border-slate-300 focus:border-[#0b4f4a] focus:ring-2 focus:ring-[#0b4f4a]/20 outline-none text-slate-800 placeholder-slate-400 font-['Inter']"
                    />
                  </div>

                  {/* Profession / Requirement */}
                  <div className="flex flex-col gap-2">
                    <label className="font-['Manrope'] font-semibold text-slate-700 text-sm">
                      Select Profession *
                    </label>
                    <select
                      required
                      value={formData.profession}
                      onChange={(e) =>
                        setFormData({ ...formData, profession: e.target.value })
                      }
                      className="w-full px-5 py-4 rounded-xl border border-slate-300 focus:border-[#0b4f4a] focus:ring-2 focus:ring-[#0b4f4a]/20 outline-none text-slate-800 font-['Inter'] bg-white"
                    >
                      <option value="">Select Profession</option>
                      <option value="Business Owner / Founder">Business Owner / Founder</option>
                      <option value="CTO / Tech Lead">CTO / Tech Lead</option>
                      <option value="Product Manager">Product Manager</option>
                      <option value="Marketing Director">Marketing Director</option>
                      <option value="Developer / Engineer">Developer / Engineer</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                </div>

                {/* Message Query */}
                <div className="flex flex-col gap-2">
                  <label className="font-['Manrope'] font-semibold text-slate-700 text-sm">
                    Query / Message *
                  </label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Write your query here..."
                    value={formData.query}
                    onChange={(e) =>
                      setFormData({ ...formData, query: e.target.value })
                    }
                    className="w-full px-5 py-4 rounded-xl border border-slate-300 focus:border-[#0b4f4a] focus:ring-2 focus:ring-[#0b4f4a]/20 outline-none text-slate-800 placeholder-slate-400 font-['Inter'] resize-none"
                  ></textarea>
                </div>

                <div className="flex flex-col gap-2">
                  {siteKey ? (
                    <ReCAPTCHA
                      sitekey={siteKey}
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
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-3 bg-[#0b4f4a] hover:bg-[#083a36] text-white font-['Poppins'] font-semibold text-xl py-4 rounded-2xl shadow-md transition-all transform hover:-translate-y-0.5 mt-2"
                >
                    <span>Start a Conversation</span>
                  <Send size={16.2} />
                </button>
              </form>
            )}
          </div>

          {/* Interactive Google Map / Office Showcase */}
          <div className="lg:col-span-5 rounded-[22.4px] overflow-hidden border border-slate-200 shadow-sm h-[320px] lg:h-auto min-h-[336px] relative bg-slate-100">
            <iframe
              title="AI KNOTS Bhopal Office Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3666.1923485741517!2d77.43285747510103!3d23.236109979024256!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x397c42674e5025a1%3A0x6b09f7a75044458b!2sZone-II%2C%20Maharana%20Pratap%20Nagar%2C%20Bhopal%2C%20Madhya%20Pradesh%20462011!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
              className="w-full h-full border-0 grayscale"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>

        {/* 3 Detail Cards - Exact Figma: Office Address, Working Hours, Phone & Email */}
        <h2 className="type-section-title font-['Manrope'] font-bold text-black text-center mt-14 mb-8">
          Contact Information
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Card 1: Office Address */}
          <div className="site-card bg-white border border-slate-200 shadow-sm flex flex-col items-center text-center">
            <div className="p-4 bg-teal-50 rounded-2xl text-[#0b4f4a] mb-5">
              <MapPin size={28.8} />
            </div>
            <h3 className="font-['Manrope'] font-bold text-2xl text-black mb-3">
              Office Address
            </h3>
            <p className="font-['Inter'] text-slate-600 text-base leading-relaxed">
              103, Goyal Vihar, Plot No 31-C, Zone 2, M.P. Nagar, Bhopal - 462011, Madhya Pradesh, India
            </p>
          </div>

          {/* Card 2: Working Hours */}
          <div className="site-card bg-white border border-slate-200 shadow-sm flex flex-col items-center text-center">
            <div className="p-4 bg-teal-50 rounded-2xl text-[#0b4f4a] mb-5">
              <Clock size={28.8} />
            </div>
            <h3 className="font-['Manrope'] font-bold text-2xl text-black mb-3">
              Working Hours
            </h3>
            <p className="font-['Inter'] text-slate-600 text-base leading-relaxed">
              Mon – Sat: 10:00 AM – 7:00 PM<br />
              Sunday: Closed
            </p>
          </div>

          {/* Card 3: Phone & Email */}
          <div className="site-card bg-white border border-slate-200 shadow-sm flex flex-col items-center text-center">
            <div className="p-4 bg-teal-50 rounded-2xl text-[#0b4f4a] mb-5">
              <Phone size={28.8} />
            </div>
            <h3 className="font-['Manrope'] font-bold text-2xl text-black mb-3">
              Get In Touch
            </h3>
            <p className="font-['Inter'] text-slate-600 text-base leading-relaxed">
              Phone:{" "}
              <a href="tel:+919630466070" className="text-[#0b4f4a] font-semibold hover:underline">
                +91 9630466070
              </a>
              <br />
              Email:{" "}
              <a href="mailto:support@aiknotsit.com" className="text-[#0b4f4a] font-semibold hover:underline">
                support@aiknotsit.com
              </a>
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
