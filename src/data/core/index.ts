import type { LessonData } from "../lessons";

/**
 * Hand-written core English course (A1–C2, lessons 1–20 per level).
 * Each part file exports one Record<string, LessonData> with ten lessons.
 * The ids (a1-1 … c2-20) stay the same as before, so student progress,
 * song rewards and links keep working.
 */
const parts = import.meta.glob<Record<string, Record<string, LessonData>>>("./*-part*.ts", { eager: true });

export const coreLessons: Record<string, LessonData> = Object.assign(
  {},
  ...Object.values(parts).flatMap((mod) => Object.values(mod)),
);
