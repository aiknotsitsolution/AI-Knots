import React, { useState } from "react";
import { X } from "lucide-react";

export default function LikeDialog({ open, onClose, onConfirm }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");

  if (!open) return null;

  const handleSubmit = (event) => {
    event.preventDefault();
    const details = {
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
    };

    if (!details.name || !details.email || !details.phone) {
      setError("Please enter your name, email, and phone number.");
      return;
    }

    onConfirm(details);
    setName("");
    setEmail("");
    setPhone("");
    setError("");
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-4"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="like-dialog-title"
        className="relative max-h-[calc(100vh-2rem)] w-full max-w-[480px] overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl sm:p-7"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close like form"
          className="absolute right-3 top-3 rounded-full p-1 text-slate-500 transition-colors hover:bg-slate-100 hover:text-black"
        >
          <X size={20} />
        </button>
        <h2
          id="like-dialog-title"
          className="mb-1 text-center font-['Manrope'] text-lg font-bold text-black"
        >
          Like this article
        </h2>
        <p className="mb-4 text-center font-['Inter'] text-sm text-black">
          Share your details to record your like.
        </p>
        <form onSubmit={handleSubmit} className="space-y-2.5">
          <label className="sr-only" htmlFor="like-name">
            Your full name
          </label>
          <input
            id="like-name"
            type="text"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Enter your full name"
            autoComplete="name"
            required
            className="h-[52px] w-full rounded-lg border border-slate-300 px-3 font-['Inter'] text-sm text-slate-700 placeholder:text-slate-400 focus:border-[#0b4f4a] focus:outline-none focus:ring-2 focus:ring-[#0b4f4a]/20"
          />
          <label className="sr-only" htmlFor="like-email">
            Your email address
          </label>
          <input
            id="like-email"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="Enter your email address"
            autoComplete="email"
            required
            className="h-[52px] w-full rounded-lg border border-slate-300 px-3 font-['Inter'] text-sm text-slate-700 placeholder:text-slate-400 focus:border-[#0b4f4a] focus:outline-none focus:ring-2 focus:ring-[#0b4f4a]/20"
          />
          <label className="sr-only" htmlFor="like-phone">
            Your phone number
          </label>
          <input
            id="like-phone"
            type="tel"
            value={phone}
            onChange={(event) => setPhone(event.target.value)}
            placeholder="Enter your phone number"
            autoComplete="tel"
            required
            className="h-[52px] w-full rounded-lg border border-slate-300 px-3 font-['Inter'] text-sm text-slate-700 placeholder:text-slate-400 focus:border-[#0b4f4a] focus:outline-none focus:ring-2 focus:ring-[#0b4f4a]/20"
          />
          {error && (
            <p className="font-['Inter'] text-xs text-red-600" role="alert">
              {error}
            </p>
          )}
          <button
            type="submit"
            className="w-full rounded-xl bg-[#0b4f4a] py-4 font-['Inter'] text-sm font-semibold text-white transition-colors hover:bg-[#083c38]"
          >
            Like Article
          </button>
        </form>
      </div>
    </div>
  );
}
