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

export type ExamSection = "Vocabulary" | "Grammar" | "Conversation" | "Reading";
export type ExamQuestion = MCQItem & { section: ExamSection; passageTitle?: string; passage?: string };

const isGood = (q: MCQItem | undefined): q is MCQItem => {
  if (!q?.question || !Array.isArray(q.options) || q.options.length < 3) return false;
  if (q.correct == null || q.correct < 0 || q.correct >= q.options.length) return false;
  const opts = q.options.map((o) => String(o).trim().toLowerCase());
  return new Set(opts).size === opts.length && opts.every(Boolean);
};

const shuffleOptions = (q: MCQItem): MCQItem => {
  const order = shuffle(q.options.map((_, i) => i));
  return { question: q.question, options: order.map((i) => q.options[i]), correct: order.indexOf(q.correct) };
};

/** Pick `count` questions round-robin across lessons so every lesson is tested. */
function spread(byLesson: MCQItem[][], count: number, seen: Set<string>): MCQItem[] {
  const queues = shuffle(byLesson.map((qs) => shuffle(qs))).filter((q) => q.length);
  const out: MCQItem[] = [];
  while (out.length < count && queues.some((q) => q.length)) {
    for (const q of queues) {
      if (out.length >= count) break;
      let item = q.shift();
      while (item && seen.has(item.question)) item = q.shift();
      if (item) { seen.add(item.question); out.push(item); }
    }
  }
  return out;
}

/**
 * Build a sectioned exam from the lessons in that part (the final covers the whole level):
 * Vocabulary, Grammar, Conversation (with the dialogue shown) and Reading (with the passage shown).
 */
export function buildExamQuestions(levelId: string, stage: ExamStage): ExamQuestion[] {
  const part = getExamParts(levelId).find((p) => p.stage === stage);
  if (!part) return [];
  const from = stage === 3 ? 1 : part.from;
  const plan = stage === 3
    ? { Vocabulary: 8, Grammar: 9, Conversation: 5, Reading: 8 }
    : { Vocabulary: 6, Grammar: 6, Conversation: 4, Reading: 4 };
  const total = Object.values(plan).reduce((a, b) => a + b, 0);
  const ls = [] as (typeof lessons)[string][];
  for (let n = from; n <= part.to; n++) if (lessons[`${levelId}-${n}`]) ls.push(lessons[`${levelId}-${n}`]);

  const seen = new Set<string>();
  const vocab = ls.map((l) => [...(l.vocabExercises || []), ...(l.examQuestions || []).filter((q) => !q.question.includes("___"))].filter(isGood));
  const grammar = ls.map((l) => [...(l.grammarExercises || []), ...(l.examQuestions || []).filter((q) => q.question.includes("___"))].filter(isGood));

  // Reading: whole passages with their questions.
  const reading: ExamQuestion[] = [];
  for (const l of shuffle(ls.filter((l) => l.reading?.text && l.reading.questions?.length))) {
    if (reading.length >= plan.Reading) break;
    const qs = l.reading!.questions.filter(isGood).filter((q) => !seen.has(q.question)).slice(0, Math.min(4, plan.Reading - reading.length));
    qs.forEach((q) => { seen.add(q.question); reading.push({ ...shuffleOptions(q), section: "Reading", passageTitle: l.reading!.title, passage: l.reading!.text }); });
  }

  // Conversation: show the lesson dialogue, then its questions.
  const conversation: ExamQuestion[] = [];
  for (const l of shuffle(ls.filter((l) => l.dialogue?.length && l.conversationExercises?.length))) {
    if (conversation.length >= plan.Conversation) break;
    const dialogue = l.dialogue.map((d) => `${d.speaker}: ${d.text}`).join("\n");
    const qs = l.conversationExercises.filter(isGood).filter((q) => !seen.has(q.question)).slice(0, Math.min(3, plan.Conversation - conversation.length));
    qs.forEach((q) => { seen.add(q.question); conversation.push({ ...shuffleOptions(q), section: "Conversation", passageTitle: `Conversation — ${l.title}`, passage: dialogue }); });
  }

  // Any shortfall in reading/conversation is filled with extra grammar and vocabulary.
  const missing = plan.Reading - reading.length + plan.Conversation - conversation.length;
  const g = spread(grammar, plan.Grammar + Math.ceil(missing / 2), seen).map((q) => ({ ...shuffleOptions(q), section: "Grammar" as const }));
  const v = spread(vocab, plan.Vocabulary + Math.floor(missing / 2), seen).map((q) => ({ ...shuffleOptions(q), section: "Vocabulary" as const }));

  return [...v, ...g, ...conversation, ...reading].slice(0, total);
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
