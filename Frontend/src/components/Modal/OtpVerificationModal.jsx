import React, { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { KeyRound, Loader2, ShieldCheck } from "lucide-react";
import Modal from "./Modal";
import { Input } from "../Input";
import { setVerifiedReader } from "../../store/slices/preferencesSlice";
import { showToast } from "../../store/slices/uiSlice";
import {
  useSendBlogOtpMutation,
  useVerifyBlogOtpMutation,
  useSendAiTechOtpMutation,
  useVerifyAiTechOtpMutation,
} from "../../services/api";
import { isValidEmail, isValidPhone } from "../../utils/validators";

export default function OtpVerificationModal({
  open,
  onClose,
  mode = "blog", // "blog" | "ai-tech"
  targetId, // postId for blog, slug for ai-tech
  requireOtpStep = true,
  title = "Verify Your Details",
  subtitle = "Verify once with a one-time code to like or join the discussion.",
  onVerified,
}) {
  const dispatch = useDispatch();
  const [step, setStep] = useState("details");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [userId, setUserId] = useState("");
  const [error, setError] = useState("");

  const [sendBlogOtp, { isLoading: sendingBlogOtp }] = useSendBlogOtpMutation();
  const [verifyBlogOtp, { isLoading: verifyingBlogOtp }] =
    useVerifyBlogOtpMutation();
  const [sendAiTechOtp, { isLoading: sendingAiTechOtp }] =
    useSendAiTechOtpMutation();
  const [verifyAiTechOtp, { isLoading: verifyingAiTechOtp }] =
    useVerifyAiTechOtpMutation();

  const isSubmitting =
    sendingBlogOtp ||
    verifyingBlogOtp ||
    sendingAiTechOtp ||
    verifyingAiTechOtp;

  useEffect(() => {
    if (open) {
      setStep("details");
      setOtp("");
      setError("");
    }
  }, [open, targetId]);

  const handleSendOtp = async (event) => {
    event.preventDefault();
    setError("");

    if (!name.trim()) {
      setError("Please enter your full name.");
      return;
    }
    if (!isValidEmail(email)) {
      setError("Please enter a valid email address.");
      return;
    }
    if (!isValidPhone(phone)) {
      setError("Please enter a valid phone number.");
      return;
    }
    if (!targetId) {
      setError("Unable to identify the article for verification.");
      return;
    }

    try {
      const payload = {
        name: name.trim(),
        email: email.trim().toLowerCase(),
        phone: phone.trim(),
      };
      const res =
        mode === "ai-tech"
          ? await sendAiTechOtp({ slug: targetId, ...payload }).unwrap()
          : await sendBlogOtp({ postId: targetId, ...payload }).unwrap();

      const resolvedUserId = res?.userId || res?.data?.userId || "";
      setUserId(resolvedUserId);

      if (mode === "ai-tech" && !requireOtpStep) {
        const reader = { ...payload, userId: resolvedUserId };
        dispatch(setVerifiedReader(reader));
        onVerified?.(reader);
        onClose?.();
        return;
      }

      dispatch(
        showToast({
          type: "info",
          message:
            res?.message ||
            "Verification code sent to your email. Please enter the OTP below.",
        })
      );
      setStep("otp");
    } catch (err) {
      setError(
        err?.data?.message ||
          err?.data?.error ||
          "Could not send verification code. Please check your details and try again."
      );
    }
  };

  const handleVerifyOtp = async (event) => {
    event.preventDefault();
    setError("");
    if (!otp.trim() || otp.trim().length < 4) {
      setError("Please enter the verification code sent to your email.");
      return;
    }

    try {
      const normalizedEmail = email.trim().toLowerCase();
      let resolvedUserId = userId;
      if (mode === "ai-tech") {
        const res = await verifyAiTechOtp({
          slug: targetId,
          email: normalizedEmail,
          otp: otp.trim(),
        }).unwrap();
        resolvedUserId = res?.userId || resolvedUserId;
      } else if (mode === "blog") {
        const res = await verifyBlogOtp({
          postId: targetId,
          email: normalizedEmail,
          otp: otp.trim(),
        }).unwrap();
        resolvedUserId = res?.userId || resolvedUserId;
      }

      const reader = {
        name: name.trim(),
        email: normalizedEmail,
        phone: phone.trim(),
        userId: resolvedUserId,
        otp: otp.trim(),
      };
      dispatch(
        setVerifiedReader({
          name: reader.name,
          email: reader.email,
          phone: reader.phone,
          userId: reader.userId,
        })
      );
      await onVerified?.(reader);
      onClose?.();
    } catch (err) {
      setError(
        err?.data?.message ||
          err?.data?.error ||
          "Invalid or expired OTP. Please try again."
      );
    }
  };

  return (
    <Modal open={open} onClose={onClose} title={title} description={subtitle}>
      {step === "details" ? (
        <form onSubmit={handleSendOtp} className="space-y-4">
          <Input
            label="Full Name"
            name="readerName"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your full name"
            required
          />
          <Input
            label="Email Address"
            name="readerEmail"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.com"
            required
          />
          <Input
            label="Phone Number"
            name="readerPhone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 9876543210"
            required
          />

          {error && (
            <p
              role="alert"
              className="rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 font-['Inter'] text-[13px] text-[#d01424]"
            >
              {error}
            </p>
          )}

          <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-slate-200 px-5 py-2.5 font-['Inter'] text-sm font-semibold text-slate-700 hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex items-center gap-2 rounded-xl bg-[#0b4f4a] px-6 py-2.5 font-['Poppins'] text-sm font-semibold text-white transition-colors hover:bg-[#083a36] disabled:opacity-60"
            >
              {isSubmitting ? (
                <>
                  <Loader2 size={16} className="animate-spin" aria-hidden="true" />
                  Sending Code...
                </>
              ) : (
                <>
                  <ShieldCheck size={16} aria-hidden="true" />
                  Send Verification Code
                </>
              )}
            </button>
          </div>
        </form>
      ) : (
        <form onSubmit={handleVerifyOtp} className="space-y-4">
          <p className="rounded-xl bg-[#f0f7f6] px-4 py-3 font-['Inter'] text-[13px] text-[#0b4f4a]">
            A one-time verification code was sent to <strong>{email}</strong>.
          </p>
          <Input
            label="One-Time Password (OTP)"
            name="readerOtp"
            inputMode="text"
            autoComplete="one-time-code"
            autoCapitalize="none"
            spellCheck={false}
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            placeholder="Enter verification code"
            required
          />

          {error && (
            <p
              role="alert"
              className="rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 font-['Inter'] text-[13px] text-[#d01424]"
            >
              {error}
            </p>
          )}

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <button
              type="button"
              onClick={() => {
                setStep("details");
                setError("");
              }}
              className="font-['Inter'] text-xs font-semibold text-[#0b4f4a] hover:underline"
            >
              Change email or resend code
            </button>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={onClose}
                className="rounded-xl border border-slate-200 px-5 py-2.5 font-['Inter'] text-sm font-semibold text-slate-700 hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex items-center gap-2 rounded-xl bg-[#0b4f4a] px-6 py-2.5 font-['Poppins'] text-sm font-semibold text-white transition-colors hover:bg-[#083a36] disabled:opacity-60"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 size={16} className="animate-spin" aria-hidden="true" />
                    Verifying...
                  </>
                ) : (
                  <>
                    <KeyRound size={16} aria-hidden="true" />
                    Verify & Continue
                  </>
                )}
              </button>
            </div>
          </div>
        </form>
      )}
    </Modal>
  );
}
