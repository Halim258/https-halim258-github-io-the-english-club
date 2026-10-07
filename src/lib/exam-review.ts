import type { Json } from "@/integrations/supabase/types";
import type { ExamQuestion } from "@/lib/level-exams";

export function createExamReview(questions: ExamQuestion[], selections: number[]): Json {
  return JSON.parse(JSON.stringify({ version: 1, questions, selections })) as Json;
}

export function readExamReview(value: unknown): { questions: ExamQuestion[]; answers: number[] } | null {
  if (!value || typeof value !== "object" || Array.isArray(value)) return null;
  const data = value as Record<string, unknown>;
  if (data.version !== 1 || !Array.isArray(data.questions) || !Array.isArray(data.selections)) return null;
  if (!data.questions.length || data.questions.length !== data.selections.length) return null;
  const selections = data.selections;
  const valid = data.questions.every((q, i) => q && typeof q === "object" && typeof q.question === "string"
    && Array.isArray(q.options) && q.options.every((o: unknown) => typeof o === "string")
    && Number.isInteger(q.correct) && q.correct >= 0 && q.correct < q.options.length
    && ["Vocabulary", "Grammar", "Conversation", "Reading"].includes(q.section)
    && Number.isInteger(selections[i]) && Number(selections[i]) >= 0 && Number(selections[i]) < q.options.length);
  return valid ? { questions: data.questions as ExamQuestion[], answers: data.selections as number[] } : null;
}