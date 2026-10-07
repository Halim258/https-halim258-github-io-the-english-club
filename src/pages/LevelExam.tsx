import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, CheckCircle2, ChevronRight, ClipboardCheck, Loader2, RotateCcw, Trophy, UserCheck, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "@/hooks/use-toast";
import { buildExamQuestions, getExamParts, PASS_MARK, type ExamStage } from "@/lib/level-exams";

export default function LevelExam() {
  const { levelId = "", stage: stageParam = "1" } = useParams();
  const stage = (Number(stageParam) || 1) as ExamStage;
  const part = getExamParts(levelId).find((p) => p.stage === stage);
  const [seed, setSeed] = useState(0);
  const questions = useMemo(() => buildExamQuestions(levelId, stage), [levelId, stage, seed]);
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [selected, setSelected] = useState<number | null>(null);
  const [saving, setSaving] = useState(false);
  const [result, setResult] = useState<{ score: number; total: number } | null>(null);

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
    if (selected === null) return;
    const all = [...answers, selected];
    setAnswers(all);
    if (!isLast) { setIndex((i) => i + 1); setSelected(null); return; }
    const score = all.reduce((t, a, i) => t + (questions[i].correct === a ? 1 : 0), 0);
    setSaving(true);
    const { error } = await supabase.rpc("submit_level_assessment", {
      _level_id: part.examId, _score: score, _total_questions: questions.length, _answers: all,
    });
    setSaving(false);
    if (error) { toast({ title: "Could not save your exam", description: error.message, variant: "destructive" }); return; }
    setResult({ score, total: questions.length });
  };

  const retry = () => { setSeed((s) => s + 1); setIndex(0); setAnswers([]); setSelected(null); setResult(null); };

  if (result) {
    const pct = Math.round((result.score / result.total) * 100);
    const passed = pct >= PASS_MARK;
    return (
      <main className="container mx-auto max-w-2xl px-4 py-8 sm:py-12">
        <Link to={`/courses/${levelId}`} className="mb-6 inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-primary">
          <ArrowLeft className="h-4 w-4" /> Back to {levelId.toUpperCase()}
        </Link>
        <section className="border bg-card text-center shadow-soft">
          <div className="border-b bg-muted/30 px-6 py-10">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
              {passed ? <Trophy className="h-8 w-8" /> : <ClipboardCheck className="h-8 w-8" />}
            </div>
            <p className="mt-4 text-xs font-bold uppercase tracking-[0.18em] text-destructive">{part.title}</p>
            <h1 className="mt-2 font-serif text-4xl font-bold">{pct}%</h1>
            <p className="mt-1 text-sm text-muted-foreground">{result.score} of {result.total} correct · pass mark {PASS_MARK}%</p>
            <div className="mx-auto mt-5 grid max-w-md grid-cols-2 gap-2 text-left sm:grid-cols-4">
              {(["Vocabulary", "Grammar", "Conversation", "Reading"] as const).map((sec) => {
                const idx = questions.map((q, i) => (q.section === sec ? i : -1)).filter((i) => i >= 0);
                if (!idx.length) return null;
                const ok = idx.filter((i) => answers[i] === questions[i].correct).length;
                return <div key={sec} className="border bg-background p-2"><p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">{sec}</p><p className="font-serif text-lg font-bold">{ok}/{idx.length}</p></div>;
              })}
            </div>
          </div>
          <div className="space-y-4 p-6">
            {passed && !isFinal && <p className="text-sm">Well done — you passed. The next part of the course is now open.</p>}
            {passed && isFinal && (
              <div className="flex items-start gap-3 border bg-muted/30 p-4 text-left text-sm">
                <UserCheck className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                <p>You passed the website part. Now do part 2 with your teacher. When your teacher enters a grade of {PASS_MARK}% or more, your certificate will be ready to download on the course page.</p>
              </div>
            )}
            {!passed && <p className="text-sm text-muted-foreground">You need {PASS_MARK}% to pass. Review the lessons in this part and try again.</p>}
            <div className="flex flex-col justify-center gap-2 sm:flex-row">
              {!passed && <Button variant="outline" onClick={retry} className="gap-2"><RotateCcw className="h-4 w-4" /> Try again</Button>}
              <Button asChild><Link to={`/courses/${levelId}`}>Back to the course</Link></Button>
            </div>
          </div>
        </section>
      </main>
    );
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
          <div className="mb-5 max-h-72 overflow-y-auto border-l-4 border-l-primary bg-muted/30 p-4">
            {current.passageTitle && <p className="mb-2 font-serif text-sm font-bold">{current.passageTitle}</p>}
            <p className="whitespace-pre-line text-sm leading-relaxed">{current.passage}</p>
          </div>
        )}
        <h2 className="font-serif text-xl font-bold leading-snug">{current.question}</h2>
        <div className="mt-5 grid gap-2">
          {current.options.map((option, i) => {
            const chosen = selected === i;
            return (
              <button key={i} type="button" onClick={() => setSelected(i)}
                className={`flex min-h-[48px] items-center gap-3 border px-4 py-3 text-left text-sm transition-colors ${chosen ? "border-primary bg-primary/10" : "hover:border-primary/40 hover:bg-muted/40"}`}>
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-muted text-xs font-bold">{String.fromCharCode(65 + i)}</span>
                <span className="flex-1">{option}</span>
                {chosen && <CheckCircle2 className="h-4 w-4 text-primary" />}
              </button>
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
