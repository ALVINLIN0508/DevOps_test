import { describe, it, expect } from "vitest";
import { contains } from "../src/AT00CK37-3004/src/arrays/searchArrayUtils.js";

describe("contains", () => {
  const services = ["sauna", "laundry", "cleaning"];

  it("finds the first element", () => {
    expect(contains(services, "sauna")).toBe(true);
  });

  it("finds an element later in the array", () => {
    expect(contains(services, "laundry")).toBe(true);
  });

  it("returns false for a missing element", () => {
    expect(contains(services, "breakfast")).toBe(false);
  });

  it("returns false for an empty array", () => {
    expect(contains([], "sauna")).toBe(false);
  });
});
