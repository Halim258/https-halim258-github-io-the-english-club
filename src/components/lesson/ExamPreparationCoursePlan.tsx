import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { EXAM_PREP_DURATION, examPrepSources, examPrepUnits, examPrepWeeks, type ExamSkill } from "@/data/exam-preparation-course";

const skills: ExamSkill[] = ["Reading", "Listening", "Writing", "Speaking", "Exam Overview & Strategy"];
export default function ExamPreparationCoursePlan() {
  const { user } = useAuth();
  const [completed, setCompleted] = useState<Set<number>>(new Set());
  const [skill, setSkill] = useState<ExamSkill | "All">("All");
  const [exam, setExam] = useState("All");
  useEffect(() => {
    let active = true;
    setCompleted(new Set());
    if (user) void supabase.from("lesson_progress").select("lesson_number").eq("user_id", user.id)
      .eq("level_id", "exam-prep-six-week").eq("completed", true).then(({ data }) => {
        if (active && data) setCompleted(new Set(data.map(item => item.lesson_number)));
      });
    return () => { active = false; };
  }, [user]);
  return (
    <section className="py-10">
      <div className="container mx-auto max-w-4xl px-4">
        <div className="border-b pb-6 space-y-3">
          <p className="text-sm font-semibold text-primary">{EXAM_PREP_DURATION} · 30 lessons · 5 lessons each week</p>
          <h2 className="font-display text-2xl font-bold">IELTS & TOEFL preparation</h2>
          <p className="text-sm leading-7 text-muted-foreground">IELTS Academic with General Training differences, plus the updated TOEFL iBT tasks. Reading, listening, writing and speaking lead into timed practice and teacher-reviewed responses.</p>
          <p className="text-sm text-muted-foreground">Study pace: five lessons per week, with independent practice and a weekly teacher review. Mini-mocks are classroom drills, not official papers or guaranteed score predictions.</p>
          <Progress value={completed.size / 30 * 100} className="h-2" />
          <p className="text-xs text-muted-foreground">{completed.size}/30 lessons completed</p>
        </div>
        <div className="flex flex-wrap gap-2 pt-6" role="group" aria-label="Exam filter">
          {["All", "IELTS", "TOEFL"].map(value => <Button key={value} size="sm" aria-pressed={exam === value} variant={exam === value ? "default" : "outline"} onClick={() => setExam(value)}>{value === "All" ? "Both exams" : value}</Button>)}
        </div>
        <div className="flex flex-wrap gap-2 py-4" role="group" aria-label="Skill filter">
          {(["All", ...skills] as const).map(value => <Button key={value} size="sm" aria-pressed={skill === value} variant={skill === value ? "default" : "outline"} onClick={() => setSkill(value)}>{value === "All" ? "All skills" : value}</Button>)}
        </div>
        <div className="divide-y">
          {examPrepWeeks.map(week => {
            const units = examPrepUnits.map((unit, index) => ({ ...unit, lessonNumber: index + 1 }))
              .filter(unit => unit.week === week.week && (skill === "All" || unit.skill === skill) && (exam === "All" || unit.exam === exam || unit.exam === "Both"));
            if (!units.length) return null;
            return <section key={week.week} className="py-6">
              <p className="text-sm font-medium text-primary">Week {week.week}</p>
              <h3 className="mt-1 font-display text-lg font-semibold">{week.title}</h3>
              <p className="mt-2 mb-4 text-sm text-muted-foreground">{week.goal}</p>
              <div className="divide-y rounded-xl border bg-card p-1">
                {units.map(unit => <Link key={unit.lessonNumber} to={`/courses/exam-prep-six-week/${unit.lessonNumber}?tab=activity`}
                  state={{ from: "/courses/category/exam-prep" }} className="group flex items-center gap-3 rounded-lg px-2 py-3 min-h-11 transition-colors hover:bg-muted/50">
                  <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-medium tabular-nums ${completed.has(unit.lessonNumber) ? "bg-primary/10 text-primary" : "border text-muted-foreground"}`}>{completed.has(unit.lessonNumber) ? <CheckCircle2 className="h-5 w-5" /> : unit.lessonNumber}</span>
                  <div className="flex-1 min-w-0"><p className="text-sm font-medium group-hover:text-primary">{unit.title}</p><p className="mt-1 text-xs text-muted-foreground">{unit.exam} · {unit.skill}</p></div>
                  <ArrowRight className="h-4 w-4 shrink-0 text-muted-foreground group-hover:text-primary rtl:rotate-180" />
                </Link>)}
              </div>
            </section>;
          })}
        </div>
        <div className="border-t py-6">
          <h3 className="font-display font-semibold">More exam lessons</h3>
          <p className="mt-2 text-sm text-muted-foreground">30 extra lessons with strategies and model answers for IELTS, TOEFL and Cambridge exams.</p>
          <Link to="/courses/exam-prep" className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-primary underline underline-offset-4 min-h-11">
            Open IELTS, TOEFL & Cambridge lessons <ArrowRight className="h-4 w-4 shrink-0" />
          </Link>
        </div>
        <div className="border-t pt-6 pb-4">
          <h3 className="font-display font-semibold">Official formats & full-length practice</h3>
          <div className="mt-3 space-y-3">{examPrepSources.map(source => <a key={source.url} href={source.url} target="_blank" rel="noopener noreferrer" className="flex gap-2 items-center text-sm text-primary underline underline-offset-4">{source.name}<ArrowRight className="h-4 w-4 shrink-0" /></a>)}</div>
          <p className="mt-4 text-xs leading-6 text-muted-foreground">TOEFL coverage follows the format introduced in January 2026. Always check the provider’s latest instructions before booking. Listening uses synthetic rehearsal audio here; use official recordings for full-length practice. Writing and speaking need teacher feedback.</p>
        </div>
      </div>
    </section>
  );
}