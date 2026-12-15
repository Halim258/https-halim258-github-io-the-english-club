import { describe, expect, it } from "vitest";
import type { LessonData, MCQItem } from "../lessons";

const modules = import.meta.glob<Record<string, Record<string, LessonData>>>("./*.fix.ts", { eager: true });
const words = (s: string) => s.trim().split(/\s+/).filter(Boolean).length;
const PLACEHOLDER = /^Related to |A key school-English term|^We use '|correctly in your school task|Begriff_|término_/;

function checkMcq(key: string, label: string, items: MCQItem[] | undefined, min: number, max = min) {
  expect(items, `${key} ${label}`).toBeDefined();
  expect(items!.length, `${key} ${label} count`).toBeGreaterThanOrEqual(min);
  expect(items!.length, `${key} ${label} count`).toBeLessThanOrEqual(max);
  for (const q of items!) {
    expect(q.options.length, `${key} ${label}: ${q.question}`).toBeGreaterThanOrEqual(3);
    expect(q.options.length, `${key} ${label}: ${q.question}`).toBeLessThanOrEqual(4);
    expect(new Set(q.options.map((o) => o.trim().toLowerCase())).size, `${key} ${label} duplicate options: ${q.question}`).toBe(q.options.length);
    expect(Number.isInteger(q.correct) && q.correct >= 0 && q.correct < q.options.length, `${key} ${label} correct: ${q.question}`).toBe(true);
  }
}

const entries = Object.entries(modules).flatMap(([file, mod]) =>
  Object.values(mod).flatMap((map) => Object.entries(map).map(([key, lesson]) => ({ file, key, lesson }))),
);

describe("hand-written course fixes", () => {
  it("keys are unique and match the lesson", () => {
    const seen = new Set<string>();
    for (const { file, key, lesson } of entries) {
      expect(seen.has(key), `${key} twice (${file})`).toBe(false);
      seen.add(key);
      expect(key, file).toBe(`${lesson.levelId}-${lesson.lessonNumber}`);
    }
  });

  for (const { key, lesson } of entries) {
    describe(key, () => {
      it("has full hand-written content", () => {
        expect(lesson.title.trim().length).toBeGreaterThan(3);
        expect(lesson.description.trim().length).toBeGreaterThan(20);
        expect(lesson.vocabulary.length).toBeGreaterThanOrEqual(10);
        expect(lesson.vocabulary.length).toBeLessThanOrEqual(12);
        for (const v of lesson.vocabulary) {
          expect(PLACEHOLDER.test(v.meaning) || PLACEHOLDER.test(v.example), `${key} placeholder: ${v.word}`).toBe(false);
          expect(words(v.example), `${key} example for ${v.word}`).toBeGreaterThanOrEqual(4);
          expect(v.arabic, `${key} arabic for ${v.word}`).toMatch(/[؀-ۿ]/);
        }
        expect(new Set(lesson.vocabulary.map((v) => v.word.toLowerCase())).size, `${key} duplicate words`).toBe(lesson.vocabulary.length);
        expect(lesson.dialogue.length).toBeGreaterThanOrEqual(8);
        expect(lesson.dialogue.length).toBeLessThanOrEqual(16);
        expect(words(lesson.grammar.explanation)).toBeGreaterThanOrEqual(40);
        expect(lesson.grammar.examples.length).toBeGreaterThanOrEqual(4);
        expect(lesson.vocabExercises).toEqual([]);
        expect(lesson.discussionQuestions).toHaveLength(3);
        expect(words(lesson.writingPrompt ?? "")).toBeGreaterThanOrEqual(12);
        expect(words(lesson.speakingPrompt ?? "")).toBeGreaterThanOrEqual(12);
      });

      it("has valid questions with answers spread out", () => {
        checkMcq(key, "conversationExercises", lesson.conversationExercises, 4);
        checkMcq(key, "grammarExercises", lesson.grammarExercises, 5, 6);
        checkMcq(key, "examQuestions", lesson.examQuestions, 8);
        checkMcq(key, "homeworkQuestions", lesson.homeworkQuestions, 4);
        checkMcq(key, "reading", lesson.reading?.questions, 8, 10);
        checkMcq(key, "listening", lesson.listening?.questions, 5);
        const all = [...lesson.conversationExercises, ...lesson.grammarExercises, ...lesson.examQuestions, ...lesson.homeworkQuestions, ...lesson.reading!.questions, ...lesson.listening!.questions];
        const counts = [0, 0, 0, 0];
        for (const q of all) counts[q.correct]++;
        for (const c of counts) expect(c / all.length, `${key} answer spread ${counts.join("/")}`).toBeLessThanOrEqual(0.45);
        expect(counts.filter((c) => c > 0).length, `${key} answer spread ${counts.join("/")}`).toBeGreaterThanOrEqual(3);
      });

      it("has a real reading and listening", () => {
        const paras = lesson.reading!.text.split(/\n\s*\n/).filter((p) => p.trim());
        expect(paras.length, `${key} paragraphs`).toBeGreaterThanOrEqual(4);
        const n = words(lesson.reading!.text);
        expect(n, `${key} reading words`).toBeGreaterThanOrEqual(180);
        expect(n, `${key} reading words`).toBeLessThanOrEqual(520);
        expect(words(lesson.listening!.transcript), `${key} listening words`).toBeGreaterThanOrEqual(60);
      });
    });
  }
});
