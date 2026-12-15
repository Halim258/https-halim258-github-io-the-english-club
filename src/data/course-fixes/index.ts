import type { LessonData } from "../lessons";

/**
 * Hand-written replacements for course lessons that were generated from a template
 * (placeholder meanings such as "Related to …", no Arabic, one-line grammar).
 * Each *.fix.ts file exports one Record<string, LessonData>. Ids stay the same,
 * so student progress keeps working.
 */
const parts = import.meta.glob<Record<string, Record<string, LessonData>>>("./*.fix.ts", { eager: true });

export const courseFixLessons: Record<string, LessonData> = Object.assign(
  {},
  ...Object.values(parts).flatMap((mod) => Object.values(mod)),
);
