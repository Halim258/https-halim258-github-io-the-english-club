import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Loader2, TrendingUp } from "lucide-react";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { courseLabel } from "@/lib/study-time";
import { supabase } from "@/integrations/supabase/client";

const fmt = (sec: number) => { if (!sec) return "0 min"; const h = Math.floor(sec / 3600), m = Math.round((sec % 3600) / 60); return h ? `${h} h ${m} min` : `${Math.max(1, m)} min`; };
const d = (s?: string | null) => (s ? new Date(s).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }) : "—");

export default function StudentRecordSheet({ studentId, onClose }: { studentId: string | null; onClose: () => void }) {
  const [s, setS] = useState<any>(null);
  const [receipts, setReceipts] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [study, setStudy] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!studentId) return;
    let cancelled = false;
    setLoading(true); setS(null); setReceipts([]); setStudy(null); setError(null);
    (async () => {
      try {
      const { data: st, error: studentError } = await supabase.from("school_students").select("*, school_groups(name, level, days, start_time)").eq("id", studentId).maybeSingle();
      if (studentError) throw studentError;
      if (!st) throw new Error("Student record not found.");
      const filter = [`student_record_id.eq.${studentId}`, st?.user_id && `user_id.eq.${st.user_id}`, st?.student_id_legacy && `student_id_legacy.eq.${st.student_id_legacy}`].filter(Boolean).join(",");
      const rc = [];
      for (let offset = 0; ; offset += 500) {
        const { data, error: receiptError } = await supabase.from("school_receipts").select("id, receipt_number, item_label, paid_fees, fees, remaining_fees, status, created_at, given_by_name").or(filter).order("created_at", { ascending: false }).order("id").range(offset, offset + 499);
        if (receiptError) throw receiptError;
        if (cancelled) return;
        rc.push(...(data || []));
        if (!data || data.length < 500) break;
      }
      if (st?.user_id) {
        const uid = st.user_id;
        const since = new Date(Date.now() - 30 * 864e5).toISOString().slice(0, 10);
        const [t, ct, lp, xp, pt, la, bk] = await Promise.all([
          supabase.from("study_time").select("study_date, seconds").eq("user_id", uid),
          supabase.from("course_study_time").select("level_id, seconds").eq("user_id", uid),
          supabase.from("lesson_progress").select("level_id, lesson_number, completed, score, completed_at").eq("user_id", uid),
          supabase.from("user_xp").select("total_xp, current_streak, last_activity_date").eq("user_id", uid).maybeSingle(),
          supabase.from("placement_test_results").select("cefr_level, created_at").eq("user_id", uid).order("created_at", { ascending: false }).limit(1),
          supabase.from("level_assessment_results").select("level_id, passed, score, total_questions").eq("user_id", uid),
          supabase.from("lesson_bookings").select("status, attended_at").eq("student_id", uid),
        ]);
        const all = (t.data || []) as any[];
        const courses = new Map<string, { sec: number; done: number; last: number; scores: number[] }>();
        (ct.data || []).forEach((r: any) => { const c = courses.get(r.level_id) || { sec: 0, done: 0, last: 0, scores: [] }; c.sec += r.seconds || 0; courses.set(r.level_id, c); });
        (lp.data || []).forEach((r: any) => { const c = courses.get(r.level_id) || { sec: 0, done: 0, last: 0, scores: [] }; if (r.completed) c.done++; c.last = Math.max(c.last, r.lesson_number); if (typeof r.score === "number") c.scores.push(r.score); courses.set(r.level_id, c); });
        const recent = all.filter((r) => r.study_date >= since);
        if (cancelled) return;
        setStudy({
          total: all.reduce((a, r) => a + (r.seconds || 0), 0),
          month: recent.reduce((a, r) => a + (r.seconds || 0), 0),
          days: recent.filter((r) => r.seconds > 0).length,
          lessons: (lp.data || []).filter((r: any) => r.completed).length,
          xp: xp.data?.total_xp || 0, streak: xp.data?.current_streak || 0, lastActive: xp.data?.last_activity_date,
          level: pt.data?.[0]?.cefr_level, tests: la.data || [],
          attended: (bk.data || []).filter((b: any) => b.status === "attended" || b.attended_at).length,
          courses: [...courses.entries()].sort((a, b) => b[1].sec - a[1].sec || b[1].done - a[1].done),
        });
      }
      if (cancelled) return;
      setS(st); setReceipts(rc);
      } catch (err) {
        if (!cancelled) setError(err instanceof Error ? err.message : "Could not load this student’s record and receipts. Please reopen it to try again.");
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => { cancelled = true; };
  }, [studentId]);

  const g = s?.school_groups;
  const expires = s?.access_expires_at ? new Date(s.access_expires_at) : null;
  const rows: [string, any][] = s ? [
    ["Student number", s.student_number],
    ["Phone", s.phone_number],
    ["WhatsApp", s.whatsapp],
    ["Email", s.email],
    ["Status", s.status],
    ["Group", g ? [g.name || g.level, g.days, g.start_time].filter(Boolean).join(" · ") : "No group"],
    ["Website access", expires ? (expires > new Date() ? `Until ${d(s.access_expires_at)}` : `Ended ${d(s.access_expires_at)}`) : "Not set"],
    ["Website account", s.user_id ? "Linked" : "Not linked"],
    ["Placement result", s.placement_test_result],
    ["Joined", d(s.reservation_date || s.created_at)],
    ["Birth date", s.birth_date ? d(s.birth_date) : null],
    ["Address", s.address],
    ["Heard about us", s.access_method],
    ["Preferred time", s.preferred_time],
    ["Interests", [s.preferred_activity, s.other_interests].filter(Boolean).join(", ")],
    ["Notes", s.notes],
  ] : [];
  const paid = receipts.filter((r) => r.status !== "faulty").reduce((a, r) => a + Number(r.paid_fees || 0), 0);
  const left = receipts.filter((r) => r.status !== "faulty").reduce((a, r) => a + Number(r.remaining_fees || 0), 0);

  return (
    <Sheet open={!!studentId} onOpenChange={(o) => !o && onClose()}>
      <SheetContent className="w-full sm:max-w-md overflow-y-auto bg-background">
        <SheetHeader className="pb-4 border-b bg-muted/30">
          <p className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground font-medium">Student record</p>
          <SheetTitle className="font-serif text-xl leading-tight text-foreground">{s?.name || "Student"}</SheetTitle>
          {s?.student_number && (
            <div className="flex flex-wrap gap-2 pt-1">
              <span className="rounded-full bg-primary/10 text-primary px-2.5 py-0.5 text-xs font-semibold">#{s.student_number}</span>
              {g && <span className="rounded-full bg-muted px-2.5 py-0.5 text-xs text-muted-foreground">{g.name || g.level}</span>}
              <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${s.user_id ? "bg-accent/15 text-accent" : "bg-muted text-muted-foreground"}`}>{s.user_id ? "Account linked" : "No account"}</span>
            </div>
          )}
        </SheetHeader>
        {error ? (
          <p role="alert" className="py-8 text-sm text-destructive">{error}</p>
        ) : loading || !s ? (
          <div className="flex justify-center py-16"><Loader2 className="h-6 w-6 animate-spin text-primary" /></div>
        ) : (
          <div className="mt-5 space-y-6 px-1">
            {s.user_id && (
              <Button asChild className="w-full gap-2 h-11 shadow-sm"><Link to={`/admin/students/${s.user_id}/progress`}><TrendingUp className="h-4 w-4" /> Open study progress</Link></Button>
            )}
            {study && (
              <section className="rounded-xl border bg-card shadow-sm overflow-hidden">
                <h3 className="font-serif text-sm font-bold text-foreground px-4 pt-3 pb-2 border-b border-border/60 bg-muted/20">Studying</h3>
                <div className="p-4 space-y-4">
                  <div className="grid grid-cols-2 gap-2">
                    {[["Last 30 days", `${fmt(study.month)}`, `${study.days} active day${study.days === 1 ? "" : "s"}`], ["All time", fmt(study.total), `${study.lessons} lessons done`], ["XP", study.xp.toLocaleString(), `${study.streak}-day streak`], ["Level (test)", study.level || "—", study.lastActive ? `active ${d(study.lastActive)}` : "no activity yet"]].map(([k, v, sub]) => (
                      <div key={k as string} className="rounded-lg bg-muted/40 p-2.5">
                        <p className="text-[10px] uppercase tracking-wide text-muted-foreground">{k}</p>
                        <p className="font-serif text-base font-bold text-foreground leading-tight">{v}</p>
                        <p className="text-[11px] text-muted-foreground">{sub}</p>
                      </div>
                    ))}
                  </div>
                  <p className="text-[11px] text-muted-foreground -mt-2">Tutor classes attended: <span className="font-semibold text-foreground">{study.attended}</span></p>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground mb-1.5">Courses</p>
                    {study.courses.length === 0 ? <p className="text-xs text-muted-foreground">No courses started yet.</p> : study.courses.map(([id, c]: any) => (
                      <div key={id} className="flex justify-between gap-3 py-2 border-b border-border/40 text-xs last:border-0">
                        <span className="font-semibold text-foreground">{courseLabel(id)}</span>
                        <span className="text-muted-foreground text-right">{fmt(c.sec)} · {c.done} done{c.last ? ` · lesson ${c.last}` : ""}{c.scores.length ? ` · ${Math.round(c.scores.reduce((a: number, b: number) => a + b, 0) / c.scores.length)}% avg` : ""}</span>
                      </div>
                    ))}
                  </div>
                  {study.tests.length > 0 && <p className="text-xs text-muted-foreground"><span className="font-semibold text-foreground">Level tests: </span>{study.tests.map((t: any) => `${t.level_id.toUpperCase()} ${t.passed ? "passed" : "not passed"} (${t.score}/${t.total_questions})`).join(", ")}</p>}
                </div>
              </section>
            )}
            <section>
              <h3 className="font-serif text-sm font-bold text-foreground mb-1 pb-2 border-b-2 border-primary/20">Details</h3>
              <dl>
                {rows.map(([k, v]) => (
                  <div key={k} className="flex justify-between gap-4 py-2 border-b border-border/40 text-sm">
                    <dt className="text-muted-foreground shrink-0">{k}</dt>
                    <dd className={`text-right ${v ? "font-medium text-foreground" : "text-muted-foreground/70"}`}>{v || "—"}</dd>
                  </div>
                ))}
              </dl>
            </section>
            <section>
              <h3 className="font-serif text-sm font-bold text-foreground mb-2 pb-2 border-b-2 border-primary/20">Receipts ({receipts.length}) · paid {paid.toLocaleString()} EGP{left > 0 ? ` · ${left.toLocaleString()} left` : ""}</h3>
              {receipts.length === 0 ? <p className="text-xs text-muted-foreground">No receipts.</p> : (
                <div className="space-y-2">
                  {receipts.map((r) => (
                    <div key={r.id} className={`rounded-lg border p-3 text-xs shadow-sm ${r.status === "faulty" ? "border-destructive/40 bg-destructive/5" : "bg-card"}`}>
                      <div className="flex justify-between gap-3">
                        <div>
                          <p className="font-semibold text-foreground"><span className="text-primary font-serif">#{r.receipt_number}</span> · {r.item_label || "Receipt"}{r.status === "faulty" ? <span className="text-destructive font-medium"> · faulty</span> : ""}</p>
                          <p className="text-muted-foreground mt-0.5">{d(r.created_at)}{r.given_by_name ? ` · by ${r.given_by_name}` : ""}</p>
                        </div>
                        <div className="text-right shrink-0">
                          <p className="font-serif font-bold text-foreground">{Number(r.paid_fees || 0).toLocaleString()} <span className="text-[10px] font-normal text-muted-foreground">EGP</span></p>
                          {Number(r.remaining_fees) > 0 && <p className="text-destructive font-medium mt-0.5">{r.remaining_fees} left</p>}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}
