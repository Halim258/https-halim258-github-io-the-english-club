import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Loader2, Search, Clock, BookOpen, Flame, Star } from "lucide-react";
import { Input } from "@/components/ui/input";
import { supabase } from "@/integrations/supabase/client";
import { courseLabel } from "@/lib/study-time";

interface Props {
  profiles: any[];
  testResults: any[];
}

type Stats = {
  seconds30: number;
  activeDays30: number;
  lessonsDone: number;
  xp: number;
  streak: number;
  lastActive: string | null;
  courses: Map<string, { seconds: number; lessons: number }>;
};

const CEFR = /^(A1|A2|B1|B2|C1|C2)/i;

async function fetchAll<T>(build: (from: number, to: number) => any): Promise<T[]> {
  const out: T[] = [];
  for (let from = 0; from < 50000; from += 1000) {
    const { data, error } = await build(from, from + 999);
    if (error || !data) break;
    out.push(...data);
    if (data.length < 1000) break;
  }
  return out;
}

function fmt(sec: number) {
  if (sec < 60) return sec > 0 ? "<1 min" : "0 min";
  const h = Math.floor(sec / 3600);
  const m = Math.round((sec % 3600) / 60);
  return h ? `${h} h ${m} min` : `${m} min`;
}

function participation(s?: Stats): { label: string; cls: string } {
  if (!s || (s.seconds30 === 0 && s.lessonsDone === 0)) return { label: "Not active", cls: "bg-muted text-muted-foreground" };
  if (s.activeDays30 >= 8 || s.seconds30 >= 5 * 3600) return { label: "Very active", cls: "bg-primary text-primary-foreground" };
  if (s.activeDays30 >= 3 || s.seconds30 >= 3600) return { label: "Active", cls: "bg-secondary text-secondary-foreground" };
  return { label: "A little", cls: "bg-accent text-accent-foreground" };
}

export default function AdminOnlineUsers({ profiles, testResults }: Props) {
  const [stats, setStats] = useState<Map<string, Stats>>(new Map());
  const [loading, setLoading] = useState(true);
  const [q, setQ] = useState("");
  const [sort, setSort] = useState<"active" | "recent" | "name">("active");

  useEffect(() => {
    let cancelled = false;
    (async () => {
      setLoading(true);
      const since = new Date(Date.now() - 30 * 864e5).toISOString().slice(0, 10);
      const [study, courseTime, lessons, xp] = await Promise.all([
        fetchAll<any>((a, b) => supabase.from("study_time").select("user_id, study_date, seconds").gte("study_date", since).range(a, b)),
        fetchAll<any>((a, b) => supabase.from("course_study_time").select("user_id, level_id, seconds").range(a, b)),
        fetchAll<any>((a, b) => supabase.from("lesson_progress").select("user_id, level_id").eq("completed", true).range(a, b)),
        fetchAll<any>((a, b) => supabase.from("user_xp").select("user_id, total_xp, current_streak, last_activity_date").range(a, b)),
      ]);
      const m = new Map<string, Stats>();
      const get = (id: string) => {
        let s = m.get(id);
        if (!s) { s = { seconds30: 0, activeDays30: 0, lessonsDone: 0, xp: 0, streak: 0, lastActive: null, courses: new Map() }; m.set(id, s); }
        return s;
      };
      for (const r of study) {
        const s = get(r.user_id);
        s.seconds30 += r.seconds || 0;
        if ((r.seconds || 0) > 0) s.activeDays30 += 1;
        if (!s.lastActive || r.study_date > s.lastActive) s.lastActive = r.study_date;
      }
      for (const r of courseTime) {
        const c = get(r.user_id).courses;
        const e = c.get(r.level_id) || { seconds: 0, lessons: 0 };
        e.seconds += r.seconds || 0; c.set(r.level_id, e);
      }
      for (const r of lessons) {
        const s = get(r.user_id);
        s.lessonsDone += 1;
        const e = s.courses.get(r.level_id) || { seconds: 0, lessons: 0 };
        e.lessons += 1; s.courses.set(r.level_id, e);
      }
      for (const r of xp) {
        const s = get(r.user_id);
        s.xp = r.total_xp || 0; s.streak = r.current_streak || 0;
        if (r.last_activity_date && (!s.lastActive || r.last_activity_date > s.lastActive)) s.lastActive = r.last_activity_date;
      }
      if (!cancelled) { setStats(m); setLoading(false); }
    })();
    return () => { cancelled = true; };
  }, []);

  const rows = useMemo(() => {
    const term = q.trim().toLowerCase();
    const list = profiles
      .filter((p) => !term || (p.full_name || "").toLowerCase().includes(term) || (p.phone || "").includes(term))
      .map((p) => {
        const s = stats.get(p.id);
        const test = testResults.find((t: any) => t.user_id === p.id);
        const courses = s ? [...s.courses.entries()].sort((a, b) => b[1].seconds - a[1].seconds || b[1].lessons - a[1].lessons) : [];
        let level: string | null = test?.cefr_level || null;
        let levelSource = test ? "Placement test" : "";
        if (!level) {
          const cefr = courses.find(([id]) => CEFR.test(id));
          if (cefr) { level = cefr[0].match(CEFR)![1].toUpperCase(); levelSource = "Course studied"; }
        }
        return { p, s, courses, level, levelSource };
      });
    if (sort === "active") list.sort((a, b) => (b.s?.seconds30 || 0) - (a.s?.seconds30 || 0) || (b.s?.lessonsDone || 0) - (a.s?.lessonsDone || 0));
    if (sort === "recent") list.sort((a, b) => (b.s?.lastActive || "").localeCompare(a.s?.lastActive || ""));
    if (sort === "name") list.sort((a, b) => (a.p.full_name || "").localeCompare(b.p.full_name || ""));
    return list;
  }, [profiles, testResults, stats, q, sort]);

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row gap-3 sm:items-center">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search by name or phone" className="pl-9" />
        </div>
        <div className="flex gap-1 rounded-lg border p-1 text-xs">
          {([["active", "Most active"], ["recent", "Last active"], ["name", "Name"]] as const).map(([k, l]) => (
            <button key={k} onClick={() => setSort(k)} className={`px-3 py-1.5 rounded-md min-h-[36px] ${sort === k ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-muted"}`}>{l}</button>
          ))}
        </div>
      </div>
      <p className="text-xs text-muted-foreground">{rows.length} users · participation is based on the last 30 days</p>

      {loading ? (
        <div className="flex justify-center py-16"><Loader2 className="h-6 w-6 animate-spin text-primary" /></div>
      ) : (
        <div className="grid gap-3">
          {rows.slice(0, 200).map(({ p, s, courses, level, levelSource }) => {
            const part = participation(s);
            return (
              <Link key={p.id} to={`/admin/students/${p.id}/progress`} className="block rounded-xl border bg-card p-4 shadow-soft hover:border-primary/40 transition-colors">
                <div className="flex flex-wrap items-start gap-3">
                  <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-sm font-bold text-primary shrink-0">
                    {(p.full_name || "?")[0].toUpperCase()}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-semibold truncate">{p.full_name || "Unnamed"}</span>
                      <span className={`text-[11px] font-semibold rounded-full px-2 py-0.5 ${part.cls}`}>{part.label}</span>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Joined {new Date(p.created_at).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}
                      {s?.lastActive && ` · last active ${new Date(s.lastActive).toLocaleDateString("en-GB", { day: "numeric", month: "short" })}`}
                    </p>
                  </div>
                  <div className="text-right">
                    <span className="inline-block text-sm font-bold rounded-md px-2.5 py-1 bg-secondary text-secondary-foreground">{level || "—"}</span>
                    <p className="text-[10px] text-muted-foreground mt-0.5">{level ? levelSource : "No level yet"}</p>
                  </div>
                </div>

                <div className="mt-3 grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                  <span className="flex items-center gap-1.5"><Clock className="h-3.5 w-3.5 text-primary" />{fmt(s?.seconds30 || 0)} <span className="text-muted-foreground">· {s?.activeDays30 || 0} days</span></span>
                  <span className="flex items-center gap-1.5"><BookOpen className="h-3.5 w-3.5 text-primary" />{s?.lessonsDone || 0} {(s?.lessonsDone || 0) === 1 ? "lesson" : "lessons"} done</span>
                  <span className="flex items-center gap-1.5"><Star className="h-3.5 w-3.5 text-primary" />{s?.xp || 0} XP</span>
                  <span className="flex items-center gap-1.5"><Flame className="h-3.5 w-3.5 text-primary" />{s?.streak || 0}-day streak</span>
                </div>

                <div className="mt-3 flex flex-wrap gap-1.5">
                  {courses.length === 0 ? (
                    <span className="text-xs text-muted-foreground">No courses started</span>
                  ) : (
                    <>
                      {courses.slice(0, 4).map(([id, c]) => (
                        <span key={id} className="text-[11px] rounded-full border px-2 py-0.5">
                          {courseLabel(id)}
                          <span className="text-muted-foreground"> · {c.lessons ? `${c.lessons} ${c.lessons === 1 ? "lesson" : "lessons"}` : fmt(c.seconds)}</span>
                        </span>
                      ))}
                      {courses.length > 4 && <span className="text-[11px] text-primary">+{courses.length - 4} more</span>}
                    </>
                  )}
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
