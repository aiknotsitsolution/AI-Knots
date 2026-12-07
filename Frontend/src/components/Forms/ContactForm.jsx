import React, { useEffect, useRef, useState } from "react";
import ReCAPTCHA from "react-google-recaptcha";
import { useDispatch } from "react-redux";
import { ArrowRight, CheckCircle2, Loader2 } from "lucide-react";
import { Input, Select, Textarea } from "../Input";
import { GradientCard } from "../Cards";
import { useSubmitContactMutation } from "../../services/api";
import { APP_CONFIG } from "../../constants/appConfig";
import { validateContactForm } from "../../utils/validators";
import { showToast } from "../../store/slices/uiSlice";

const PROFESSION_OPTIONS = [
  "Founder / CEO",
  "CTO / Product Head",
  "Marketing Manager",
  "Operations Lead",
  "Business Owner",
  "Software Engineer",
  "Other",
];

export default function ContactForm({ initialSubject = "" }) {
  const dispatch = useDispatch();
  const recaptchaRef = useRef(null);
  const [submitContact, { isLoading }] = useSubmitContactMutation();

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    profession: "",
    query: initialSubject ? `Inquiry regarding: ${initialSubject}\n` : "",
  });
  const [captchaToken, setCaptchaToken] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [submittedInfo, setSubmittedInfo] = useState(null);

  useEffect(() => {
    if (initialSubject) {
      setFormData((prev) => ({
        ...prev,
        query: prev.query || `Inquiry regarding: ${initialSubject}\n`,
      }));
    }
  }, [initialSubject]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errorMessage) setErrorMessage("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage("");

    const validationError = validateContactForm(formData);
    if (validationError) {
      setErrorMessage(validationError);
      return;
    }

    if (!APP_CONFIG.recaptchaSiteKey) {
      setErrorMessage(
        "Verification widget is unavailable because VITE_RECAPTCHA_SITE_KEY is not configured. Please reach us directly by email or phone."
      );
      return;
    }

    if (!captchaToken) {
      setErrorMessage("Please complete the reCAPTCHA verification before sending.");
      return;
    }

    try {
      const response = await submitContact({
        username: formData.fullName.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim(),
        subject: formData.profession.trim(),
        message: formData.query.trim(),
        captcha: captchaToken,
      }).unwrap();

      setSubmittedInfo({
        name: formData.fullName.trim(),
        email: formData.email.trim(),
        message:
          response?.message ||
          "Thank you! Our team has received your inquiry and will reply shortly.",
      });
      dispatch(
        showToast({
          type: "success",
          message: "Message sent successfully.",
        })
      );
      setFormData({
        fullName: "",
        email: "",
        phone: "",
        profession: "",
        query: "",
      });
      setCaptchaToken("");
      recaptchaRef.current?.reset();
    } catch (err) {
      const serverMsg =
        err?.data?.message ||
        err?.data?.error ||
        "Unable to submit your inquiry right now. Please try again or email support@aiknotsit.com.";
      setErrorMessage(serverMsg);
      dispatch(showToast({ type: "error", message: serverMsg }));
    }
  };

  return (
    <GradientCard className="h-full rounded-[20px] p-6 md:p-10">
      <div className="mb-8">
        <span className="inline-flex items-center rounded-[8.8px] bg-[rgba(15,118,110,0.2)] px-4 py-1.5 font-['Inter'] text-[12px] font-bold text-[#0b4f4a]">
          GET IN TOUCH
        </span>
        <h2 className="mt-4 font-['Manrope'] text-[30px] font-bold leading-tight text-black md:text-[36px]">
          Send Us a Message
        </h2>
        <p className="mt-2 font-['Inter'] text-[15px] text-slate-600">
          Tell us about your project, timeline, or technical challenge. Every inquiry goes directly to our engineering team.
        </p>
      </div>

      {submittedInfo ? (
        <div
          role="status"
          className="flex flex-col items-start rounded-[16px] border border-emerald-200 bg-white p-7 text-left shadow-xs"
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-[#0b4f4a]">
            <CheckCircle2 size={26} aria-hidden="true" />
          </div>
          <h3 className="mt-4 font-['Manrope'] text-[22px] font-bold text-black">
            Inquiry Received
          </h3>
          <p className="mt-2 font-['Inter'] text-[15px] leading-6 text-slate-600">
            {submittedInfo.message}
          </p>
          <p className="mt-2 font-['Inter'] text-[13px] text-slate-500">
            Confirmation reference sent to <strong>{submittedInfo.email}</strong>.
          </p>
          <button
            type="button"
            onClick={() => setSubmittedInfo(null)}
            className="mt-6 rounded-xl bg-[#0b4f4a] px-6 py-3 font-['Poppins'] text-sm font-semibold text-white transition-colors hover:bg-[#083a36]"
          >
            Send Another Message
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="space-y-5">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <Input
              label="Full Name"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              placeholder="Aarav Sharma"
              required
            />
            <Input
              label="Email Address"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="aarav@company.com"
              required
            />
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <Input
              label="Phone Number"
              name="phone"
              type="tel"
              value={formData.phone}
              onChange={handleChange}
              placeholder="+91 9876543210"
              required
            />
            <Select
              label="Your Role / Profession"
              name="profession"
              value={formData.profession}
              onChange={handleChange}
              options={PROFESSION_OPTIONS}
              placeholder="Select your role"
              required
            />
          </div>

          <Textarea
            label="Project Details & Inquiry"
            name="query"
            rows={5}
            value={formData.query}
            onChange={handleChange}
            placeholder="Briefly describe what you're looking to build, automate, or improve..."
            required
          />

          <div>
            {APP_CONFIG.recaptchaSiteKey ? (
              <div className="overflow-x-auto">
                <ReCAPTCHA
                  ref={recaptchaRef}
                  sitekey={APP_CONFIG.recaptchaSiteKey}
                  onChange={(token) => {
                    setCaptchaToken(token || "");
                    if (errorMessage) setErrorMessage("");
                  }}
                  onExpired={() => setCaptchaToken("")}
                />
              </div>
            ) : (
              <p className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 font-['Inter'] text-[13px] text-amber-900">
                reCAPTCHA verification key (`VITE_RECAPTCHA_SITE_KEY`) is not configured in this environment. You can still contact us directly at{" "}
                <a href="mailto:support@aiknotsit.com" className="font-semibold underline">
                  support@aiknotsit.com
                </a>
                .
              </p>
            )}
          </div>

          {errorMessage && (
            <p
              role="alert"
              className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 font-['Inter'] text-[13px] text-[#d01424]"
            >
              {errorMessage}
            </p>
          )}

          <button
            type="submit"
            disabled={isLoading}
            className="inline-flex w-full items-center justify-center gap-2.5 rounded-[12px] bg-[#0b4f4a] px-8 py-4 font-['Poppins'] text-[16px] font-semibold text-white shadow-md transition-colors hover:bg-[#083a36] disabled:opacity-60 sm:w-auto"
          >
            {isLoading ? (
              <>
                <Loader2 size={18} className="animate-spin" aria-hidden="true" />
                Sending Inquiry...
              </>
            ) : (
              <>
                <span>Send Message</span>
                <ArrowRight size={18} aria-hidden="true" />
              </>
            )}
          </button>
        </form>
      )}
    </GradientCard>
  );
}
