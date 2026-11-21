import { useState, useEffect, useMemo } from "react";
import { Download, Search, BarChart3, BookOpen, Trophy, Flame, ArrowRight, Users, Activity, MoonStar, Star } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { supabase } from "@/integrations/supabase/client";

interface StudentReport {
  userId: string;
  name: string;
  totalLessons: number;
  totalXp: number;
  currentStreak: number;
  longestStreak: number;
  badges: number;
  lastActive: string | null;
  daysAgo: number | null;
}

type Status = "all" | "active" | "slipping" | "inactive" | "never";
type SortKey = "xp" | "lessons" | "recent" | "streak" | "name";

const PAGE = 30;

/** Fetch every row past the 1000-row API cap. */
async function fetchAll<T>(build: (from: number, to: number) => PromiseLike<{ data: T[] | null; error: unknown }>) {
  const out: T[] = [];
  for (let from = 0; ; from += 1000) {
    const { data, error } = await build(from, from + 999);
    if (error || !data) break;
    out.push(...data);
    if (data.length < 1000) break;
  }
  return out;
}

function statusOf(r: StudentReport): Exclude<Status, "all"> {
  if (r.daysAgo === null) return "never";
  if (r.daysAgo <= 7) return "active";
  if (r.daysAgo <= 30) return "slipping";
  return "inactive";
}

const STATUS_META: Record<Exclude<Status, "all">, { label: string; cls: string }> = {
  active: { label: "Active", cls: "bg-primary/10 text-primary border-primary/30" },
  slipping: { label: "Slipping", cls: "bg-accent/15 text-accent-foreground border-accent/40" },
  inactive: { label: "Inactive", cls: "bg-destructive/10 text-destructive border-destructive/30" },
  never: { label: "Not started", cls: "bg-muted text-muted-foreground border-border" },
};

function relative(days: number | null) {
  if (days === null) return "Never";
  if (days <= 0) return "Today";
  if (days === 1) return "Yesterday";
  if (days < 30) return `${days} days ago`;
  const m = Math.round(days / 30);
  return `${m} month${m > 1 ? "s" : ""} ago`;
}

export default function AdminStudentReports() {
  const [reports, setReports] = useState<StudentReport[]>([]);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState<Status>("all");
  const [sort, setSort] = useState<SortKey>("xp");
  const [shown, setShown] = useState(PAGE);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const [profiles, progress, xp, achievements] = await Promise.all([
        fetchAll<{ id: string; full_name: string | null }>((a, b) => supabase.from("profiles").select("id, full_name").range(a, b)),
        fetchAll<{ user_id: string }>((a, b) => supabase.from("lesson_progress").select("user_id").eq("completed", true).range(a, b)),
        fetchAll<{ user_id: string; total_xp: number; current_streak: number; longest_streak: number; last_activity_date: string | null }>((a, b) =>
          supabase.from("user_xp").select("user_id, total_xp, current_streak, longest_streak, last_activity_date").range(a, b)),
        fetchAll<{ user_id: string }>((a, b) => supabase.from("achievements").select("user_id").range(a, b)),
      ]);
      const profileMap = new Map(profiles.map(p => [p.id, p]));
      const count = (rows: { user_id: string }[]) => {
        const m = new Map<string, number>();
        rows.forEach(r => m.set(r.user_id, (m.get(r.user_id) || 0) + 1));
        return m;
      };
      const lessons = count(progress), badges = count(achievements);
      const today = new Date(); today.setHours(0, 0, 0, 0);
      setReports(xp.map(x => {
        const last = x.last_activity_date;
        const daysAgo = last ? Math.round((today.getTime() - new Date(last + "T00:00:00").getTime()) / 86400000) : null;
        return {
          userId: x.user_id,
          name: profileMap.get(x.user_id)?.full_name?.trim() || "Unknown",
          totalLessons: lessons.get(x.user_id) || 0,
          totalXp: x.total_xp,
          currentStreak: daysAgo !== null && daysAgo <= 1 ? x.current_streak : 0,
          longestStreak: x.longest_streak,
          badges: badges.get(x.user_id) || 0,
          lastActive: last,
          daysAgo,
        };
      }));
      setLoading(false);
    }
    load();
  }, []);

  const stats = useMemo(() => {
    const s = { total: reports.length, active: 0, slipping: 0, inactive: 0, never: 0, lessons: 0 };
    reports.forEach(r => { s[statusOf(r)]++; s.lessons += r.totalLessons; });
    return s;
  }, [reports]);

  const ranked = useMemo(() => {
    const byXp = [...reports].sort((a, b) => b.totalXp - a.totalXp);
    return new Map(byXp.map((r, i) => [r.userId, i + 1]));
  }, [reports]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = reports.filter(r => (!q || r.name.toLowerCase().includes(q)) && (status === "all" || statusOf(r) === status));
    const cmp: Record<SortKey, (a: StudentReport, b: StudentReport) => number> = {
      xp: (a, b) => b.totalXp - a.totalXp,
      lessons: (a, b) => b.totalLessons - a.totalLessons,
      recent: (a, b) => (a.daysAgo ?? 1e9) - (b.daysAgo ?? 1e9),
      streak: (a, b) => b.currentStreak - a.currentStreak || b.longestStreak - a.longestStreak,
      name: (a, b) => a.name.localeCompare(b.name),
    };
    return list.sort(cmp[sort]);
  }, [reports, search, status, sort]);

  useEffect(() => setShown(PAGE), [search, status, sort]);

  function exportCSV() {
    const headers = ["Rank", "Name", "Status", "Lessons", "XP", "Streak", "Longest Streak", "Badges", "Last Active"];
    const rows = filtered.map(r => [ranked.get(r.userId) || "", r.name, STATUS_META[statusOf(r)].label, r.totalLessons, r.totalXp, r.currentStreak, r.longestStreak, r.badges, r.lastActive || "N/A"]);
    const csvCell = (value: string | number) => {
      const text = String(value);
      const safe = /^[\s\u0000-\u001f]*[=+\-@]/.test(text) ? `'${text}` : text;
      return `"${safe.replace(/"/g, '""')}"`;
    };
    const csv = [headers, ...rows].map(r => r.map(csvCell).join(",")).join("\r\n");
    const url = URL.createObjectURL(new Blob(["\ufeff" + csv], { type: "text/csv;charset=utf-8" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = `student-reports-${new Date().toISOString().split("T")[0]}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  const statCards: { key: Status; label: string; value: number; icon: typeof Users }[] = [
    { key: "all", label: "Students", value: stats.total, icon: Users },
    { key: "active", label: "Active (7 days)", value: stats.active, icon: Activity },
    { key: "slipping", label: "Slipping (8–30 days)", value: stats.slipping, icon: Flame },
    { key: "inactive", label: "Inactive (30+ days)", value: stats.inactive, icon: MoonStar },
    { key: "never", label: "Not started", value: stats.never, icon: Star },
  ];

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h2 className="text-lg font-bold font-display flex items-center gap-2">
            <BarChart3 className="h-5 w-5 text-primary" /> Student Performance Reports
          </h2>
          <p className="text-xs text-muted-foreground">{stats.lessons.toLocaleString()} lessons completed in total. Tap a card to filter.</p>
        </div>
        <Button variant="outline" size="sm" onClick={exportCSV} className="rounded-full min-h-[44px]">
          <Download className="h-4 w-4 mr-1.5" /> Export CSV ({filtered.length})
        </Button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
        {statCards.map(c => (
          <button
            key={c.key}
            onClick={() => setStatus(c.key)}
            aria-pressed={status === c.key}
            className={`rounded-xl border p-3 text-left transition-colors min-h-[44px] ${status === c.key ? "border-primary bg-primary/5" : "bg-card hover:bg-muted/40"}`}
          >
            <c.icon className="h-4 w-4 text-primary mb-1" />
            <p className="text-xl font-bold leading-none">{c.value}</p>
            <p className="text-[11px] text-muted-foreground mt-1">{c.label}</p>
          </button>
        ))}
      </div>

      <div className="flex flex-col sm:flex-row gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search students..." value={search} onChange={e => setSearch(e.target.value)} className="pl-9 rounded-full min-h-[44px]" />
        </div>
        <select
          aria-label="Sort students"
          value={sort}
          onChange={e => setSort(e.target.value as SortKey)}
          className="rounded-full border bg-background px-4 min-h-[44px] text-sm"
        >
          <option value="xp">Sort: Most XP</option>
          <option value="lessons">Sort: Most lessons</option>
          <option value="recent">Sort: Recently active</option>
          <option value="streak">Sort: Current streak</option>
          <option value="name">Sort: Name A–Z</option>
        </select>
      </div>

      {loading ? (
        <div className="space-y-2">{Array.from({ length: 4 }).map((_, i) => <div key={i} className="h-24 rounded-xl bg-muted/40 animate-pulse" />)}</div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-10 text-muted-foreground text-sm">No students match these filters.</div>
      ) : (
        <div className="space-y-2">
          {filtered.slice(0, shown).map(r => {
            const st = STATUS_META[statusOf(r)];
            const rank = ranked.get(r.userId) || 0;
            return (
              <div key={r.userId} className="rounded-xl border bg-card p-4 shadow-soft">
                <div className="flex items-center justify-between mb-3 gap-2">
                  <div className="flex items-center gap-3 min-w-0">
                    <span className={`h-9 w-9 shrink-0 rounded-full grid place-items-center text-xs font-bold ${rank <= 3 && r.totalXp > 0 ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}>
                      #{rank}
                    </span>
                    <div className="min-w-0">
                      <p className="font-semibold text-sm truncate">{r.name}</p>
                      <div className="flex items-center gap-1.5 flex-wrap mt-0.5">
                        <span className={`text-[10px] px-1.5 py-0.5 rounded-full border ${st.cls}`}>{st.label}</span>
                        <span className="text-[11px] text-muted-foreground" title={r.lastActive || undefined}>Last active: {relative(r.daysAgo)}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="text-sm font-bold text-primary">{r.totalXp.toLocaleString()} XP</span>
                    <Link to={`/admin/students/${r.userId}/progress`} className="text-xs text-primary hover:underline flex items-center gap-1 rounded-full border border-primary/30 px-3 min-h-[44px]">
                      Details <ArrowRight className="h-3 w-3" />
                    </Link>
                  </div>
                </div>
                <div className="grid grid-cols-4 gap-2 text-center text-[10px]">
                  {[
                    { icon: BookOpen, v: r.totalLessons, l: "Lessons" },
                    { icon: Flame, v: `${r.currentStreak}d`, l: "Streak" },
                    { icon: Activity, v: `${r.longestStreak}d`, l: "Best" },
                    { icon: Trophy, v: r.badges, l: "Badges" },
                  ].map(s => (
                    <div key={s.l} className="rounded-lg bg-muted/30 p-2">
                      <s.icon className="h-3.5 w-3.5 mx-auto mb-0.5 text-primary" />
                      <p className="font-bold text-sm">{s.v}</p>
                      <p className="text-muted-foreground">{s.l}</p>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
          {shown < filtered.length && (
            <Button variant="outline" className="w-full rounded-full min-h-[44px]" onClick={() => setShown(s => s + PAGE)}>
              Show more ({filtered.length - shown} left)
            </Button>
          )}
        </div>
      )}
    </div>
  );
}
