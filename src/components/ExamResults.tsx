import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, CheckCircle2, Download, Loader2, RotateCcw, UserCheck, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { toast } from "@/hooks/use-toast";
import { PASS_MARK, type ExamQuestion } from "@/lib/level-exams";
import { downloadExamReport } from "@/lib/download-exam-report";

type Props = {
  levelId: string;
  title: string;
  studentName: string;
  completedAt: string;
  isFinal: boolean;
  score: number;
  questions: ExamQuestion[];
  answers: number[];
  onRetry: () => void;
  teacherScore?: number | null;
};

export default function ExamResults(props: Props) {
  const [review, setReview] = useState<"mistakes" | "all">("mistakes");
  const [downloading, setDownloading] = useState(false);
  const pct = Math.round(props.score / props.questions.length * 100);
  const passed = pct >= PASS_MARK;
  const mistakes = props.questions.length - props.score;
  const date = new Date(props.completedAt).toLocaleDateString(undefined, { year: "numeric", month: "long", day: "numeric" });
  const visible = props.questions.flatMap((q, i) => review === "all" || props.answers[i] !== q.correct ? [{ q, i }] : []);
  const download = async () => {
    setDownloading(true);
    try {
      await downloadExamReport({ studentName: props.studentName, title: props.title, date, score: props.score, questions: props.questions, answers: props.answers });
    } catch {
      toast({ title: "Could not download the report", description: "Please try again.", variant: "destructive" });
    } finally { setDownloading(false); }
  };

  return (
    <main className="container mx-auto max-w-4xl px-4 py-8 sm:py-12">
      <Link to={`/courses/${props.levelId}`} className="mb-7 inline-flex min-h-11 items-center gap-2 text-sm text-muted-foreground hover:text-primary"><ArrowLeft className="h-4 w-4" />Back to {props.levelId.toUpperCase()}</Link>
      <header className="border-b-2 border-primary pb-7">
        <p className="text-xs font-bold uppercase tracking-widest text-destructive">The English Club Alexandria · Exam results</p>
        <h1 className="mt-3 font-serif text-2xl font-bold sm:text-3xl">{props.title}</h1>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
          <p className="break-words text-lg font-semibold">{props.studentName}</p>
          <p className="text-sm text-muted-foreground">{date}</p>
        </div>
      </header>
      <section aria-label="Exam score" className="grid gap-6 border-b py-7 sm:grid-cols-[180px_1fr] sm:gap-10">
        <div className="border-l-4 border-primary pl-5">
          <p className="font-serif text-5xl font-bold text-primary">{pct}%</p>
          <p className={`mt-3 flex items-center gap-2 text-sm font-semibold ${passed ? "text-success" : "text-destructive"}`}>{passed ? <CheckCircle2 className="h-4 w-4" /> : <RotateCcw className="h-4 w-4" />}{passed ? "Website exam passed" : "Not passed yet"}</p>
          <p className="mt-2 text-xs text-muted-foreground">Pass mark {PASS_MARK}%</p>
        </div>
        <div>
          <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm"><span><strong>{props.score}</strong> correct answers</span><span><strong>{mistakes}</strong> to review</span><span><strong>{props.questions.length}</strong> questions</span></div>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{passed ? props.isFinal ? props.teacherScore == null ? "Website part complete. Your teacher’s grade is still required for your level certificate." : props.teacherScore >= PASS_MARK ? `Teacher grade: ${props.teacherScore}%. Your level certificate is ready in the student portal.` : `Teacher grade: ${props.teacherScore}%. Speak to your teacher about completing part 2 again.` : "Well done. The next part of your course is now open." : `You need ${PASS_MARK}% to pass. Review your answers below before your next attempt.`}</p>
          {passed && props.isFinal && <p className="mt-3 flex items-start gap-2 text-sm text-primary"><UserCheck className="h-5 w-5 shrink-0" />Both the website and teacher parts must reach {PASS_MARK}% for certification.</p>}
          <div className="mt-5 flex flex-col gap-2 sm:flex-row sm:flex-wrap">
            <Button onClick={download} disabled={downloading} className="min-h-11 gap-2">{downloading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Download className="h-4 w-4" />}{downloading ? "Preparing report…" : "Download result PDF"}</Button>
            {!passed && <Button variant="outline" onClick={props.onRetry} className="min-h-11 gap-2"><RotateCcw className="h-4 w-4" />Try again</Button>}
            <Button variant="ghost" asChild className="min-h-11"><Link to={`/courses/${props.levelId}`}>Back to the course</Link></Button>
            <Button variant="outline" asChild className="min-h-11"><Link to="/student-portal?tab=exams">Student Portal</Link></Button>
          </div>
        </div>
      </section>
      <section aria-label="Section scores" className="grid grid-cols-2 gap-x-6 gap-y-5 border-b py-6 sm:grid-cols-4">
        {(["Vocabulary", "Grammar", "Conversation", "Reading"] as const).map(section => {
          const indices = props.questions.flatMap((q, i) => q.section === section ? [i] : []);
          if (!indices.length) return null;
          const correct = indices.filter(i => props.answers[i] === props.questions[i].correct).length;
          return <div key={section}><p className="text-xs font-semibold text-muted-foreground">{section}</p><p className="my-2 font-serif text-2xl font-bold">{correct}<span className="text-sm font-normal text-muted-foreground"> / {indices.length}</span></p><Progress value={correct / indices.length * 100} className="h-1.5" /></div>;
        })}
      </section>
      <section className="py-7" aria-label="Answer review">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
          <h2 className="font-serif text-xl font-bold">Answer review</h2>
          <div className="inline-flex gap-1 border p-1" role="group" aria-label="Review filter">
            <Button size="sm" variant={review === "mistakes" ? "default" : "ghost"} aria-pressed={review === "mistakes"} onClick={() => setReview("mistakes")} className="min-h-11">Mistakes ({mistakes})</Button>
            <Button size="sm" variant={review === "all" ? "default" : "ghost"} aria-pressed={review === "all"} onClick={() => setReview("all")} className="min-h-11">All answers</Button>
          </div>
        </div>
        {visible.length === 0 && <p className="flex items-center gap-2 border-y py-6 text-success"><CheckCircle2 className="h-5 w-5" />Perfect score — no mistakes to review.</p>}
        <div className="space-y-4">
          {visible.map(({ q, i }) => {
            const correct = props.answers[i] === q.correct;
            return <article key={i} className="rounded-lg border bg-card p-5 sm:p-6">
              <div className="mb-3 flex items-center justify-between gap-3 text-xs font-semibold"><span className="text-muted-foreground">Question {i + 1} · {q.section}</span><span className={`flex items-center gap-1 ${correct ? "text-success" : "text-destructive"}`}>{correct ? <CheckCircle2 className="h-4 w-4" /> : <XCircle className="h-4 w-4" />}{correct ? "Correct" : "Needs review"}</span></div>
              <h3 className="break-words font-serif text-base font-bold leading-relaxed">{q.question}</h3>
              {q.passage && <details className="mt-3 text-sm"><summary className="cursor-pointer py-2 font-medium text-primary">{q.passageTitle || "Reading passage"}</summary><p className="mt-2 whitespace-pre-line border-l-2 border-primary pl-4 leading-relaxed text-muted-foreground">{q.passage}</p></details>}
              <div className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
                <div className={`border-l-2 pl-3 ${correct ? "border-success" : "border-destructive"}`}><p className="mb-1 text-xs text-muted-foreground">Your answer</p><p className="break-words font-medium">{q.options[props.answers[i]] ?? "Not answered"}</p></div>
                {!correct && <div className="border-l-2 border-success pl-3"><p className="mb-1 text-xs text-muted-foreground">Correct answer</p><p className="break-words font-medium text-success">{q.options[q.correct]}</p></div>}
              </div>
            </article>;
          })}
        </div>
      </section>
    </main>
  );
}