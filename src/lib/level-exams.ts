import { lessons, type MCQItem } from "@/data/lessons";

/** Levels that use the 3-exam system (two monthly part exams + a two-part final). */
const EXAM_LEVEL_RE = /^(it-|de-|es-)?(a1|a2|b1|b2|c1|c2)$/;
export const PASS_MARK = 60;

export type ExamStage = 1 | 2 | 3;
export type ExamPart = { stage: ExamStage; from: number; to: number; examId: string; title: string };

export const hasLevelExams = (levelId: string) => EXAM_LEVEL_RE.test(levelId);

/** Split the level's lessons into three parts (one per month). */
export function getExamParts(levelId: string): ExamPart[] {
  const nums = Object.keys(lessons)
    .filter((k) => k.startsWith(`${levelId}-`) && /^\d+$/.test(k.slice(levelId.length + 1)))
    .map((k) => lessons[k].lessonNumber)
    .sort((a, b) => a - b);
  if (!hasLevelExams(levelId) || nums.length < 3) return [];
  const max = nums[nums.length - 1];
  const a = Math.round(max * 0.35); // 20 lessons -> 1-7, 8-14, 15-20
  const b = Math.round(max * 0.7);
  const L = levelId.toUpperCase();
  return [
    { stage: 1, from: 1, to: a, examId: `${levelId}-exam1`, title: `${L} Month 1 Exam` },
    { stage: 2, from: a + 1, to: b, examId: `${levelId}-exam2`, title: `${L} Month 2 Exam` },
    { stage: 3, from: b + 1, to: max, examId: `${levelId}-final`, title: `${L} Final Exam` },
  ];
}

export function parseExamId(examId: string): { levelId: string; stage: ExamStage } | null {
  const m = examId.match(/^(.+)-(exam1|exam2|final)$/);
  if (!m) return null;
  return { levelId: m[1], stage: m[2] === "exam1" ? 1 : m[2] === "exam2" ? 2 : 3 };
}

const shuffle = <T,>(arr: T[]) => {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

/** Build the website questions from the lessons in that part (final covers the whole level). */
export function buildExamQuestions(levelId: string, stage: ExamStage): MCQItem[] {
  const parts = getExamParts(levelId);
  const part = parts.find((p) => p.stage === stage);
  if (!part) return [];
  const from = stage === 3 ? 1 : part.from;
  const count = stage === 3 ? 30 : 20;
  const pool: MCQItem[] = [];
  const seen = new Set<string>();
  for (let n = from; n <= part.to; n++) {
    const l = lessons[`${levelId}-${n}`];
    if (!l) continue;
    const items = [...(l.examQuestions || []), ...(l.grammarExercises || []), ...(l.vocabExercises || [])];
    for (const q of items) {
      if (!q?.options?.length || q.correct == null || seen.has(q.question)) continue;
      seen.add(q.question);
      pool.push(q);
    }
  }
  // Take evenly across lessons by shuffling then trimming.
  return shuffle(pool).slice(0, count).map((q) => {
    const order = shuffle(q.options.map((_, i) => i));
    return { question: q.question, options: order.map((i) => q.options[i]), correct: order.indexOf(q.correct) };
  });
}

export type ExamResult = {
  level_id: string;
  score: number;
  total_questions: number;
  passed: boolean;
  teacher_score: number | null;
  teacher_note: string | null;
};

/** Stage 1/2 pass = website ≥ 60%. Final pass = website ≥ 60% AND teacher grade ≥ 60%. */
export function stageStatus(r: ExamResult | undefined, stage: ExamStage) {
  if (!r) return "not-taken" as const;
  if (!r.passed) return "failed" as const;
  if (stage < 3) return "passed" as const;
  if (r.teacher_score == null) return "awaiting-teacher" as const;
  return r.teacher_score >= PASS_MARK ? ("passed" as const) : ("teacher-failed" as const);
}
