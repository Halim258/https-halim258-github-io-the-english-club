# Practice exercises after every lesson section

## Goal
Every section of a lesson ends with a short practice exercise and a score, so students check what they learned before they move on. This applies to all standard lessons (A1–C1, for example A1 Lesson 19 "Hobbies and Free Time").

## What students will see
Each section ends with a "Quick Practice" card, a few questions, and then a score with a Try again button:

| Section | What it has now | What gets added |
|---|---|---|
| Vocabulary | Questions, matching, rearranging | Nothing (already complete) |
| Conversation | Questions in some lessons | When a lesson has none: 5 questions about the dialogue (who said what, fill in the missing word) |
| Reading | 10 questions, no score | A score at the end with Try again |
| Grammar | Correct/Wrong, multiple choice, rearranging | Nothing (already complete) |
| Pronunciation | Listening only | 5 "Listen and choose the word you hear" questions using the lesson's words |
| Speaking | Spoken questions only | 5 "Choose the best answer to this question" questions, then rearrange 3 answer sentences |
| Homework | Questions and a score | Nothing (already complete) |

All new questions are created automatically from each lesson's own words, dialogue and speaking questions. Nothing has to be written by hand, and lessons with their own authored questions keep them.

## Technical details
- Add question builders next to the existing `buildMCQSet` / `buildTrueFalseSet` helpers. They build questions from the dialogue, from listening to the lesson words (played aloud), and from the speaking questions and their model answers. Each returns 5 items, picked the same way every time a student opens the lesson.
- In the `buildCards` code of `LessonPage.tsx`:
  - Add a `ScoreSummaryCard` at the end of the reading questions.
  - Add a fallback set of questions to the conversation section when a lesson has no conversation exercises.
  - Append a practice block to the speaking section.
  - Append a practice block to the pronunciation section, wherever that section is built.
- Count each new block's score with its own counter, following the existing vocabulary/grammar pattern, so Try again resets only that section.
- Leave specialist courses unchanged (exam prep, customer-service role-plays, slide courses).
- Add a small test checking that each builder returns 5 valid questions, each with its correct answer among the choices, for a sample A1 lesson.
