import { describe, it, expect } from "vitest";
import { sum } from "../src/AT00CK37-3004/src/math/statisticsUtils.js";
import { roundTo } from "../src/AT00CK37-3004/src/math/roundingUtils.js";

describe("sum", () => {
  it("calculates the sum of positive numbers", () => {
    expect(sum([10, 20, 5])).toBe(35);
  });

  it("calculates the sum of positive and negative numbers", () => {
    expect(sum([0, -2, 7])).toBe(5);
  });

  it("returns the value of a single-element array", () => {
    expect(sum([8])).toBe(8);
  });
});

describe("roundTo", () => {
  it("rounds to two decimal places", () => {
    expect(roundTo(3.14159, 2)).toBe(3.14);
  });

  it("rounds a number upward when appropriate", () => {
    expect(roundTo(12.346, 2)).toBe(12.35);
  });

  it("rounds to a whole number", () => {
    expect(roundTo(8.6, 0)).toBe(9);
  });
});
