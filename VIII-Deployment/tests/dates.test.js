import { describe, it, expect } from "vitest";
import { isBefore, isSameDay } from "../src/AT00CK37-3004/src/dates/compareDateUtils.js";
import { formatDate } from "../src/AT00CK37-3004/src/dates/formatDateUtils.js";

describe("isBefore", () => {
  const earlier = new Date(2026, 11, 7, 9);
  const later = new Date(2026, 11, 8, 9);

  it("returns true when the first date is earlier", () => {
    expect(isBefore(earlier, later)).toBe(true);
  });

  it("returns false when the first date is later", () => {
    expect(isBefore(later, earlier)).toBe(false);
  });

  it("returns false for equal dates", () => {
    expect(isBefore(earlier, new Date(2026, 11, 7, 9))).toBe(false);
  });
});

describe("isSameDay", () => {
  it("returns true for the same date at different times", () => {
    expect(
      isSameDay(
        new Date(2026, 11, 7, 9),
        new Date(2026, 11, 7, 18)
      )
    ).toBe(true);
  });

  it("returns false for different dates", () => {
    expect(
      isSameDay(
        new Date(2026, 11, 7),
        new Date(2026, 11, 8)
      )
    ).toBe(false);
  });

  it("returns false for the same weekday in different weeks", () => {
    expect(
      isSameDay(
        new Date(2026, 11, 7),
        new Date(2026, 11, 14)
      )
    ).toBe(false);
  });
});

describe("formatDate", () => {
  it("formats a date as YYYY-MM-DD", () => {
    expect(formatDate(new Date(2026, 11, 5))).toBe("2026-12-05");
  });

  it("adds leading zeros to month and day", () => {
    expect(formatDate(new Date(2026, 0, 3))).toBe("2026-01-03");
  });
});
