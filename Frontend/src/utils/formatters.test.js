import { describe, expect, it } from "vitest";
import { formatCount, formatDate } from "./formatters";

describe("formatDate", () => {
  it("formats valid dates", () => {
    expect(formatDate("2026-01-15T12:00:00")).toBe("Jan 15, 2026");
  });

  it("returns an empty string for empty input", () => {
    expect(formatDate("")).toBe("");
    expect(formatDate(null)).toBe("");
  });

  it("returns the original value when it cannot be parsed", () => {
    expect(formatDate("not-a-date")).toBe("not-a-date");
  });
});

describe("formatCount", () => {
  it("adds thousands separators", () => {
    expect(formatCount(1234)).toBe("1,234");
  });

  it("clamps invalid or negative values to zero", () => {
    expect(formatCount(-5)).toBe("0");
    expect(formatCount("abc")).toBe("0");
  });
});
