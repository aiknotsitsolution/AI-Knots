const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^[+\d\s()-]{7,20}$/;

export function isValidEmail(email) {
  return typeof email === "string" && EMAIL_REGEX.test(email.trim());
}

export function isValidPhone(phone) {
  return typeof phone === "string" && PHONE_REGEX.test(phone.trim());
}

export function validateContactForm(data) {
  if (!data.fullName?.trim()) return "Please enter your full name.";
  if (!isValidEmail(data.email)) return "Please enter a valid email address.";
  if (!isValidPhone(data.phone)) return "Please enter a valid phone number.";
  if (!data.profession?.trim()) return "Please select your profession.";
  if (!data.query?.trim() || data.query.trim().length < 5) {
    return "Please enter a short message (at least 5 characters).";
  }
  return "";
}

export function validateJobApplication({ name, email, phone, resume }) {
  if (!name?.trim()) return "Please enter your full name.";
  if (!isValidEmail(email)) return "Please enter a valid email address.";
  if (!isValidPhone(phone)) return "Please enter a valid phone number.";
  if (!resume) return "Please attach your resume (PDF, DOC, or DOCX).";

  const allowedTypes = [
    "application/pdf",
    "application/msword",
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  ];
  const extOk = /\.(pdf|doc|docx)$/i.test(resume.name || "");
  if (!extOk || (resume.type && !allowedTypes.includes(resume.type))) {
    return "Resume must be a PDF, DOC, or DOCX file.";
  }
  if (resume.size > 10 * 1024 * 1024) {
    return "Resume file size must be 10 MB or smaller.";
  }
  return "";
}
