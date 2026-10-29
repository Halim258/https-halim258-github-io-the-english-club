import { describe, expect, it } from "vitest";
import {
  DEFAULT_GOAL_MINUTES,
  goalMinutes,
  goalProgress,
  minutesOf,
  reminderMessage,
} from "./study-reminder";

describe("study reminder rules", () => {
  it("falls back to the 30-minute default when no goal is stored", () => {
    expect(goalMinutes(null)).toBe(DEFAULT_GOAL_MINUTES);
    expect(goalMinutes(undefined)).toBe(DEFAULT_GOAL_MINUTES);
    expect(goalMinutes(0)).toBe(DEFAULT_GOAL_MINUTES);
    expect(goalMinutes(-5)).toBe(DEFAULT_GOAL_MINUTES);
    expect(goalMinutes(45)).toBe(45);
  });

  it("rounds seconds to whole minutes and caps progress at 100%", () => {
    expect(minutesOf(1500)).toBe(25);
    expect(minutesOf(0)).toBe(0);
    expect(goalProgress(1500, 30)).toBe(83);
    expect(goalProgress(60 * 60 * 4, 30)).toBe(100);
  });

  it("asks a student who has not studied to protect their streak", () => {
    const state = reminderMessage({ todaySeconds: 0, goal: 30, streak: 6, daysStudied: 12 });
    expect(state.tone).toBe("idle");
    expect(state.title).toBe("Your 6-day streak is waiting");
    expect(state.note).toBe("30 min today keeps the streak alive.");
  });

  it("tells a student mid-session how many minutes are left", () => {
    const state = reminderMessage({ todaySeconds: 20 * 60, goal: 30, streak: 3, daysStudied: 9 });
    expect(state.tone).toBe("progress");
    expect(state.title).toBe("Keep going — 10 min left today");
  });

  it("congratulates a student who reached the goal", () => {
    const state = reminderMessage({ todaySeconds: 35 * 60, goal: 30, streak: 3, daysStudied: 9 });
    expect(state.tone).toBe("done");
    expect(state.title).toBe("Today's goal is done");
    expect(state.note).toContain("35 min studied");
  });

  it("invites a brand-new student to start", () => {
    const state = reminderMessage({ todaySeconds: 0, goal: 30, streak: 0, daysStudied: 0 });
    expect(state.title).toBe("Start your first lesson today");
  });
});
