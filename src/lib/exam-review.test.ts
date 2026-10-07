import { describe, expect, it } from "vitest";
import { createExamReview, readExamReview } from "./exam-review";
import type { ExamQuestion } from "./level-exams";

const questions: ExamQuestion[] = [{ question: "Choose a greeting", options: ["Hello", "Goodbye"], correct: 0, section: "Vocabulary" }];
describe("saved exam review", () => {
  it("preserves exact questions and selected answer order", () => {
    expect(readExamReview(createExamReview(questions, [1]))).toEqual({ questions, answers: [1] });
  });
  it("does not reconstruct legacy answer-only results", () => {
    expect(readExamReview([0, 1, 2])).toBeNull();
  });
  it("rejects mismatched or invalid answer snapshots", () => {
    expect(readExamReview({ version: 1, questions, selections: [] })).toBeNull();
    expect(readExamReview({ version: 1, questions, selections: [20] })).toBeNull();
  });
});