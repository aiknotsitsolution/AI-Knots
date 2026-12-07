import React, { useId } from "react";

export default function Select({
  label,
  id,
  name,
  value,
  onChange,
  options = [],
  placeholder = "Select an option",
  required = false,
  error = "",
  className = "",
  selectClassName = "",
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
      <select
        id={fieldId}
        name={name}
        value={value}
        onChange={onChange}
        required={required}
        aria-invalid={Boolean(error)}
        className={`w-full rounded-[12px] border bg-white px-4 py-3.5 font-['Inter'] text-[15px] text-black outline-none transition-colors focus:border-[#0b4f4a] focus:ring-2 focus:ring-[#0b4f4a]/20 ${
          error ? "border-[#d01424]" : "border-[#dbe2e5]"
        } ${selectClassName}`}
        {...rest}
      >
        <option value="" disabled>
          {placeholder}
        </option>
        {options.map((opt) => {
          const optValue = typeof opt === "string" ? opt : opt.value;
          const optLabel = typeof opt === "string" ? opt : opt.label;
          return (
            <option key={optValue} value={optValue}>
              {optLabel}
            </option>
          );
        })}
      </select>
      {error && (
        <p role="alert" className="mt-1.5 font-['Inter'] text-[12px] text-[#d01424]">
          {error}
        </p>
      )}
    </div>
  );
}
