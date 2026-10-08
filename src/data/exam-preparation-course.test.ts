import { describe, expect, it } from "vitest";
import { examPrepUnits, examPrepWeeks, sixWeekExamLessons } from "./exam-preparation-course";
import { lessons } from "./lessons";

describe("six-week IELTS and TOEFL course", () => {
  it("contains five authored lessons in each of six weeks", () => {
    expect(examPrepUnits).toHaveLength(30);
    expect(examPrepWeeks).toHaveLength(6);
    for (let week = 1; week <= 6; week++) expect(examPrepUnits.filter(unit => unit.week === week)).toHaveLength(5);
    expect(new Set(examPrepUnits.map(unit => unit.title)).size).toBe(30);
  });
  it("covers all four skills for both exams and current TOEFL task families", () => {
    for (const exam of ["IELTS", "TOEFL"]) for (const skill of ["Reading", "Listening", "Writing", "Speaking"]) {
      expect(examPrepUnits.some(unit => unit.exam === exam && unit.skill === skill)).toBe(true);
    }
    const content = examPrepUnits.map(unit => `${unit.title} ${unit.teach}`).join(" ");
    for (const task of ["Complete the Words", "daily-life", "academic passage", "Build a Sentence", "Write an Email", "Academic Discussion", "Listen and Repeat", "Take an Interview"]) {
      expect(content.toLowerCase()).toContain(task.toLowerCase());
    }
  });
  it("keeps legacy lessons and provides substantive material with valid answer keys", () => {
    expect(lessons["exam-prep-1"]).toBeDefined();
    for (const [key, lesson] of Object.entries(sixWeekExamLessons)) {
      expect(key).toBe(`exam-prep-six-week-${lesson.lessonNumber}`);
      expect(lessons[key]).toBeDefined();
      const unit = examPrepUnits[lesson.lessonNumber - 1];
      expect(unit.text.length).toBeGreaterThan(500);
      expect(unit.task.length).toBeGreaterThan(180);
      expect(unit.model.length).toBeGreaterThan(180);
      expect(unit.criteria.length).toBeGreaterThanOrEqual(3);
      expect(unit.questions).toHaveLength(4);
      for (const question of unit.questions) {
        expect(question.correct).toBeGreaterThanOrEqual(0);
        expect(question.correct).toBeLessThan(question.options.length);
        expect(new Set(question.options).size).toBe(question.options.length);
      }
    }
  });
  it("includes mock rehearsals, teacher review and official-score limitations", () => {
    const content = examPrepUnits.map(unit => `${unit.teach} ${unit.task}`).join(" ");
    expect(content).toContain("official full-length");
    expect(content).toContain("teacher");
    expect(content).toContain("not an adaptive");
    expect(content).toContain("not an official");
  });
});
