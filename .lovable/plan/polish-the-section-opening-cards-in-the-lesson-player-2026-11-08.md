# Polish the section opening cards in the lesson player

At the moment, every section of a lesson (Reading, Grammar, Speaking, Exam and the rest) begins with a nearly empty card. It shows an emoji and a title in the middle of a big blank space. These cards will be redesigned to match the British Heritage style and give students useful information before they start.

## What students will see
- **Proper icons instead of emojis**: neat line icons inside a navy circle with a red accent ring (the project rule is no emojis).
- **Section label**: small red text above the title, for example "Section 2 of 8 · Reading".
- **Title in Libre Baskerville**, with a short default instruction for each section when none is given. For example, Reading: "Read the text carefully, then answer the questions."
- **What's inside**: small chips such as "1 reading · 6 questions" or "8 exercises", plus an estimated time ("about 5 min").
- **Start button**: a red "Start" button that moves to the next slide, so students don't have to reach for Next at the bottom.
- **Better use of space**: a paper-style card with a thin border and a soft background pattern. It is centred on all screen sizes, larger on desktop and fits phone screens.

## Scope
- Only how the section opening cards look and work. Lesson content, scoring and tabs stay the same.
- I'll check it in the preview at desktop and phone sizes on /courses/a1/9.

## Technical details
- Rewrite `SectionTitleCard` in `src/pages/LessonPage.tsx`: replace the `icon` string with a lucide icon key map (reading → BookOpen, grammar → PenLine, speaking → Mic, exam → FileCheck, conversation → MessagesSquare, activity → Target, match → Link2, puzzle → Puzzle, check → CheckCircle2).
- Add optional `kicker`, `stats: string[]`, `minutes` and `onStart` props. Pass the counts each section already calculates, and wire `onStart` to the existing next-slide handler.
- Use semantic tokens only (primary, accent, muted, border).
