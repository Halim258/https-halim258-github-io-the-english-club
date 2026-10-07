import { csvRow } from "@/lib/csv";
import { useEffect, useMemo, useState } from "react";
import { useParams, Link } from "react-router-dom";
import {
  ArrowLeft, Download, FileText, Loader2, BookOpen, Trophy, Flame,
  Target, Calendar, CheckCircle2, XCircle, Award, TrendingUp
} from "lucide-react";
import jsPDF from "jspdf";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { useToast } from "@/hooks/use-toast";
import StudentProgressExtras from "@/components/admin/StudentProgressExtras";
import ActivityFeed, { useActivityFeed } from "@/components/progress/ActivityFeed";

interface LessonRow {
  id: string;
  level_id: string;
  lesson_number: number;
  completed: boolean;
  score: number | null;
  completed_at: string | null;
  created_at: string;
}

interface XPRow {
  total_xp: number;
  current_streak: number;
  longest_streak: number;
  last_activity_date: string | null;
}

interface Profile {
  id: string;
  full_name: string | null;
  avatar_url: string | null;
}

const LEVEL_LABELS: Record<string, string> = {
  reading: "Reading", a1: "A1", a2: "A2", b1: "B1", b2: "B2",
  c1: "C1", c2: "C2", conversation: "Conversation", business: "Business",
  kids: "Kids", healthcare: "Healthcare",
};
const levelLabel = (id: string) => LEVEL_LABELS[id] || id.toUpperCase();

export default function AdminStudentProgress() {
  const { userId = "" } = useParams();
  const { toast } = useToast();
  const [loading, setLoading] = useState(true);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [email, setEmail] = useState<string | null>(null);
  const [xp, setXp] = useState<XPRow | null>(null);
  const [lessons, setLessons] = useState<LessonRow[]>([]);
  const [badges, setBadges] = useState<{ badge_key: string; earned_at: string }[]>([]);
  const [slides, setSlides] = useState<{ lesson_key: string; reached: number; total: number; updated_at: string }[]>([]);
  const { items: activity, loading: activityLoading } = useActivityFeed(userId, 100);

  useEffect(() => {
    if (!userId) return;
    (async () => {
      setLoading(true);
      const [{ data: p }, { data: sign }, { data: x }, { data: lp }, { data: ach }, { data: sp }] = await Promise.all([
        supabase.from("profiles").select("id, full_name, avatar_url").eq("id", userId).maybeSingle(),
        supabase.rpc("get_recent_signups", { _limit: 500 }),
        supabase.from("user_xp").select("total_xp, current_streak, longest_streak, last_activity_date").eq("user_id", userId).maybeSingle(),
        supabase.from("lesson_progress").select("*").eq("user_id", userId).order("completed_at", { ascending: false }),
        supabase.from("achievements").select("badge_key, earned_at").eq("user_id", userId).order("earned_at", { ascending: false }),
        supabase.rpc("get_student_slide_progress", { _user_id: userId }),
      ]);
      setProfile(p as Profile | null);
      const match = (sign as any[] | null)?.find(s => s.id === userId);
      setEmail(match?.email ?? null);
      setXp((x as XPRow | null) ?? { total_xp: 0, current_streak: 0, longest_streak: 0, last_activity_date: null });
      setLessons((lp as LessonRow[]) || []);
      setBadges((ach as any[]) || []);
      setSlides((sp as any[]) || []);
      setLoading(false);
    })();
  }, [userId]);

  const stats = useMemo(() => {
    const completed = lessons.filter(l => l.completed);
    const scored = completed.filter(l => typeof l.score === "number");
    const avg = scored.length
      ? Math.round(scored.reduce((s, l) => s + (l.score || 0), 0) / scored.length)
      : 0;
    const perfect = scored.filter(l => (l.score || 0) >= 100).length;
    return {
      totalCompleted: completed.length,
      totalAttempted: lessons.length,
      avgScore: avg,
      perfect,
    };
  }, [lessons]);

  const byLevel = useMemo(() => {
    const groups = new Map<string, LessonRow[]>();
    lessons.forEach(l => {
      const arr = groups.get(l.level_id) || [];
      arr.push(l);
      groups.set(l.level_id, arr);
    });
    return Array.from(groups.entries())
      .map(([level, rows]) => {
        const done = rows.filter(r => r.completed);
        const scored = done.filter(r => typeof r.score === "number");
        const avg = scored.length ? Math.round(scored.reduce((s, r) => s + (r.score || 0), 0) / scored.length) : 0;
        return {
          level,
          total: rows.length,
          completed: done.length,
          avgAccuracy: avg,
          rows: rows.sort((a, b) => a.lesson_number - b.lesson_number),
        };
      })
      .sort((a, b) => a.level.localeCompare(b.level));
  }, [lessons]);

  // 12-week completion cadence — one bar per ISO week, most recent on the right.
  const weeklyCadence = useMemo(() => {
    const WEEKS = 12;
    const buckets = Array.from({ length: WEEKS }, () => 0);
    const now = new Date();
    const startOfWeek = (d: Date) => {
      const x = new Date(d);
      const day = (x.getDay() + 6) % 7; // Monday = 0
      x.setDate(x.getDate() - day);
      x.setHours(0, 0, 0, 0);
      return x;
    };
    const thisWeekStart = startOfWeek(now).getTime();
    lessons.forEach((l) => {
      if (!l.completed || !l.completed_at) return;
      const t = new Date(l.completed_at).getTime();
      const weeksAgo = Math.floor((thisWeekStart - startOfWeek(new Date(t)).getTime()) / (7 * 86400000));
      if (weeksAgo >= 0 && weeksAgo < WEEKS) buckets[WEEKS - 1 - weeksAgo] += 1;
    });
    const max = Math.max(1, ...buckets);
    return { buckets, max };
  }, [lessons]);

  const displayName = profile?.full_name || email || "Student";

  const downloadCSV = () => {
    const headers = ["Course", "Lesson #", "Completed", "Score (%)", "Completed at", "Started at"];
    const rows = lessons.map(l => [
      levelLabel(l.level_id),
      l.lesson_number,
      l.completed ? "Yes" : "No",
      l.score ?? "",
      l.completed_at ? new Date(l.completed_at).toISOString() : "",
      new Date(l.created_at).toISOString(),
    ]);
    const csv = [
      csvRow(["Student progress report", displayName]),
      csvRow(["Generated", new Date().toISOString()]),
      csvRow(["Total XP", xp?.total_xp ?? 0]),
      csvRow(["Lessons completed", stats.totalCompleted]),
      csvRow(["Average accuracy", `${stats.avgScore}%`]),
      "",
      csvRow(headers),
      ...rows.map(r => csvRow(r)),
    ].join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `progress-${displayName.replace(/\s+/g, "_")}-${new Date().toISOString().split("T")[0]}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const downloadPDF = () => {
    try {
      const doc = new jsPDF({ unit: "pt", format: "a4" });
      const margin = 40;
      let y = margin;

      doc.setFontSize(20); doc.setFont("helvetica", "bold");
      doc.text("Student Progress Report", margin, y); y += 26;

      doc.setFontSize(11); doc.setFont("helvetica", "normal");
      doc.text(`Student: ${displayName}`, margin, y); y += 16;
      if (email) { doc.text(`Email: ${email}`, margin, y); y += 16; }
      doc.text(`Generated: ${new Date().toLocaleString()}`, margin, y); y += 22;

      doc.setFont("helvetica", "bold"); doc.text("Summary", margin, y); y += 16;
      doc.setFont("helvetica", "normal");
      const summary = [
        `Total XP: ${xp?.total_xp ?? 0}`,
        `Current streak: ${xp?.current_streak ?? 0} days`,
        `Longest streak: ${xp?.longest_streak ?? 0} days`,
        `Lessons completed: ${stats.totalCompleted}`,
        `Average exercise accuracy: ${stats.avgScore}%`,
        `Perfect scores: ${stats.perfect}`,
        `Badges earned: ${badges.length}`,
        `Last active: ${xp?.last_activity_date ?? "Never"}`,
      ];
      summary.forEach(line => { doc.text(line, margin, y); y += 14; });
      y += 8;

      byLevel.forEach(group => {
        if (y > 750) { doc.addPage(); y = margin; }
        doc.setFont("helvetica", "bold");
        doc.text(`${levelLabel(group.level)}  —  ${group.completed}/${group.total} lessons, ${group.avgAccuracy}% avg`, margin, y);
        y += 14;
        doc.setFont("helvetica", "normal"); doc.setFontSize(10);
        group.rows.forEach(r => {
          if (y > 800) { doc.addPage(); y = margin; }
          const status = r.completed ? "✓" : "•";
          const score = typeof r.score === "number" ? ` — ${r.score}%` : "";
          const when = r.completed_at ? ` (${new Date(r.completed_at).toLocaleDateString()})` : "";
          doc.text(`  ${status} Lesson ${r.lesson_number}${score}${when}`, margin, y);
          y += 12;
        });
        doc.setFontSize(11);
        y += 8;
      });

      doc.save(`progress-${displayName.replace(/\s+/g, "_")}-${new Date().toISOString().split("T")[0]}.pdf`);
    } catch (e: any) {
      toast({ title: "PDF export failed", description: e.message, variant: "destructive" });
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  const kpis = [
    { icon: BookOpen, label: "Lessons completed", value: stats.totalCompleted, color: "text-blue-500" },
    { icon: Target, label: "Avg accuracy", value: `${stats.avgScore}%`, color: "text-emerald-500" },
    { icon: Trophy, label: "Total XP", value: (xp?.total_xp ?? 0).toLocaleString(), color: "text-amber-500" },
    { icon: Flame, label: "Current streak", value: `${xp?.current_streak ?? 0}d`, color: "text-orange-500" },
  ];

  return (
    <div className="max-w-6xl mx-auto p-4 sm:p-6 space-y-6">
      <div className="flex items-center justify-between gap-3 flex-wrap">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="sm" asChild>
            <Link to="/admin?tab=reports"><ArrowLeft className="h-4 w-4 mr-1" /> Back to reports</Link>
          </Button>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={downloadCSV}>
            <Download className="h-4 w-4 mr-1.5" /> CSV
          </Button>
          <Button size="sm" onClick={downloadPDF}>
            <FileText className="h-4 w-4 mr-1.5" /> PDF report
          </Button>
        </div>
      </div>

      <div className="rounded-2xl border bg-card p-5 shadow-sm">
        <div className="flex items-center gap-4">
          {profile?.avatar_url ? (
            <img src={profile.avatar_url} alt="" className="h-16 w-16 rounded-full object-cover ring-1 ring-border" />
          ) : (
            <div className="h-16 w-16 rounded-full bg-primary/10 text-primary flex items-center justify-center font-serif font-bold text-xl">
              {(displayName).slice(0, 2).toUpperCase()}
            </div>
          )}
          <div className="min-w-0">
            <p className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground font-medium">Student progress</p>
            <h1 className="text-xl font-serif font-bold truncate text-foreground">{displayName}</h1>
            {email && <p className="text-sm text-muted-foreground truncate">{email}</p>}
            <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
              <Calendar className="h-3 w-3" /> Last active: {xp?.last_activity_date || "Never"}
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {kpis.map(k => (
          <div key={k.label} className="rounded-xl border bg-card p-4 shadow-sm">
            <k.icon className="h-4 w-4 mb-2 text-primary" />
            <p className="font-serif text-2xl font-bold text-foreground leading-tight">{k.value}</p>
            <p className="text-[10px] uppercase tracking-wide text-muted-foreground font-medium mt-0.5">{k.label}</p>
          </div>
        ))}
      </div>

      <div className="rounded-2xl border bg-card shadow-sm overflow-hidden">
        <div className="flex items-center justify-between px-4 pt-3 pb-2 border-b border-border/60 bg-muted/20">
          <h2 className="font-serif text-sm font-bold text-foreground flex items-center gap-2">
            <TrendingUp className="h-4 w-4 text-primary" /> Weekly cadence
          </h2>
          <span className="text-[11px] text-muted-foreground">Lessons completed · last 12 weeks</span>
        </div>
        <div className="flex items-end gap-1.5 h-24 p-4">
          {weeklyCadence.buckets.map((v, i) => {
            const h = Math.max(2, Math.round((v / weeklyCadence.max) * 100));
            const isCurrent = i === weeklyCadence.buckets.length - 1;
            return (
              <div key={i} className="flex-1 flex flex-col items-center justify-end gap-1" title={`${v} lesson${v === 1 ? "" : "s"}`}>
                <span className={`text-[9px] tabular-nums ${v > 0 ? "text-foreground" : "text-muted-foreground/40"}`}>{v || ""}</span>
                <div
                  className={`w-full rounded-t ${isCurrent ? "bg-primary" : v > 0 ? "bg-primary/50" : "bg-muted"}`}
                  style={{ height: `${h}%` }}
                />
              </div>
            );
          })}
        </div>
      </div>

      <StudentProgressExtras userId={userId} />

      {badges.length > 0 && (
        <div className="rounded-2xl border bg-card shadow-sm overflow-hidden">
          <h2 className="font-serif text-sm font-bold text-foreground px-4 pt-3 pb-2 border-b border-border/60 bg-muted/20 flex items-center gap-2">
            <Award className="h-4 w-4 text-accent" /> Badges ({badges.length})
          </h2>
          <div className="flex flex-wrap gap-2 p-4">
            {badges.map(b => (
              <span key={b.badge_key} className="rounded-full bg-accent/15 text-accent text-xs px-3 py-1 font-medium">
                {b.badge_key.replace(/_/g, " ")}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Lessons started but not finished — from slide-level auto-save */}
      {(() => {
        const completedKeys = new Set(
          lessons.filter(l => l.completed).map(l => `${l.level_id}-${l.lesson_number}`)
        );
        const started = slides.filter(
          r => r.total > 0 && r.reached + 1 < r.total && !completedKeys.has(r.lesson_key)
        );
        if (started.length === 0) return null;
        return (
          <div className="rounded-2xl border bg-card shadow-sm overflow-hidden">
            <div className="flex items-center justify-between px-4 pt-3 pb-2 border-b border-border/60 bg-muted/20 gap-3 flex-wrap">
              <h2 className="font-serif text-sm font-bold text-foreground flex items-center gap-2">
                <BookOpen className="h-4 w-4 text-primary" /> Currently in progress
              </h2>
              <span className="text-[11px] text-muted-foreground">{started.length} lesson(s) started, not finished</span>
            </div>
            <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3 p-4">
              {started.map(r => {
                const dash = r.lesson_key.lastIndexOf("-");
                const level = r.lesson_key.slice(0, dash);
                const num = r.lesson_key.slice(dash + 1);
                const pct = Math.min(100, Math.round(((r.reached + 1) / Math.max(1, r.total)) * 100));
                return (
                  <div key={r.lesson_key} className="rounded-xl border bg-muted/20 p-3">
                    <div className="flex items-center justify-between mb-1.5 gap-2">
                      <span className="text-xs font-semibold truncate">
                        {levelLabel(level)} · Lesson {num}
                      </span>
                      <span className="text-[11px] font-semibold text-primary">{pct}%</span>
                    </div>
                    <Progress value={pct} className="h-1.5" />
                    <div className="mt-1.5 flex items-center justify-between text-[10px] text-muted-foreground">
                      <span>Slide {r.reached + 1} of {r.total}</span>
                      <span>{new Date(r.updated_at).toLocaleDateString()}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        );
      })()}

      <ActivityFeed items={activity} loading={activityLoading} title="What this student has done so far" />

      <div className="space-y-4">
        <h2 className="font-serif text-lg font-bold text-foreground flex items-center gap-2">
          <BookOpen className="h-5 w-5 text-primary" /> Lesson-by-lesson progress
        </h2>
        {byLevel.length === 0 ? (
          <div className="rounded-xl border bg-card p-10 text-center text-sm text-muted-foreground">
            This student hasn't started any lessons yet.
          </div>
        ) : (
          byLevel.map(group => (
            <div key={group.level} className="rounded-2xl border bg-card shadow-sm overflow-hidden">
              <div className="flex items-center justify-between gap-3 px-4 pt-3 pb-2 border-b border-border/60 bg-muted/20 flex-wrap">
                <div>
                  <h3 className="font-serif font-bold text-foreground">{levelLabel(group.level)}</h3>
                  <p className="text-xs text-muted-foreground">
                    {group.completed}/{group.total} lessons · avg accuracy {group.avgAccuracy}% · reached lesson {Math.max(...group.rows.map(r => r.lesson_number))}
                  </p>
                </div>
                <div className="w-40">
                  <Progress value={group.total ? (group.completed / group.total) * 100 : 0} className="h-2" />
                </div>
              </div>
              <div className="overflow-x-auto p-4 pt-3">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="text-left text-xs text-muted-foreground border-b">
                      <th className="py-2 pr-3 font-medium">Lesson</th>
                      <th className="py-2 pr-3 font-medium">Status</th>
                      <th className="py-2 pr-3 font-medium">Exercise accuracy</th>
                      <th className="py-2 pr-3 font-medium">Completed</th>
                    </tr>
                  </thead>
                  <tbody>
                    {group.rows.map(r => (
                      <tr key={r.id} className="border-b last:border-0">
                        <td className="py-2 pr-3 font-medium">Lesson {r.lesson_number}</td>
                        <td className="py-2 pr-3">
                          {r.completed ? (
                            <span className="inline-flex items-center gap-1 text-emerald-600 text-xs">
                              <CheckCircle2 className="h-3.5 w-3.5" /> Completed
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 text-muted-foreground text-xs">
                              <XCircle className="h-3.5 w-3.5" /> In progress
                            </span>
                          )}
                        </td>
                        <td className="py-2 pr-3">
                          {typeof r.score === "number" ? (
                            <div className="flex items-center gap-2">
                              <span className={`font-semibold ${r.score >= 80 ? "text-emerald-600" : r.score >= 50 ? "text-amber-600" : "text-red-600"}`}>
                                {r.score}%
                              </span>
                              <div className="w-24 h-1.5 bg-muted rounded-full overflow-hidden">
                                <div className={`h-full ${r.score >= 80 ? "bg-emerald-500" : r.score >= 50 ? "bg-amber-500" : "bg-red-500"}`} style={{ width: `${r.score}%` }} />
                              </div>
                            </div>
                          ) : (
                            <span className="text-muted-foreground text-xs">—</span>
                          )}
                        </td>
                        <td className="py-2 pr-3 text-xs text-muted-foreground">
                          {r.completed_at ? new Date(r.completed_at).toLocaleDateString() : "—"}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}