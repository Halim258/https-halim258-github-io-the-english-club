import { useEffect, useMemo, useState } from "react";
import { Clock, GraduationCap, Wallet, CalendarCheck } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

const fmt = (sec: number) => {
  if (!sec) return "0 min";
  const h = Math.floor(sec / 3600), m = Math.round((sec % 3600) / 60);
  return h ? `${h} h ${m} min` : `${Math.max(1, m)} min`;
};
const d = (s?: string | null) => (s ? new Date(s).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }) : "—");
const card = "rounded-2xl border bg-card shadow-sm overflow-hidden";
const header = "font-serif text-sm font-bold text-foreground flex items-center gap-2 px-4 pt-3 pb-2 border-b border-border/60 bg-muted/20";

export default function StudentProgressExtras({ userId }: { userId: string }) {
  const [study, setStudy] = useState<{ study_date: string; seconds: number }[]>([]);
  const [placement, setPlacement] = useState<any[]>([]);
  const [levelTests, setLevelTests] = useState<any[]>([]);
  const [packages, setPackages] = useState<any[]>([]);
  const [bookings, setBookings] = useState<any[]>([]);
  const [receipts, setReceipts] = useState<any[]>([]);
  const [student, setStudent] = useState<any>(null);

  useEffect(() => {
    const since = new Date(Date.now() - 84 * 864e5).toISOString().slice(0, 10);
    (async () => {
      const [s, p, l, pk, bk, rc, st] = await Promise.all([
        supabase.from("study_time").select("study_date, seconds").eq("user_id", userId).gte("study_date", since),
        supabase.from("placement_test_results").select("cefr_level, score, total_questions, created_at").eq("user_id", userId).order("created_at", { ascending: false }),
        supabase.from("level_assessment_results").select("level_id, score, total_questions, passed, teacher_reviewed, teacher_note, completed_at").eq("user_id", userId).order("completed_at", { ascending: false }),
        supabase.from("tutor_packages").select("id, classes_total, classes_used, price, status, payment_method, created_at").eq("student_id", userId).order("created_at", { ascending: false }),
        supabase.from("lesson_bookings").select("id, status, mode, attended_at, created_at").eq("student_id", userId),
        supabase.from("school_receipts").select("receipt_number, item_label, paid_fees, remaining_fees, status, created_at, period_month").eq("user_id", userId).order("created_at", { ascending: false }).limit(20),
        supabase.from("school_students").select("name, status, access_expires_at, school_group_id, school_groups(name, level, days)").eq("user_id", userId).maybeSingle(),
      ]);
      setStudy((s.data as any[]) || []); setPlacement(p.data || []); setLevelTests(l.data || []);
      setPackages(pk.data || []); setBookings(bk.data || []); setReceipts(rc.data || []); setStudent(st.data);
    })();
  }, [userId]);

  const weeks = useMemo(() => {
    const b = Array.from({ length: 12 }, () => 0);
    const start = new Date(); start.setHours(0, 0, 0, 0); start.setDate(start.getDate() - ((start.getDay() + 6) % 7));
    study.forEach((r) => {
      const x = new Date(r.study_date + "T00:00:00"); x.setDate(x.getDate() - ((x.getDay() + 6) % 7));
      const idx = 11 - Math.round((start.getTime() - x.getTime()) / (7 * 864e5));
      if (idx >= 0 && idx < 12) b[idx] += r.seconds || 0;
    });
    return { b, max: Math.max(1, ...b), total: b.reduce((a, c) => a + c, 0), days: study.filter((r) => r.seconds > 0).length };
  }, [study]);

  const attended = bookings.filter((b) => b.status === "attended" || b.attended_at).length;
  const cancelled = bookings.filter((b) => b.status === "cancelled").length;
  const expires = student?.access_expires_at ? new Date(student.access_expires_at) : null;
  const paidUp = expires && expires > new Date();
  const totalPaid = receipts.filter((r) => r.status !== "faulty").reduce((a, r) => a + Number(r.paid_fees || 0), 0);

  return (
    <>
      <div className={card}>
        <div className="flex items-center justify-between px-4 pt-3 pb-2 border-b border-border/60 bg-muted/20 flex-wrap gap-2">
          <h2 className={header.replace("px-4 pt-3 pb-2 border-b border-border/60 bg-muted/20", "")}><Clock className="h-4 w-4 text-primary" /> Weekly study time</h2>
          <span className="text-[11px] text-muted-foreground">{fmt(weeks.total)} · {weeks.days} active days · last 12 weeks</span>
        </div>
        <div className="flex items-end gap-1.5 h-28 p-4">
          {weeks.b.map((v, i) => (
            <div key={i} className="flex-1 flex flex-col items-center justify-end gap-1 h-full" title={fmt(v)}>
              <span className="text-[9px] tabular-nums text-muted-foreground">{v ? Math.round(v / 60) + "m" : ""}</span>
              <div className={`w-full rounded-t ${i === 11 ? "bg-primary" : v ? "bg-primary/50" : "bg-muted"}`} style={{ height: `${Math.max(2, (v / weeks.max) * 100)}%` }} />
            </div>
          ))}
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <div className={card}>
          <h2 className={header}><GraduationCap className="h-4 w-4 text-primary" /> Test & level history</h2>
          <div className="p-4">
          {placement.length === 0 && levelTests.length === 0 ? <p className="text-sm text-muted-foreground">No tests taken yet.</p> : (
            <ul className="space-y-2 text-sm">
              {placement.map((t, i) => (
                <li key={"p" + i} className="flex justify-between gap-2 border-b border-border/40 pb-2 last:border-0">
                  <span>Placement test · <b>{t.cefr_level}</b> <span className="text-muted-foreground text-xs">({t.score}/{t.total_questions})</span></span>
                  <span className="text-xs text-muted-foreground">{d(t.created_at)}</span>
                </li>
              ))}
              {levelTests.map((t, i) => (
                <li key={"l" + i} className="border-b border-border/40 pb-2 last:border-0">
                  <div className="flex justify-between gap-2">
                    <span>{t.level_id.toUpperCase()} level test · <b className={t.passed ? "text-emerald-600" : "text-destructive"}>{t.passed ? "Passed" : "Not passed"}</b> <span className="text-muted-foreground text-xs">({t.score}/{t.total_questions})</span></span>
                    <span className="text-xs text-muted-foreground">{d(t.completed_at)}</span>
                  </div>
                  <p className="text-[11px] text-muted-foreground">{t.teacher_reviewed ? `Reviewed by teacher${t.teacher_note ? ": " + t.teacher_note : ""}` : "Waiting for teacher review"}</p>
                </li>
              ))}
            </ul>
          )}
          </div>
        </div>

        <div className={card}>
          <h2 className={header}><Wallet className="h-4 w-4 text-primary" /> Classes & payments</h2>
          <div className="p-4">
          <div className="grid grid-cols-2 gap-2 text-xs mb-3">
            <div className="rounded-lg bg-muted/40 p-2.5"><p className="text-[10px] uppercase tracking-wide text-muted-foreground">Group</p><p className="font-serif font-bold text-foreground">{student?.school_groups?.name || student?.school_groups?.level || "No group"}</p></div>
            <div className="rounded-lg bg-muted/40 p-2.5"><p className="text-[10px] uppercase tracking-wide text-muted-foreground">Website access</p><p className={`font-serif font-bold ${paidUp ? "text-emerald-600" : "text-destructive"}`}>{expires ? (paidUp ? `Until ${d(student.access_expires_at)}` : `Ended ${d(student.access_expires_at)}`) : "Not set"}</p></div>
            <div className="rounded-lg bg-muted/40 p-2.5"><p className="text-[10px] uppercase tracking-wide text-muted-foreground flex items-center gap-1"><CalendarCheck className="h-3 w-3" /> Tutor classes</p><p className="font-serif font-bold text-foreground">{attended} attended · {cancelled} cancelled</p></div>
            <div className="rounded-lg bg-muted/40 p-2.5"><p className="text-[10px] uppercase tracking-wide text-muted-foreground">Total paid (receipts)</p><p className="font-serif font-bold text-foreground">{totalPaid.toLocaleString()} EGP</p></div>
          </div>
          {packages.map((p) => (
            <p key={p.id} className="text-xs border-t border-border/40 py-1.5 flex justify-between"><span>Tutor package · {p.classes_used}/{p.classes_total} used · {p.status}</span><span className="text-muted-foreground">{Number(p.price).toLocaleString()} EGP</span></p>
          ))}
          {receipts.slice(0, 6).map((r) => (
            <p key={r.receipt_number} className="text-xs border-t border-border/40 py-1.5 flex justify-between gap-2"><span>#{r.receipt_number} · {r.item_label || "Receipt"}{Number(r.remaining_fees) > 0 ? ` · ${r.remaining_fees} left` : ""}</span><span className="text-muted-foreground">{Number(r.paid_fees || 0).toLocaleString()} EGP · {d(r.created_at)}</span></p>
          ))}
          {packages.length === 0 && receipts.length === 0 && <p className="text-xs text-muted-foreground">No payments recorded.</p>}
          </div>
        </div>
      </div>
    </>
  );
}
