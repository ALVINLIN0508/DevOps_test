import { describe, it, expect } from "vitest";
import { groupBy } from "../src/AT00CK37-3004/src/collections/groupCollectionUtils.js";

describe("groupBy", () => {
  it("groups multiple bookings with the same service", () => {
    const bookings = [
      { id: 1, service: "sauna" },
      { id: 2, service: "sauna" },
      { id: 3, service: "laundry" }
    ];

    expect(groupBy(bookings, "service")).toEqual({
      sauna: [
        { id: 1, service: "sauna" },
        { id: 2, service: "sauna" }
      ],
      laundry: [
        { id: 3, service: "laundry" }
      ]
    });
  });

  it("returns an empty object for an empty array", () => {
    expect(groupBy([], "service")).toEqual({});
  });
});
