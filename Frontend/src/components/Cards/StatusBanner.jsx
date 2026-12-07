import React from "react";
import { AlertCircle, RefreshCw } from "lucide-react";

export default function StatusBanner({
  variant = "error", // "error" | "empty" | "info"
  title,
  message,
  onRetry,
  action,
  className = "",
}) {
  const styles =
    variant === "error"
      ? "border-red-200 bg-red-50 text-red-900"
      : variant === "info"
      ? "border-teal-200 bg-[#f0f7f6] text-[#0b4f4a]"
      : "border-slate-200 bg-[#f7f8fa] text-slate-800";

  return (
    <div
      role={variant === "error" ? "alert" : "status"}
      className={`flex flex-col items-center justify-center rounded-[18px] border px-6 py-12 text-center ${styles} ${className}`}
    >
      <AlertCircle size={32} className="mb-3 opacity-80" aria-hidden="true" />
      {title && (
        <h3 className="font-['Manrope'] text-[20px] font-bold">{title}</h3>
      )}
      {message && (
        <p className="mt-2 max-w-xl font-['Inter'] text-[14px] leading-6 opacity-85">
          {message}
        </p>
      )}
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#0b4f4a] px-5 py-2.5 font-['Poppins'] text-sm font-semibold text-white transition-colors hover:bg-[#083a36]"
        >
          <RefreshCw size={15} aria-hidden="true" />
          Try Again
        </button>
      )}
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}
