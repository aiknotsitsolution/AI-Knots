import React, { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { CheckCircle2, FileUp, Loader2 } from "lucide-react";
import { Modal } from "../Modal";
import { Input } from "../Input";
import { useApplyForJobMutation } from "../../services/api";
import { validateJobApplication } from "../../utils/validators";
import { showToast } from "../../store/slices/uiSlice";

export default function JobApplicationModal({ open, onClose, job }) {
  const dispatch = useDispatch();
  const [applyForJob, { isLoading }] = useApplyForJobMutation();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [resume, setResume] = useState(null);
  const [error, setError] = useState("");
  const [submittedMsg, setSubmittedMsg] = useState("");

  useEffect(() => {
    if (open) {
      setError("");
      setSubmittedMsg("");
      setResume(null);
    }
  }, [open, job?.id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const validationError = validateJobApplication({
      name,
      email,
      phone,
      resume,
    });
    if (validationError) {
      setError(validationError);
      return;
    }

    if (!job?.id) {
      setError("Invalid job position selected.");
      return;
    }

    const formData = new FormData();
    formData.append("name", name.trim());
    formData.append("email", email.trim());
    formData.append("phone", phone.trim());
    formData.append("resume", resume);

    try {
      const res = await applyForJob({ jobId: job.id, formData }).unwrap();
      const successMessage =
        res?.message ||
        `Your application for ${job.title} has been submitted successfully.`;
      setSubmittedMsg(successMessage);
      dispatch(showToast({ type: "success", message: "Application submitted!" }));
      setName("");
      setEmail("");
      setPhone("");
      setResume(null);
    } catch (err) {
      const msg =
        err?.data?.message ||
        err?.data?.error ||
        "Unable to submit application. Please verify your file format and try again.";
      setError(msg);
      dispatch(showToast({ type: "error", message: msg }));
    }
  };

  const hasDescription = Boolean(job?.description?.trim());

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={job ? `Apply for ${job.title}` : "Apply for Position"}
      description={
        job?.category
          ? `${job.category}${job.endDate ? ` • Closes ${job.endDate}` : ""}`
          : "Submit your details and resume (PDF, DOC, or DOCX up to 10 MB)."
      }
      maxWidthClass={hasDescription && !submittedMsg ? "max-w-3xl" : "max-w-lg"}
    >
      {submittedMsg ? (
        <div role="status" className="rounded-2xl border border-emerald-200 bg-emerald-50 p-6 text-center">
          <CheckCircle2
            size={36}
            className="mx-auto text-[#0b4f4a]"
            aria-hidden="true"
          />
          <h3 className="mt-3 font-['Manrope'] text-xl font-bold text-black">
            Application Submitted
          </h3>
          <p className="mt-2 font-['Inter'] text-sm leading-6 text-slate-700">
            {submittedMsg}
          </p>
          <button
            type="button"
            onClick={onClose}
            className="mt-5 rounded-xl bg-[#0b4f4a] px-6 py-2.5 font-['Poppins'] text-sm font-semibold text-white hover:bg-[#083a36]"
          >
            Done
          </button>
        </div>
      ) : (
        <div className={hasDescription ? "grid grid-cols-1 gap-6 md:grid-cols-[1fr_1.05fr] md:items-start" : ""}>
          {hasDescription && (
            <div className="rounded-2xl border border-slate-200/80 bg-[#f8fafc] p-4 md:max-h-[60vh] md:overflow-y-auto">
              <h3 className="mb-2.5 font-['Manrope'] text-sm font-bold uppercase tracking-wider text-[#0b4f4a]">
                Position Details
              </h3>
              <p className="whitespace-pre-line font-['Inter'] text-[13.5px] leading-relaxed text-slate-700">
                {job.description.trim()}
              </p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            label="Full Name"
            name="applicantName"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your full name"
            required
          />
          <Input
            label="Email Address"
            name="applicantEmail"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            required
          />
          <Input
            label="Phone Number"
            name="applicantPhone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 9876543210"
            required
          />

          <div>
            <label
              htmlFor="resume-upload"
              className="mb-2 block font-['Manrope'] text-[14px] font-bold text-[#111827]"
            >
              Resume / CV <span className="text-[#d01424]" aria-hidden="true">*</span>
            </label>
            <label
              htmlFor="resume-upload"
              className="flex cursor-pointer items-center gap-3 rounded-[12px] border border-dashed border-[#0b4f4a]/40 bg-[#f7f8fa] px-4 py-4 transition-colors hover:border-[#0b4f4a] hover:bg-[#f0f7f6]"
            >
              <FileUp size={20} className="shrink-0 text-[#0b4f4a]" aria-hidden="true" />
              <div className="min-w-0 flex-1">
                <p className="truncate font-['Inter'] text-sm font-medium text-black">
                  {resume ? resume.name : "Choose PDF, DOC, or DOCX (max 10 MB)"}
                </p>
                {resume && (
                  <p className="font-['Inter'] text-xs text-slate-500">
                    {(resume.size / (1024 * 1024)).toFixed(2)} MB
                  </p>
                )}
              </div>
              <input
                id="resume-upload"
                type="file"
                accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                onChange={(e) => {
                  setResume(e.target.files?.[0] || null);
                  setError("");
                }}
                className="sr-only"
              />
            </label>
          </div>

          {error && (
            <p
              role="alert"
              className="rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 font-['Inter'] text-[13px] text-[#d01424]"
            >
              {error}
            </p>
          )}

          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-slate-200 px-5 py-2.5 font-['Inter'] text-sm font-semibold text-slate-700 hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isLoading}
              className="inline-flex items-center gap-2 rounded-xl bg-[#0b4f4a] px-6 py-2.5 font-['Poppins'] text-sm font-semibold text-white transition-colors hover:bg-[#083a36] disabled:opacity-60"
            >
              {isLoading ? (
                <>
                  <Loader2 size={16} className="animate-spin" aria-hidden="true" />
                  Submitting...
                </>
              ) : (
                "Submit Application"
              )}
            </button>
          </div>
        </form>
        </div>
      )}
    </Modal>
  );
}
