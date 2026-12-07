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
        className={`relative max-h-[90vh] w-full ${maxWidthClass} overflow-y-auto rounded-[20px] bg-white p-6 shadow-2xl md:p-8`}
      >
        <div className="mb-5 flex items-start justify-between gap-4">
          <div>
            {title && (
              <h2 className="font-['Manrope'] text-[22px] font-bold leading-snug text-black">
                {title}
              </h2>
            )}
            {description && (
              <p className="mt-1 font-['Inter'] text-[14px] text-slate-600">
                {description}
              </p>
            )}
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label={closeLabel}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-700 transition-colors hover:bg-slate-200 hover:text-black"
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}
