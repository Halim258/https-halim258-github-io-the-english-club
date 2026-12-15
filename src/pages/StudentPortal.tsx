import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, Award, BookOpen, CheckCircle2, ClipboardCheck, Loader2, Lock, RefreshCw, Search, XCircle } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { lessons } from "@/data/lessons";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Progress } from "@/components/ui/progress";
import ExamResults from "@/components/ExamResults";
import MyCertificates from "@/components/MyCertificates";
import { getExamParts, parseExamId, PASS_MARK, stageStatus } from "@/lib/level-exams";
import { readExamReview } from "@/lib/exam-review";
import type { Tables } from "@/integrations/supabase/types";

type Exam = Tables<"level_assessment_results">;
type Lesson = Pick<Tables<"lesson_progress">, "level_id" | "lesson_number" | "completed" | "score">;
type Slide = Pick<Tables<"lesson_slide_progress">, "lesson_key" | "reached" | "total">;
const titleFor = (id: string) => lessons[`${id}-1`]?.levelLabel || id.toUpperCase();

export default function StudentPortal() {
  const { user } = useAuth();
  const [params, setParams] = useSearchParams();
  const tab = ["lessons", "exams", "mistakes", "certificates"].includes(params.get("tab") || "") ? params.get("tab") || "lessons" : "lessons";
  const [name, setName] = useState("Student");
  const [rows, setRows] = useState<Lesson[]>([]);
  const [slides, setSlides] = useState<Slide[]>([]);
  const [exams, setExams] = useState<Exam[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [version, setVersion] = useState(0);
  const [level, setLevel] = useState("");
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");
  const [reviewId, setReviewId] = useState<string | null>(null);

  useEffect(() => {
    if (!user) return;
    let active = true;
    setLoading(true); setError(false);
    Promise.all([
      supabase.from("profiles").select("full_name").eq("id", user.id).maybeSingle(),
      supabase.from("lesson_progress").select("level_id,lesson_number,completed,score").eq("user_id", user.id),
      supabase.from("lesson_slide_progress").select("lesson_key,reached,total").eq("user_id", user.id),
      supabase.from("level_assessment_results").select("*").eq("user_id", user.id).order("completed_at", { ascending: false }),
    ]).then(([profile, progress, slide, exam]) => {
      if (!active) return;
      if ([profile, progress, slide, exam].some(r => r.error)) { setError(true); return; }
      setName(profile.data?.full_name || (user.user_metadata?.full_name as string) || "Student");
      setRows(progress.data || []); setSlides(slide.data || []); setExams(exam.data || []);
    }).catch(() => { if (active) setError(true); }).finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [user?.id, version]);

  const courseIds = useMemo(() => {
    const ids = new Set(rows.map(r => r.level_id));
    slides.forEach(s => ids.add(s.lesson_key.slice(0, s.lesson_key.lastIndexOf("-"))));
    exams.forEach(e => { const parsed = parseExamId(e.level_id); if (parsed) ids.add(parsed.levelId); });
    if (!ids.size) ids.add("a1");
    return [...ids].filter(id => lessons[`${id}-1`]).sort();
  }, [rows, slides, exams]);
  const currentLevel = level || courseIds[0] || "a1";
  const courseLessons = Object.values(lessons).filter(l => l.levelId === currentLevel).sort((a, b) => a.lessonNumber - b.lessonNumber);
  const done = new Set(rows.filter(r => r.completed).map(r => `${r.level_id}-${r.lesson_number}`));
  const started = new Set(slides.map(s => s.lesson_key));
  const parts = getExamParts(currentLevel);
  const complete = courseLessons.filter(l => done.has(`${currentLevel}-${l.lessonNumber}`)).length;
  const certificates = exams.filter(e => e.level_id.endsWith("-final") && e.passed && (e.teacher_score ?? 0) >= PASS_MARK);
  const savedReviews = exams.flatMap(e => { const review = readExamReview(e.answers); return review ? [{ exam: e, review }] : []; });
  const mistakeCount = savedReviews.reduce((sum, r) => sum + r.review.questions.filter((q, i) => q.correct !== r.review.answers[i]).length, 0);
  const selected = exams.find(e => e.id === reviewId);
  const selectedReview = selected ? readExamReview(selected.answers) : null;
  const parsedSelected = selected ? parseExamId(selected.level_id) : null;
  const lessonState = (key: string) => done.has(key) ? "completed" : started.has(key) ? "started" : "new";

  if (loading) return <div role="status" className="flex min-h-[50vh] items-center justify-center gap-3 text-muted-foreground"><Loader2 className="h-6 w-6 animate-spin" />Loading your student portal…</div>;
  if (error) return <main className="container py-12"><h1 className="text-2xl font-semibold">Could not load your student portal</h1><Button onClick={() => setVersion(v => v + 1)} className="mt-5 gap-2"><RefreshCw className="h-4 w-4" />Try again</Button></main>;
  if (selected && selectedReview && parsedSelected) return <><div className="container mx-auto max-w-4xl px-4 pt-6"><Button variant="outline" onClick={() => setReviewId(null)} className="gap-2"><ArrowLeft className="h-4 w-4" />Back to student portal</Button></div><ExamResults levelId={parsedSelected.levelId} title={getExamParts(parsedSelected.levelId).find(p => p.stage === parsedSelected.stage)?.title || selected.level_id} studentName={name} completedAt={selected.completed_at} teacherScore={selected.teacher_score} isFinal={parsedSelected.stage === 3} score={selected.score} questions={selectedReview.questions} answers={selectedReview.answers} onRetry={() => window.location.assign(`/courses/${parsedSelected.levelId}/exam/${parsedSelected.stage}`)} /></>;

  return <main className="container mx-auto max-w-5xl px-4 py-8 pb-24 md:py-10">
    <header className="flex flex-col items-stretch gap-4 pb-6 sm:flex-row sm:flex-wrap sm:items-end sm:justify-between">
      <div className="min-w-0"><p className="text-sm text-muted-foreground">The English Club Alexandria</p><h1 className="mt-1 text-2xl font-semibold md:text-3xl">Student Portal</h1><p className="mt-1 break-words text-sm text-muted-foreground">{name}</p></div>
      <div className="grid grid-cols-2 gap-2 sm:flex"><Button variant="outline" asChild><Link to="/my-classes">My classes</Link></Button><Button asChild className="gap-2"><Link to="/courses">Browse courses<ArrowRight className="h-4 w-4" /></Link></Button></div>
    </header>
    <section className="grid grid-cols-2 gap-3 sm:grid-cols-4" aria-label="Learning summary">
      {[{ icon: BookOpen, label: "Lessons completed", value: done.size }, { icon: ClipboardCheck, label: "Exams taken", value: exams.length }, { icon: XCircle, label: "Saved mistakes", value: mistakeCount }, { icon: Award, label: "Level certificates", value: certificates.length }].map(s => <div key={s.label} className="rounded-xl border bg-card p-4"><p className="flex items-center gap-1.5 text-sm text-muted-foreground"><s.icon className="h-3.5 w-3.5 shrink-0" />{s.label}</p><p className="mt-1 text-2xl font-semibold tabular-nums">{s.value}</p></div>)}
    </section>
    <Tabs value={tab} onValueChange={value => { setParams({ tab: value }); setReviewId(null); }} className="mt-8">
      <TabsList className="mobile-scroll-row h-auto w-full justify-start gap-1 rounded-none border-b bg-transparent p-0">
        {[["lessons", "Lessons"], ["exams", "Exams"], ["mistakes", "Mistakes"], ["certificates", "Certificates"]].map(([value, label]) => <TabsTrigger key={value} value={value} className="-mb-px min-h-11 min-w-[7rem] flex-1 rounded-none border-b-2 border-transparent px-3 text-sm text-muted-foreground data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:text-primary data-[state=active]:shadow-none">{label}</TabsTrigger>)}
      </TabsList>
      {(tab === "lessons" || tab === "exams") && <div className="my-6 flex flex-wrap items-center justify-between gap-4"><Select value={currentLevel} onValueChange={setLevel}><SelectTrigger aria-label="Course" className="min-h-11 w-full sm:w-72"><SelectValue /></SelectTrigger><SelectContent>{courseIds.map(id => <SelectItem key={id} value={id}>{titleFor(id)}</SelectItem>)}</SelectContent></Select><Button variant="ghost" asChild><Link to={`/courses/${currentLevel}`}>Open course<ArrowRight className="ms-2 h-4 w-4 rtl:rotate-180" /></Link></Button></div>}
      <TabsContent value="lessons">
        <div className="mb-6"><div className="mb-2 flex justify-between text-sm"><span>{titleFor(currentLevel)}</span><span>{complete}/{courseLessons.length} completed</span></div><Progress value={courseLessons.length ? complete / courseLessons.length * 100 : 0} className="h-1.5" /></div>
        <div className="mb-4 flex flex-col gap-3 sm:flex-row"><div className="relative flex-1"><Search className="absolute start-3 top-3.5 h-4 w-4 text-muted-foreground" /><Input aria-label="Search lessons" placeholder="Search lessons" value={search} onChange={e => setSearch(e.target.value)} className="min-h-11 ps-10" /></div><Select value={status} onValueChange={setStatus}><SelectTrigger aria-label="Lesson status" className="min-h-11 sm:w-48"><SelectValue /></SelectTrigger><SelectContent><SelectItem value="all">All lessons</SelectItem><SelectItem value="completed">Completed</SelectItem><SelectItem value="started">In progress</SelectItem><SelectItem value="new">Not started</SelectItem></SelectContent></Select></div>
        <div className="divide-y rounded-xl border bg-card px-4">{courseLessons.filter(l => l.title.toLowerCase().includes(search.toLowerCase()) && (status === "all" || lessonState(`${currentLevel}-${l.lessonNumber}`) === status)).map(l => {
          const key = `${currentLevel}-${l.lessonNumber}`;
          const gate = parts.find(p => l.lessonNumber > p.to && stageStatus(exams.find(e => e.level_id === p.examId), p.stage) !== "passed");
          return <div key={key} className="flex items-center gap-3 py-4"><span className="w-8 shrink-0 text-sm text-muted-foreground">{String(l.lessonNumber).padStart(2, "0")}</span><div className="min-w-0 flex-1"><p className="break-words font-medium">{l.title}</p><p className="mt-1 text-xs text-muted-foreground">{gate ? `Pass ${gate.title} first` : done.has(key) ? "Completed" : started.has(key) ? "In progress" : "Not started"}</p></div>{done.has(key) && <CheckCircle2 className="h-4 w-4 shrink-0 text-success" />}<Button variant="outline" size="sm" disabled={!!gate} asChild={!gate}>{gate ? <Lock className="h-4 w-4" /> : <Link to={`/courses/${currentLevel}/${l.lessonNumber}/slides`}>{done.has(key) ? "Review" : "Study"}</Link>}</Button></div>;
        })}</div>
      </TabsContent>
      <TabsContent value="exams" className="space-y-4">
        {!parts.length && <p className="py-8 text-muted-foreground">Monthly exams are not available for this course.</p>}
        {parts.map(part => { const exam = exams.find(e => e.level_id === part.examId); const review = exam ? readExamReview(exam.answers) : null; const state = stageStatus(exam, part.stage); return <article key={part.examId} className="rounded-xl border bg-card p-5"><div className="flex flex-wrap items-start justify-between gap-3"><div><h2 className="text-base font-semibold">{part.title}</h2><p className="mt-2 text-sm text-muted-foreground">{exam ? `${Math.round(exam.score / exam.total_questions * 100)}% online · ${exam.score}/${exam.total_questions} correct` : "Not taken"}</p>{part.stage === 3 && <p className="mt-2 text-sm text-muted-foreground">Teacher grade: {exam?.teacher_score == null ? "Pending" : `${exam.teacher_score}%`}</p>}<p className={`mt-2 text-sm font-medium ${state === "passed" ? "text-success" : "text-muted-foreground"}`}>{state === "awaiting-teacher" ? "Waiting for your teacher’s grade" : state === "passed" ? "Passed" : state === "failed" || state === "teacher-failed" ? "60% required in each part" : `Lessons ${part.stage === 3 ? 1 : part.from}–${part.to}`}</p></div><div className="flex flex-wrap gap-2">{review && <Button variant="outline" onClick={() => setReviewId(exam?.id || null)}>View results</Button>}{state !== "passed" && state !== "awaiting-teacher" && <Button asChild><Link to={`/courses/${currentLevel}/exam/${part.stage}`}>{exam ? "Retake exam" : "Take exam"}</Link></Button>}</div></div></article>; })}
      </TabsContent>
      <TabsContent value="mistakes" className="pt-5">
        <h2 className="mb-4 text-base font-semibold">Saved answer reviews</h2>
        {!savedReviews.length && <p className="border-y py-8 text-sm text-muted-foreground">No saved answer reviews yet. New exams save your questions and answers here. Older scores remain in Exams.</p>}
        <div className="space-y-3">{savedReviews.map(({ exam, review }) => { const parsed = parseExamId(exam.level_id); const title = parsed ? getExamParts(parsed.levelId).find(p => p.stage === parsed.stage)?.title : exam.level_id; const count = review.questions.filter((q, i) => q.correct !== review.answers[i]).length; return <article key={exam.id} className="flex flex-wrap items-center justify-between gap-4 rounded-xl border bg-card p-5"><div><h3 className="text-base font-semibold">{title}</h3><p className="mt-2 text-sm text-muted-foreground">{count ? `${count} mistakes to review` : "Perfect score · all answers correct"} · {new Date(exam.completed_at).toLocaleDateString()}</p></div><Button variant="outline" onClick={() => setReviewId(exam.id)}>Review answers<ArrowRight className="ms-2 h-4 w-4 rtl:rotate-180" /></Button></article>; })}</div>
        {exams.some(e => !readExamReview(e.answers)) && savedReviews.length > 0 && <p className="mt-4 text-xs text-muted-foreground">Original questions were not saved for older exams; their scores are still available in Exams.</p>}
      </TabsContent>
      <TabsContent value="certificates" className="pt-5">
        <h2 className="mb-4 text-base font-semibold">Level certificates</h2>
        {!certificates.length && <div className="flex items-start gap-3 border-y py-6 text-muted-foreground"><Lock className="mt-1 h-5 w-5 shrink-0" /><p className="text-sm">Your level certificate appears after you pass the final website exam and your teacher enters a grade of {PASS_MARK}% or above.</p></div>}
        <div className="mb-6 space-y-3">{certificates.map(e => { const id = e.level_id.replace(/-final$/, ""); return <article key={e.id} className="flex flex-wrap items-center justify-between gap-4 rounded-xl border bg-card p-5"><div><h3 className="text-base font-semibold">{titleFor(id)}</h3><p className="mt-2 text-sm text-muted-foreground">Website {Math.round(e.score / e.total_questions * 100)}% · Teacher {e.teacher_score}%</p></div><Button asChild className="gap-2"><Link to={`/courses/${id}/level-certificate`}><Award className="h-4 w-4" />View & download</Link></Button></article>; })}</div>
        <MyCertificates />
      </TabsContent>
    </Tabs>
  </main>;
}