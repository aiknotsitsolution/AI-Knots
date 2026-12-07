import { describe, expect, it } from "vitest";
import {
  isValidEmail,
  isValidPhone,
  validateContactForm,
  validateJobApplication,
} from "./validators";

const contact = {
  fullName: "Aarav Sharma",
  email: "aarav@company.com",
  phone: "+91 9876543210",
  profession: "Founder / CEO",
  query: "We need a custom ERP platform.",
};

const application = {
  name: "Aarav Sharma",
  email: "aarav@company.com",
  phone: "+91 9876543210",
  resume: { name: "resume.pdf", type: "application/pdf", size: 1024 },
};

describe("isValidEmail", () => {
  it("accepts normal addresses", () => {
    expect(isValidEmail("aarav@company.com")).toBe(true);
  });

  it("rejects malformed addresses", () => {
    expect(isValidEmail("aarav@company")).toBe(false);
    expect(isValidEmail("not-an-email")).toBe(false);
    expect(isValidEmail(null)).toBe(false);
  });
});

describe("isValidPhone", () => {
  it("accepts formatted phone numbers", () => {
    expect(isValidPhone("+91 9876543210")).toBe(true);
    expect(isValidPhone("(0755) 123-4567")).toBe(true);
  });

  it("rejects too-short input", () => {
    expect(isValidPhone("123")).toBe(false);
  });
});

describe("validateContactForm", () => {
  it("returns no error for a complete form", () => {
    expect(validateContactForm(contact)).toBe("");
  });

  it("requires each field", () => {
    expect(validateContactForm({ ...contact, fullName: "" })).toMatch(/full name/i);
    expect(validateContactForm({ ...contact, email: "bad" })).toMatch(/email/i);
    expect(validateContactForm({ ...contact, phone: "1" })).toMatch(/phone/i);
    expect(validateContactForm({ ...contact, profession: "" })).toMatch(/profession/i);
    expect(validateContactForm({ ...contact, query: "hi" })).toMatch(/message/i);
  });
});

describe("validateJobApplication", () => {
  it("accepts a valid PDF", () => {
    expect(validateJobApplication(application)).toBe("");
  });

  it("accepts a PDF when the browser reports no MIME type", () => {
    expect(
      validateJobApplication({
        ...application,
        resume: { ...application.resume, type: "" },
      })
    ).toBe("");
  });

  it("rejects a mismatched MIME type even when the extension looks valid", () => {
    expect(
      validateJobApplication({
        ...application,
        resume: { ...application.resume, type: "application/x-msdownload" },
      })
    ).toMatch(/PDF, DOC, or DOCX/);
  });

  it("rejects an invalid extension even when the MIME type is allowed", () => {
    expect(
      validateJobApplication({
        ...application,
        resume: { ...application.resume, name: "resume.exe" },
      })
    ).toMatch(/PDF, DOC, or DOCX/);
  });

  it("rejects files over 10 MB", () => {
    expect(
      validateJobApplication({
        ...application,
        resume: { ...application.resume, size: 11 * 1024 * 1024 },
      })
    ).toMatch(/10 MB/);
  });
});
