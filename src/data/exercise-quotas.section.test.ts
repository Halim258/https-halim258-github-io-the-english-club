import { describe, it, expect } from "vitest";
import { lessons } from "./lessons";
import { buildDialogueQuiz, buildSpeakingQuiz } from "./exercise-quotas";

const lesson = lessons["a1-19"];

describe("section practice builders", () => {
  it("dialogue quiz has 5 questions with the answer among the options", () => {
    const qs = buildDialogueQuiz(lesson);
    expect(qs).toHaveLength(5);
    qs.forEach((q) => { expect(q.options.length).toBeGreaterThanOrEqual(2); expect(q.options[q.correct]).toBeTruthy(); expect(new Set(q.options).size).toBe(q.options.length); });
  });
  it("speaking quiz has 5 questions whose correct option is a real lesson sentence", () => {
    const qs = buildSpeakingQuiz(lesson);
    const examples = new Set(lesson.vocabulary.map((v) => v.example));
    expect(qs).toHaveLength(5);
    qs.forEach((q) => expect(examples.has(q.options[q.correct])).toBe(true));
  });
});
