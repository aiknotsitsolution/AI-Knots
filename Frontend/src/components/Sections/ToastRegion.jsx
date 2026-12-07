import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { AlertCircle, CheckCircle2, Info, X } from "lucide-react";
import { clearToast } from "../../store/slices/uiSlice";
import { selectToast } from "../../store/selectors";

export default function ToastRegion() {
  const dispatch = useDispatch();
  const toast = useSelector(selectToast);

  useEffect(() => {
    if (!toast) return undefined;
    const timer = window.setTimeout(() => dispatch(clearToast()), 4500);
    return () => window.clearTimeout(timer);
  }, [toast, dispatch]);

  if (!toast) return null;

  const isError = toast.type === "error";
  const isSuccess = toast.type === "success";
  const Icon = isError ? AlertCircle : isSuccess ? CheckCircle2 : Info;

  return (
    <div
      className="fixed bottom-6 left-1/2 z-[1300] w-[min(92vw,420px)] -translate-x-1/2"
      role="status"
      aria-live="polite"
    >
      <div
        className={`flex items-center justify-between gap-3 rounded-2xl border px-4 py-3.5 shadow-xl ${
          isError
            ? "border-red-200 bg-red-50 text-red-900"
            : isSuccess
            ? "border-emerald-200 bg-emerald-50 text-emerald-950"
            : "border-teal-200 bg-white text-slate-900"
        }`}
      >
        <div className="flex items-center gap-2.5 font-['Inter'] text-[13px] font-medium">
          <Icon size={18} className="shrink-0" aria-hidden="true" />
          <span>{toast.message}</span>
        </div>
        <button
          type="button"
          onClick={() => dispatch(clearToast())}
          aria-label="Dismiss notification"
          className="rounded-full p-1 text-slate-500 hover:bg-black/5 hover:text-black"
        >
          <X size={16} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
