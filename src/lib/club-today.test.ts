import { describe, it, expect } from "vitest";
import { groupDayIndexes, classesOn, nextClassDay, unpaidForMonth } from "./club-today";

const groups = [
  { id: "g1", legacy_id: 1, name: "Nevada", days: "Sun, Thu", start_time: "19:00", end_time: "20:00" },
  { id: "g2", legacy_id: 2, name: "Texas", days: "Sat, Tue", start_time: "18:00", end_time: "19:30" },
  { id: "g3", legacy_id: 3, name: "Newyork", days: "Sun, Thu", start_time: "20:00", end_time: "21:30" },
  { id: "g4", legacy_id: 4, name: "Private", days: null },
];
const students = [
  { id: "s1", name: "Ali", school_group_id: "g1", status: "active" },
  { id: "s2", name: "Mona", school_group_id: "g1", status: "active" },
  { id: "s3", name: "Omar", school_group_id: "g2", status: "active" },
  { id: "s4", name: "Nour", school_group_id: null, status: "active" },
];

describe("club-today", () => {
  it("reads day names", () => {
    expect(groupDayIndexes("Sun, Thu")).toEqual([0, 4]);
    expect(groupDayIndexes("Saturday")).toEqual([6]);
    expect(groupDayIndexes(null)).toEqual([]);
  });
  it("lists the groups meeting on a day, earliest first, with logged sessions", () => {
    const sunday = new Date(2026, 11, 13); // Sun 13 Dec 2026
    const list = classesOn(sunday, groups, students, [{ group_id: 1, session_date: "2026-12-13" }]);
    expect(list.map((c) => c.name)).toEqual(["Nevada", "Newyork"]);
    expect(list[0]).toMatchObject({ students: 2, logged: true });
    expect(list[1].logged).toBe(false);
  });
  it("finds the next class day", () => {
    const monday = new Date(2026, 11, 14);
    expect(nextClassDay(monday, groups)?.getDay()).toBe(2);
  });
  it("finds students in a group without a receipt for the month", () => {
    const receipts = [
      { student_record_id: "s1", period_month: "2026-12-01", months_covered: 1, item_key: "course" },
      { student_record_id: "s3", period_month: "2026-10-01", months_covered: 3, item_key: "course" },
    ];
    expect(unpaidForMonth("2026-12-01", students, receipts, groups).map((s) => s.name)).toEqual(["Mona"]);
  });
});
