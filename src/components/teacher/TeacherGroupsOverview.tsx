import { useEffect, useMemo, useState } from "react";
import { Loader2, Search, Users, Award, ClipboardCheck } from "lucide-react";
import { Input } from "@/components/ui/input";
import { supabase } from "@/integrations/supabase/client";

type Student = { user_id: string; student_name: string; group_id: string; group_level: string | null; group_days: string | null; status: string; lessons_completed: number; avg_accuracy: number; last_activity_date: string | null };
type Assessment = { id: string; user_id: string; level_id: string; score: number; total_questions: number; passed: boolean; teacher_score: number | null; completed_at: string };

const pct = (a: Assessment) => (a.total_questions ? Math.round((a.score / a.total_questions) * 100) : 0);
const kind = (id: string) => (id.endsWith("-exam1") ? "m1" : id.endsWith("-exam2") ? "m2" : id.endsWith("-final") ? "final" : null);
const label = (v: string | null) => v || "Group";

function Cell({ a, final }: { a?: Assessment; final?: boolean }) {
  if (!a) return <span className="text-muted-foreground">—</span>;
  const p = pct(a);
  return (
    <span className="whitespace-nowrap">
      <b className={a.passed ? "text-foreground" : "text-destructive"}>{p}%</b>
      {final && <span className="ms-1 text-xs text-muted-foreground">· Teacher {a.teacher_score != null ? `${a.teacher_score}%` : "pending"}</span>}
    </span>
  );
}

export default function TeacherGroupsOverview() {
  const [students, setStudents] = useState<Student[]>([]);
  const [assessments, setAssessments] = useState<Assessment[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    void (async () => {
      const [s, a] = await Promise.all([supabase.rpc("get_teacher_students_progress"), supabase.rpc("get_teacher_level_assessments")]);
      setStudents((s.data as Student[]) || []);
      setAssessments((a.data as Assessment[]) || []);
      setLoading(false);
    })();
  }, []);

  // Latest attempt per student per exam type
  const latest = useMemo(() => {
    const m: Record<string, Record<string, Assessment>> = {};
    for (const a of assessments) {
      const k = kind(a.level_id);
      if (!k) continue;
      const cur = (m[a.user_id] ||= {})[k];
      if (!cur || new Date(a.completed_at) > new Date(cur.completed_at)) m[a.user_id][k] = a;
    }
    return m;
  }, [assessments]);

  const groups = useMemo(() => {
    const term = search.trim().toLowerCase();
    const g: Record<string, { title: string; days: string | null; list: Student[] }> = {};
    for (const s of students) {
      if (term && !s.student_name.toLowerCase().includes(term)) continue;
      (g[s.group_id] ||= { title: label(s.group_level), days: s.group_days, list: [] }).list.push(s);
    }
    return Object.entries(g);
  }, [students, search]);

  if (loading) return <div className="flex justify-center py-16"><Loader2 className="h-7 w-7 animate-spin text-primary" /></div>;

  const certified = Object.values(latest).filter((x) => x.final?.passed && (x.final.teacher_score ?? 0) >= 60).length;
  const waiting = Object.values(latest).filter((x) => x.final?.passed && x.final.teacher_score == null).length;

  return (
    <div className="space-y-6">
      <div className="grid gap-3 sm:grid-cols-3">
        <div className="rounded-xl border bg-card p-4"><p className="flex items-center gap-1.5 text-sm text-muted-foreground"><Users className="h-3.5 w-3.5" />Students in my groups</p><p className="mt-1 text-2xl font-semibold tabular-nums">{students.length}</p></div>
        <div className="rounded-xl border bg-card p-4"><p className="flex items-center gap-1.5 text-sm text-muted-foreground"><ClipboardCheck className="h-3.5 w-3.5" />Finals waiting for my grade</p><p className="mt-1 text-2xl font-semibold tabular-nums">{waiting}</p></div>
        <div className="rounded-xl border bg-card p-4"><p className="flex items-center gap-1.5 text-sm text-muted-foreground"><Award className="h-3.5 w-3.5" />Certified students</p><p className="mt-1 text-2xl font-semibold tabular-nums">{certified}</p></div>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h2 className="text-base font-semibold">My groups & exam scores</h2>
        <div className="relative w-full sm:w-64"><Search className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" /><Input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search students" className="min-h-10 ps-9" /></div>
      </div>

      {groups.length === 0 ? <div className="rounded-xl border bg-card p-10 text-center text-sm text-muted-foreground">No students assigned to your groups yet.</div> :
        groups.map(([id, g]) => (
          <section key={id} className="overflow-hidden rounded-xl border bg-card">
            <div className="flex items-center justify-between gap-3 border-b px-4 py-3">
              <div><h3 className="text-base font-semibold">{g.title}</h3>{g.days && <p className="text-xs text-muted-foreground">{g.days}</p>}</div>
              <span className="text-sm text-muted-foreground">{g.list.length} student{g.list.length === 1 ? "" : "s"}</span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="text-start text-sm text-muted-foreground">
                  <tr className="border-b"><th className="px-4 py-2 text-start font-medium">Student</th><th className="px-4 py-2 text-start font-medium">Lessons</th><th className="px-4 py-2 text-start font-medium">Accuracy</th><th className="px-4 py-2 text-start font-medium">Month 1</th><th className="px-4 py-2 text-start font-medium">Month 2</th><th className="px-4 py-2 text-start font-medium">Final (online · teacher)</th><th className="px-4 py-2 text-start font-medium">Last active</th></tr>
                </thead>
                <tbody>
                  {g.list.map((s) => {
                    const ex = latest[s.user_id] || {};
                    return (
                      <tr key={s.user_id} className="border-b last:border-0">
                        <td className="px-4 py-2.5 font-medium">{s.student_name}<span className="block text-xs font-normal text-muted-foreground">{s.status}</span></td>
                        <td className="px-4 py-2.5">{s.lessons_completed}</td>
                        <td className="px-4 py-2.5">{s.avg_accuracy}%</td>
                        <td className="px-4 py-2.5"><Cell a={ex.m1} /></td>
                        <td className="px-4 py-2.5"><Cell a={ex.m2} /></td>
                        <td className="px-4 py-2.5"><Cell a={ex.final} final /></td>
                        <td className="px-4 py-2.5 text-muted-foreground">{s.last_activity_date || "Never"}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </section>
        ))}
    </div>
  );
}
