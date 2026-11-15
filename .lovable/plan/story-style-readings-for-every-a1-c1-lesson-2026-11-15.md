# Story-style readings for every A1–C1 lesson

## Goal
Every general English lesson from A1 to C1 (100 lessons, 20 per level) gets a reading like "My Day in the City": one connected story about the lesson topic, a clear title, short paragraphs, and about 10 matching questions.

## Reading style per level
- A1: 4 short paragraphs, 100–140 words, present simple, one named character, everyday places. Uses the lesson's word list.
- A2: 4–5 paragraphs, 150–200 words, past and future added.
- B1: 5 paragraphs, 220–280 words, opinions and reasons.
- B2: 5–6 paragraphs, 300–380 words, a short article or story with contrast and argument.
- C1: 6 paragraphs, 380–450 words, a thoughtful feature article with nuanced vocabulary.

Each reading uses the lesson's topic, grammar point and at least 6 of its vocabulary words, so highlighted words show up when tapped.

## Questions (about 10 per reading)
1 main-idea question, 5–6 detail questions in story order, 1 true/false, 1 word-meaning question from the text, 1 "why" question. Correct answers are spread across A/B/C/D.

## Rollout
Done level by level so each round can be checked: A1 (19 remaining, lesson 18 already done), then A2, B1, B2, C1. Existing lesson photos stay; the reading sits alongside them.

## Technical details
- New files `src/data/core-readings/{a1,a2,b1,b2,c1}.ts`, each exporting a map keyed `"a1-1"` etc. with `{ title, text, questions }`.
- `src/data/lessons.ts` merges these into the matching lessons' `reading` field (an inline reading, like a1-18, wins). No player changes needed; the current reading player and question cards already render them.
- Check: a script confirms 100 readings exist, each has 4+ paragraphs, ~10 questions, valid `correct` indexes, and a Playwright look at one lesson per level.
