import { describe, expect, it } from "vitest";
import { getLevelAssessment, levelAssessments } from "./level-assessments";

const LEVELS = ["a1", "a2", "b1", "b2", "c1", "c2"];

describe("level assessments", () => {
  it("has exactly the six CEFR levels", () => {
    expect(Object.keys(levelAssessments).sort()).toEqual(LEVELS);
  });

  for (const levelId of LEVELS) {
    describe(levelId, () => {
      const test = getLevelAssessment(levelId);

      it("exists with matching levelId and a pass mark", () => {
        expect(test).toBeDefined();
        expect(test.levelId).toBe(levelId);
        expect(test.passMark).toBe(60);
      });

      it("has exactly 40 questions", () => {
        expect(test.questions).toHaveLength(40);
      });

      it("gives every question 4 unique options and a valid correct index", () => {
        for (const q of test.questions) {
          expect(q.question.trim().length, q.question).toBeGreaterThan(0);
          expect(q.options, q.question).toHaveLength(4);
          expect(new Set(q.options.map((o) => o.trim().toLowerCase())).size, q.question).toBe(4);
          expect(Number.isInteger(q.correct), q.question).toBe(true);
          expect(q.correct, q.question).toBeGreaterThanOrEqual(0);
          expect(q.correct, q.question).toBeLessThan(q.options.length);
        }
      });

      it("does not repeat a question text", () => {
        const texts = test.questions.map((q) => q.question.trim().toLowerCase());
        const dupes = texts.filter((t, i) => texts.indexOf(t) !== i);
        expect(dupes).toEqual([]);
      });

      it("spreads correct answers so no position holds more than 35%", () => {
        const counts = [0, 0, 0, 0];
        for (const q of test.questions) counts[q.correct] += 1;
        for (const count of counts) {
          expect(count / test.questions.length).toBeLessThanOrEqual(0.35);
        }
      });
    });
  }
});
