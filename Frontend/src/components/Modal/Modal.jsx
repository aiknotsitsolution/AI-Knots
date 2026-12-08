import React, { useRef } from "react";
import { X } from "lucide-react";
import { useModalAccessibility } from "../../hooks";

export default function Modal({
  open,
  onClose,
  title,
  description,
  children,
  maxWidthClass = "max-w-lg",
  closeLabel = "Close dialog",
}) {
  const closeBtnRef = useRef(null);
  const dialogRef = useRef(null);
  useModalAccessibility({
    open,
    onClose,
    initialFocusRef: closeBtnRef,
    containerRef: dialogRef,
  });

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[1200] flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose?.();
      }}
    >
      <div
        ref={dialogRef}
        tabIndex={-1}
        className={`relative flex max-h-[88vh] w-full ${maxWidthClass} flex-col overflow-hidden rounded-[22px] border border-slate-200/80 bg-white shadow-2xl`}
      >
        <div className="flex items-start justify-between gap-4 border-b border-slate-100 px-6 py-4 md:px-7 md:py-5">
          <div className="min-w-0">
            {title && (
              <h2 className="font-['Manrope'] text-[20px] font-bold leading-snug text-black md:text-[22px]">
                {title}
              </h2>
            )}
            {description && (
              <p className="mt-1 font-['Inter'] text-[13px] font-medium text-slate-500 md:text-[14px]">
                {description}
              </p>
            )}
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label={closeLabel}
            className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full bg-slate-100 text-slate-600 transition-colors hover:bg-[#e2eee8] hover:text-[#0b4f4a]"
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto px-6 py-5 md:px-7 md:py-6">
          {children}
        </div>
      </div>
    </div>
  );
}
