import { describe, it, expect } from "vitest";
import { fetchAllRows } from "./fetch-all";

const fakeTable = (n: number) => () => ({
  range: async (from: number, to: number) => ({
    data: Array.from({ length: Math.max(0, Math.min(to, n - 1) - from + 1) }, (_, i) => from + i),
    error: null,
  }),
});

describe("fetchAllRows", () => {
  it("loads every row past the 1,000-row cap", async () => {
    const { data } = await fetchAllRows<number>(fakeTable(2246));
    expect(data.length).toBe(2246);
    expect(data[2245]).toBe(2245);
  });
  it("handles exactly one full page", async () => {
    expect((await fetchAllRows(fakeTable(1000))).data.length).toBe(1000);
  });
});
