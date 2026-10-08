import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, CheckCircle2, ChevronRight, ClipboardCheck, Loader2, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { useAuth } from "@/hooks/useAuth";
import ExamResults from "@/components/ExamResults";
import { createExamReview } from "@/lib/exam-review";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "@/hooks/use-toast";
import { buildExamQuestions, getExamParts, PASS_MARK, type ExamStage } from "@/lib/level-exams";

export default function LevelExam() {
  const { levelId = "", stage: stageParam = "1" } = useParams();
  const { user } = useAuth();
  const [studentName, setStudentName] = useState("Student");
  useEffect(() => {
    if (!user) return;
    let active = true;
    setStudentName((user.user_metadata?.full_name as string) || "Student");
    supabase.from("profiles").select("full_name").eq("id", user.id).maybeSingle().then(({ data }) => {
      if (active && data?.full_name) setStudentName(data.full_name);
    });
    return () => { active = false; };
  }, [user?.id]);
  const stage = (Number(stageParam) || 1) as ExamStage;
  const part = getExamParts(levelId).find((p) => p.stage === stage);
  const [seed, setSeed] = useState(0);
  const questions = useMemo(() => buildExamQuestions(levelId, stage), [levelId, stage, seed]);
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [selected, setSelected] = useState<number | null>(null);
  const [saving, setSaving] = useState(false);
  const [result, setResult] = useState<{ score: number; total: number; completedAt: string } | null>(null);

  useEffect(() => { window.scrollTo(0, 0); }, [index, result]);

  if (!part || questions.length === 0) {
    return (
      <main className="container mx-auto max-w-xl px-4 py-16 text-center">
        <h1 className="font-serif text-2xl font-bold">Exam not found</h1>
        <Button asChild className="mt-4"><Link to={`/courses/${levelId}`}>Back to the course</Link></Button>
      </main>
    );
  }

  const isFinal = stage === 3;
  const current = questions[index];
  const isLast = index === questions.length - 1;

  const next = async () => {
    if (selected === null || saving) return;
    const all = [...answers, selected];
    if (!isLast) { setAnswers(all); setIndex((i) => i + 1); setSelected(null); return; }
    const score = all.reduce((t, a, i) => t + (questions[i].correct === a ? 1 : 0), 0);
    setSaving(true);
    const { error } = await supabase.rpc("submit_level_assessment", {
      _level_id: part.examId, _score: score, _total_questions: questions.length, _answers: createExamReview(questions, all),
    });
    setSaving(false);
    if (error) { toast({ title: "Could not save your exam", description: error.message, variant: "destructive" }); return; }
    setAnswers(all);
    setResult({ score, total: questions.length, completedAt: new Date().toISOString() });
  };

  const retry = () => { setSeed((s) => s + 1); setIndex(0); setAnswers([]); setSelected(null); setResult(null); };

  if (result) {
    return <ExamResults levelId={levelId} title={part.title} studentName={studentName}
      completedAt={result.completedAt} isFinal={isFinal} score={result.score}
      questions={questions} answers={answers} onRetry={retry} />;
  }

  return (
    <main className="container mx-auto max-w-2xl px-4 py-8 sm:py-12">
      <Link to={`/courses/${levelId}`} className="mb-6 inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-primary">
        <ArrowLeft className="h-4 w-4" /> Back to {levelId.toUpperCase()}
      </Link>
      <header className="mb-5">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-destructive">{isFinal ? "Final exam · Part 1 of 2 (website)" : `End of month ${stage}`}</p>
        <h1 className="mt-1 font-serif text-2xl font-bold sm:text-3xl">{part.title}</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          {isFinal ? `Covers all lessons 1–${part.to}.` : `Covers lessons ${part.from}–${part.to}.`} Pass mark {PASS_MARK}%.
        </p>
      </header>
      <div className="mb-2 flex justify-between text-xs text-muted-foreground"><span>Question {index + 1} of {questions.length}</span></div>
      <Progress value={(index / questions.length) * 100} className="mb-6 h-1.5" />
      <section className="border bg-card p-5 shadow-soft sm:p-7">
        <div className="mb-3 flex items-center justify-between gap-2">
          <span className="rounded-full bg-primary/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-primary">Section · {current.section}</span>
        </div>
        {current.passage && (
          <div className="mb-5 max-h-[min(42dvh,24rem)] overflow-y-auto overscroll-contain border-l-4 border-l-primary bg-muted/30 p-4 sm:max-h-96">
            {current.passageTitle && <p className="mb-2 font-serif text-sm font-bold">{current.passageTitle}</p>}
            <p className="whitespace-pre-line text-sm leading-relaxed">{current.passage}</p>
          </div>
        )}
        <h2 className="font-serif text-xl font-bold leading-snug">{current.question}</h2>
        <div className="mt-5 grid gap-2">
          {current.options.map((option, i) => {
            const chosen = selected === i;
            return (
              <Button key={i} type="button" variant="outline" onClick={() => setSelected(i)}
                className={`h-auto whitespace-normal flex min-h-[48px] items-center gap-3 border px-4 py-3 text-left text-sm transition-colors ${chosen ? "border-primary bg-primary/10" : "hover:border-primary/40 hover:bg-muted/40"}`}>
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-muted text-xs font-bold">{String.fromCharCode(65 + i)}</span>
                <span className="flex-1">{option}</span>
                {chosen && <CheckCircle2 className="h-4 w-4 text-primary" />}
              </Button>
            );
          })}
        </div>
        <Button onClick={next} disabled={selected === null || saving} className="mt-6 w-full gap-2 sm:w-auto">
          {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : isLast ? <ClipboardCheck className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
          {saving ? "Saving…" : isLast ? "Finish exam" : "Next question"}
        </Button>
      </section>
      <p className="mt-3 flex items-center gap-1.5 text-xs text-muted-foreground"><XCircle className="h-3.5 w-3.5" /> Answers are shown only at the end — choose carefully.</p>
    </main>
  );
}
