import { describe, it, expect } from "vitest";
import { timeCost, billTotal, normalizePhone } from "./cowork";

describe("coworking billing", () => {
  it("charges exact minutes: 80 min at 10 EGP/h = 13.33", () => {
    expect(timeCost(80, 10)).toBe(13.33);
  });
  it("one full hour at 10 EGP/h = 10", () => {
    expect(timeCost(60, 10)).toBe(10);
  });
  it("bill = time + drinks (60 min + 2 x 15 tea = 40)", () => {
    expect(billTotal(60, 10, [{ unit_price: 15, quantity: 2 }])).toBe(40);
  });
  it("normalizes Arabic digits in phone numbers", () => {
    expect(normalizePhone("٠١٠ ١٢٣٤ ٥٦٧٨")).toBe("01012345678");
  });
});
