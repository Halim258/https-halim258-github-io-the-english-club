/**
 * Pure helpers behind the home-page study reminder shown to students.
 *
 * The reminder answers three things: have you studied today, how long have you
 * studied overall, and what are you working toward. Keeping the message
 * selection here makes it testable without rendering the panel.
 */

export const DEFAULT_GOAL_MINUTES = 30;
export const GOAL_OPTIONS = [15, 30, 45, 60] as const;

/** Stored goal wins; anything missing or impossible falls back to the default. */
export function goalMinutes(stored: number | null | undefined): number {
  if (typeof stored !== "number" || !Number.isFinite(stored) || stored <= 0 || stored > 600) {
    return DEFAULT_GOAL_MINUTES;
  }
  return Math.round(stored);
}

export function minutesOf(seconds: number): number {
  return Math.max(0, Math.round((seconds || 0) / 60));
}

/** 0–100 share of today's goal already studied. */
export function goalProgress(todaySeconds: number, goal: number): number {
  if (goal <= 0) return 0;
  return Math.min(100, Math.round((minutesOf(todaySeconds) / goal) * 100));
}

export type ReminderState = {
  tone: "idle" | "progress" | "done";
  title: string;
  note: string;
};

/**
 * Pick the headline shown to the student. Arabic is offered alongside English
 * in the panel, so the copy stays short and plain.
 */
export function reminderMessage(opts: {
  todaySeconds: number;
  goal: number;
  streak: number;
  daysStudied: number;
}): ReminderState {
  const studied = minutesOf(opts.todaySeconds);
  const goal = goalMinutes(opts.goal);

  if (studied >= goal) {
    return {
      tone: "done",
      title: "Today's goal is done",
      note: `${studied} min studied — one more step toward your dream.`,
    };
  }

  if (studied > 0) {
    return {
      tone: "progress",
      title: `Keep going — ${goal - studied} min left today`,
      note: `You have already studied ${studied} min. Finish the goal, then stop happy.`,
    };
  }

  if (opts.streak > 0) {
    return {
      tone: "idle",
      title: `Your ${opts.streak}-day streak is waiting`,
      note: `${goal} min today keeps the streak alive.`,
    };
  }

  if (opts.daysStudied > 0) {
    return {
      tone: "idle",
      title: "Time to study",
      note: `You have studied on ${opts.daysStudied} days so far. Today can be the next one.`,
    };
  }

  return {
    tone: "idle",
    title: "Start your first lesson today",
    note: `${goal} min is enough to begin. Your dream starts with one lesson.`,
  };
}
