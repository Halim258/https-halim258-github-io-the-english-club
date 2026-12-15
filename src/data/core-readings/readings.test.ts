import { describe, expect, it } from "vitest";
import { lessons } from "../lessons";
import { a1Readings } from "./a1";
import { a2Readings } from "./a2";
import { b1Readings } from "./b1";
import { b2Readings } from "./b2";
import { c1Readings } from "./c1";
import { coreLessons } from "../core";

const readings = { ...a1Readings, ...a2Readings, ...b1Readings, ...b2Readings, ...c1Readings };

describe("story readings across A1–C1", () => {
  for (const level of ["a1", "a2", "b1", "b2", "c1"]) {
    it(`${level} has twenty integrated multi-paragraph readings`, () => {
      for (let number = 1; number <= 20; number++) {
        const key = `${level}-${number}`;
        const reading = lessons[key]?.reading;
        expect(reading, key).toBeDefined();
        if (!reading) throw new Error(`Missing reading: ${key}`);
        expect(reading.text.split(/\n\s*\n/).filter(Boolean).length, key).toBeGreaterThanOrEqual(4);
        if (key !== "a1-18" && !coreLessons[key]) expect(reading, key).toEqual(readings[key]);
      }
    });

    it(`${level} has ten comprehension questions per reading with valid answers`, () => {
      for (let number = 1; number <= 20; number++) {
        const key = `${level}-${number}`;
        const reading = lessons[key]?.reading;
        if (!reading) throw new Error(`Missing reading: ${key}`);
        expect(reading.questions, key).toHaveLength(10);
        for (const question of reading.questions) {
          expect(question.options.length, key).toBeGreaterThanOrEqual(2);
          expect(new Set(question.options).size, key).toBe(question.options.length);
          expect(Number.isInteger(question.correct), key).toBe(true);
          expect(question.correct, key).toBeGreaterThanOrEqual(0);
          expect(question.correct, key).toBeLessThan(question.options.length);
        }
      }
    });
  }
});