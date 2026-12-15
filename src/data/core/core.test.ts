import { describe, expect, it } from "vitest";
import type { LessonData, MCQItem } from "../lessons";

/**
 * Checks every hand-written core lesson file (a1-part1.ts … c2-part2.ts).
 * Files that do not exist yet are simply skipped, so each part can be checked on its own.
 */
const modules = import.meta.glob<Record<string, Record<string, LessonData>>>("./*-part*.ts", { eager: true });

const READING_WORDS: Record<string, [number, number]> = {
  a1: [130, 260], a2: [200, 340], b1: [280, 450], b2: [350, 560], c1: [420, 680], c2: [480, 780],
};

const words = (s: string) => s.trim().split(/\s+/).filter(Boolean).length;

function checkMcq(key: string, label: string, items: MCQItem[] | undefined, count: number) {
  expect(items, `${key} ${label}`).toBeDefined();
  expect(items!.length, `${key} ${label} count`).toBe(count);
  for (const q of items!) {
    expect(q.question.trim().length, `${key} ${label} question text`).toBeGreaterThan(3);
    expect(q.options.length, `${key} ${label} options: ${q.question}`).toBeGreaterThanOrEqual(3);
    expect(q.options.length, `${key} ${label} options: ${q.question}`).toBeLessThanOrEqual(4);
    expect(new Set(q.options.map((o) => o.trim().toLowerCase())).size, `${key} ${label} duplicate options: ${q.question}`).toBe(q.options.length);
    expect(Number.isInteger(q.correct), `${key} ${label} correct: ${q.question}`).toBe(true);
    expect(q.correct, `${key} ${label} correct: ${q.question}`).toBeGreaterThanOrEqual(0);
    expect(q.correct, `${key} ${label} correct: ${q.question}`).toBeLessThan(q.options.length);
  }
}

const entries = Object.entries(modules).flatMap(([file, mod]) =>
  Object.values(mod).flatMap((map) => Object.entries(map).map(([key, lesson]) => ({ file, key, lesson }))),
);

describe("hand-written core lessons", () => {
  it("has at least one part written", () => {
    expect(entries.length).toBeGreaterThan(0);
  });

  it("uses unique lesson keys that match level and number", () => {
    const seen = new Set<string>();
    for (const { file, key, lesson } of entries) {
      expect(seen.has(key), `${key} defined twice (${file})`).toBe(false);
      seen.add(key);
      expect(key).toMatch(/^(a1|a2|b1|b2|c1|c2)-([1-9]|1\d|20)$/);
      expect(key, file).toBe(`${lesson.levelId}-${lesson.lessonNumber}`);
    }
  });

  for (const { key, lesson } of entries) {
    describe(key, () => {
      const level = lesson.levelId;

      it("has the full set of hand-written parts", () => {
        expect(lesson.title.trim().length).toBeGreaterThan(3);
        expect(lesson.description.trim().length).toBeGreaterThan(20);
        expect(lesson.vocabulary).toHaveLength(12);
        for (const v of lesson.vocabulary) {
          expect(v.word.trim(), key).not.toBe("");
          expect(v.meaning.trim(), `${key} ${v.word}`).not.toBe("");
          expect(words(v.example), `${key} example for ${v.word}`).toBeGreaterThanOrEqual(4);
          expect(v.arabic, `${key} arabic for ${v.word}`).toMatch(/[؀-ۿ]/);
          expect(v.emoji.trim(), `${key} emoji for ${v.word}`).not.toBe("");
        }
        expect(new Set(lesson.vocabulary.map((v) => v.word.toLowerCase())).size, `${key} duplicate words`).toBe(12);
        expect(lesson.dialogue.length).toBeGreaterThanOrEqual(10);
        expect(lesson.dialogue.length).toBeLessThanOrEqual(16);
        expect(new Set(lesson.dialogue.map((d) => d.speaker)).size, `${key} speakers`).toBeGreaterThanOrEqual(2);
        expect(lesson.grammar.title.trim()).not.toBe("");
        expect(words(lesson.grammar.explanation)).toBeGreaterThanOrEqual(40);
        expect(lesson.grammar.examples.length).toBeGreaterThanOrEqual(5);
        expect(lesson.discussionQuestions).toHaveLength(3);
        for (const d of lesson.discussionQuestions!) expect(words(d.modelAnswer), key).toBeGreaterThanOrEqual(12);
        expect(words(lesson.writingPrompt ?? ""), `${key} writingPrompt`).toBeGreaterThanOrEqual(12);
        expect(words(lesson.speakingPrompt ?? ""), `${key} speakingPrompt`).toBeGreaterThanOrEqual(12);
      });

      it("has valid exercises", () => {
        // vocabExercises are generated from the vocabulary list for every lesson, so the file leaves them empty.
        expect(lesson.vocabExercises, `${key} vocabExercises`).toEqual([]);
        checkMcq(key, "conversationExercises", lesson.conversationExercises, 4);
        checkMcq(key, "grammarExercises", lesson.grammarExercises, 6);
        checkMcq(key, "examQuestions", lesson.examQuestions, 8);
        checkMcq(key, "homeworkQuestions", lesson.homeworkQuestions, 4);
        checkMcq(key, "reading", lesson.reading?.questions, 10);
        checkMcq(key, "listening", lesson.listening?.questions, 5);
      });

      it("spreads the correct answers across positions", () => {
        const all = [
          ...lesson.vocabExercises, ...lesson.conversationExercises, ...lesson.grammarExercises,
          ...lesson.examQuestions, ...lesson.homeworkQuestions, ...(lesson.reading?.questions ?? []), ...(lesson.listening?.questions ?? []),
        ];
        const counts = [0, 0, 0, 0];
        for (const q of all) counts[q.correct]++;
        for (const c of counts.slice(0, 3)) expect(c / all.length, `${key} answer spread ${counts.join("/")}`).toBeLessThanOrEqual(0.45);
        expect(counts.filter((c) => c > 0).length, `${key} answer spread ${counts.join("/")}`).toBeGreaterThanOrEqual(3);
      });

      it("has a story reading and a listening text at the right length", () => {
        const reading = lesson.reading!;
        expect(reading.title.trim()).not.toBe("");
        expect(reading.text.split(/\n\s*\n/).filter((p) => p.trim()).length, `${key} paragraphs`).toBeGreaterThanOrEqual(4);
        const [min, max] = READING_WORDS[level];
        const n = words(reading.text);
        expect(n, `${key} reading words`).toBeGreaterThanOrEqual(min);
        expect(n, `${key} reading words`).toBeLessThanOrEqual(max);
        expect(words(lesson.listening!.transcript), `${key} listening words`).toBeGreaterThanOrEqual(60);
      });
    });
  }
});
