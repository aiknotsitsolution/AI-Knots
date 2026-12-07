import { describe, expect, it } from "vitest";
import {
  getSafeExternalUrl,
  sanitizeHtml,
  stripHtml,
  truncateText,
} from "./helpers";

describe("sanitizeHtml", () => {
  it("removes scripts and event handlers", () => {
    const result = sanitizeHtml(
      '<p onclick="alert(1)">Hello</p><script>alert(1)</script>'
    );
    expect(result).not.toContain("<script");
    expect(result).not.toContain("onclick");
    expect(result).toContain("Hello");
  });

  it("forces noopener noreferrer on new-tab links", () => {
    const result = sanitizeHtml(
      '<a href="https://example.com" target="_blank">Example</a>'
    );
    expect(result).toContain('rel="noopener noreferrer"');
  });

  it("keeps existing rel values when adding safe ones", () => {
    const result = sanitizeHtml(
      '<a href="https://example.com" target="_blank" rel="nofollow">Example</a>'
    );
    expect(result).toContain("nofollow");
    expect(result).toContain("noopener");
    expect(result).toContain("noreferrer");
  });

  it("returns an empty string for non-string input", () => {
    expect(sanitizeHtml(null)).toBe("");
    expect(sanitizeHtml(42)).toBe("");
  });
});

describe("getSafeExternalUrl", () => {
  it("accepts http and https URLs", () => {
    expect(getSafeExternalUrl("https://example.com/a")).toBe(
      "https://example.com/a"
    );
    expect(getSafeExternalUrl("http://example.com")).toBe("http://example.com/");
  });

  it("rejects javascript and relative URLs", () => {
    expect(getSafeExternalUrl("javascript:alert(1)")).toBe("");
    expect(getSafeExternalUrl("/blog")).toBe("");
    expect(getSafeExternalUrl(null)).toBe("");
  });
});

describe("stripHtml / truncateText", () => {
  it("strips tags and decodes basic entities", () => {
    expect(stripHtml("<p>Hello &amp; welcome</p>")).toBe("Hello & welcome");
  });

  it("truncates with an ellipsis", () => {
    expect(truncateText("abcdefghij", 5)).toBe("abcde...");
    expect(truncateText("abc", 5)).toBe("abc");
  });
});
