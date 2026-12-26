import { describe, expect, it } from "vitest";
import { formatDate, formatPeriod } from "@/lib/project-format";

describe("formatPeriod", () => {
  it("shows an ongoing project", () => {
    expect(formatPeriod({ start: "2024-03" })).toBe("Mar 2024 to present");
  });
  it("shows a finished project", () => {
    expect(formatPeriod({ start: "2024-10", end: "2025-07" })).toBe("Oct 2024 to Jul 2025");
  });
  it("shows a single month once", () => {
    expect(formatPeriod({ start: "2026-11", end: "2026-11" })).toBe("Nov 2026");
  });
});

describe("formatDate", () => {
  it("shows a full date without shifting the day", () => {
    expect(formatDate("2026-12-26")).toBe("26 Dec 2026");
  });
});
