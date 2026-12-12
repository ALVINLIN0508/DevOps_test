import { describe, it, expect } from "vitest";
import { isEmail } from "../src/AT00CK37-3004/src/validation/emailValidationUtils.js";
import { isInteger, inRange } from "../src/AT00CK37-3004/src/validation/numberValidationUtils.js";

describe("isEmail", () => {
  it("accepts a valid email address", () => {
    expect(isEmail("guest@example.com")).toBe(true);
  });

  it("rejects an address without @", () => {
    expect(isEmail("guest.example.com")).toBe(false);
  });

  it("rejects an empty string", () => {
    expect(isEmail("")).toBe(false);
  });
});

describe("isInteger", () => {
  it("accepts an integer", () => {
    expect(isInteger(4)).toBe(true);
  });

  it("rejects a decimal number", () => {
    expect(isInteger(4.5)).toBe(false);
  });

  it("rejects a numeric string", () => {
    expect(isInteger("4")).toBe(false);
  });

  it("rejects NaN", () => {
    expect(isInteger(NaN)).toBe(false);
  });
});

describe("inRange", () => {
  it("accepts a value inside the range", () => {
    expect(inRange(5, 1, 10)).toBe(true);
  });

  it("accepts the minimum boundary", () => {
    expect(inRange(1, 1, 10)).toBe(true);
  });

  it("accepts the maximum boundary", () => {
    expect(inRange(10, 1, 10)).toBe(true);
  });

  it("rejects a value below the range", () => {
    expect(inRange(0, 1, 10)).toBe(false);
  });

  it("rejects a value above the range", () => {
    expect(inRange(11, 1, 10)).toBe(false);
  });
});
