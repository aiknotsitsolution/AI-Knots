import React, { useId } from "react";

export default function Input({
  label,
  id,
  name,
  type = "text",
  value,
  onChange,
  placeholder,
  required = false,
  error = "",
  className = "",
  inputClassName = "",
  ...rest
}) {
  const generatedId = useId();
  const fieldId = id || name || generatedId;

  return (
    <div className={className}>
      {label && (
        <label
          htmlFor={fieldId}
          className="mb-2 block font-['Manrope'] text-[14px] font-bold text-[#111827]"
        >
          {label}
          {required && <span className="ml-1 text-[#d01424]" aria-hidden="true">*</span>}
        </label>
      )}
      <input
        id={fieldId}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        aria-invalid={Boolean(error)}
        className={`w-full rounded-[12px] border bg-white px-4 py-3.5 font-['Inter'] text-[15px] text-black outline-none transition-colors placeholder:text-slate-400 focus:border-[#0b4f4a] focus:ring-2 focus:ring-[#0b4f4a]/20 ${
          error ? "border-[#d01424]" : "border-[#dbe2e5]"
        } ${inputClassName}`}
        {...rest}
      />
      {error && (
        <p role="alert" className="mt-1.5 font-['Inter'] text-[12px] text-[#d01424]">
          {error}
        </p>
      )}
    </div>
  );
}
