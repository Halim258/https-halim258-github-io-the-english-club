import { useCallback, useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "sonner";
import { ChevronLeft, ChevronRight, CheckCircle2, XCircle, Video, MapPin } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tutor, TutorPackage, fmtSlot } from "@/lib/tutors";

type Booking = { id: string; slot_id: string; teacher_id: string; mode: string; status: string; meeting_link: string | null; package_id: string | null };
type Item = Booking & { start: Date };

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const dayKey = (d: Date) => `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;
const statusStyle: Record<string, string> = {
  attended: "bg-primary text-primary-foreground",
  cancelled: "bg-muted text-muted-foreground line-through",
  confirmed: "bg-accent text-accent-foreground",
  pending: "border border-dashed border-foreground/40 bg-card text-foreground",
};
const statusLabel: Record<string, string> = { attended: "Attended", cancelled: "Cancelled", confirmed: "Booked", pending: "Waiting" };

export default function MyClasses() {
  const { user } = useAuth();
  const [items, setItems] = useState<Item[]>([]);
  const [packages, setPackages] = useState<TutorPackage[]>([]);
  const [tutors, setTutors] = useState<Tutor[]>([]);
  const [month, setMonth] = useState(() => { const d = new Date(); return new Date(d.getFullYear(), d.getMonth(), 1); });
  const [day, setDay] = useState<string | null>(null);
  const [busy, setBusy] = useState<string | null>(null);

  const load = useCallback(async () => {
    if (!user) return;
    const [b, p, t] = await Promise.all([
      supabase.from("lesson_bookings" as never).select("*").eq("student_id", user.id),
      supabase.from("tutor_packages" as never).select("*").eq("student_id", user.id).order("created_at", { ascending: false }),
      supabase.rpc("get_tutors" as never),
    ]);
    const bookings = (b.data as Booking[]) || [];
    const ids = bookings.map((x) => x.slot_id);
    const s = ids.length ? await supabase.from("tutor_slots" as never).select("id,start_at").in("id", ids) : { data: [] };
    const starts = new Map(((s.data as { id: string; start_at: string }[]) || []).map((x) => [x.id, new Date(x.start_at)]));
    setItems(bookings.filter((x) => starts.has(x.slot_id)).map((x) => ({ ...x, start: starts.get(x.slot_id)! })).sort((a, c) => +a.start - +c.start));
    setPackages((p.data as TutorPackage[]) || []);
    setTutors((t.data as Tutor[]) || []);
  }, [user]);
  useEffect(() => { load(); }, [load]);

  const name = (id: string) => tutors.find((t) => t.id === id)?.full_name || "Tutor";
  const byDay = useMemo(() => {
    const m = new Map<string, Item[]>();
    items.forEach((i) => { const k = dayKey(i.start); m.set(k, [...(m.get(k) || []), i]); });
    return m;
  }, [items]);

  const cells = useMemo(() => {
    const first = (month.getDay() + 6) % 7;
    const days = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate();
    return [...Array(first).fill(null), ...Array.from({ length: days }, (_, i) => new Date(month.getFullYear(), month.getMonth(), i + 1))];
  }, [month]);

  const mark = async (i: Item, status: "attended" | "cancelled") => {
    if (status === "cancelled" && !confirm("Cancel this class? It goes back into your package.")) return;
    setBusy(i.id);
    const { error } = await supabase.rpc("mark_my_class" as never, { _booking_id: i.id, _status: status } as never);
    setBusy(null);
    if (error) return toast.error(error.message);
    toast.success(status === "attended" ? "Marked as attended" : "Class cancelled — it's back in your package");
    load();
  };

  const shown = day ? byDay.get(day) || [] : items.filter((i) => i.start.getMonth() === month.getMonth() && i.start.getFullYear() === month.getFullYear());
  const today = dayKey(new Date());
  const now = Date.now();

  return (
    <div className="container max-w-5xl py-8 space-y-8">
      <header className="space-y-1">
        <h1 className="font-serif text-3xl md:text-4xl font-bold text-foreground">My class calendar</h1>
        <p className="text-muted-foreground">Your 8-class package dates. Mark each class as attended, or cancel before it starts.</p>
      </header>

      <section className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {packages.length === 0 && (
          <div className="rounded-lg border border-border bg-card p-5 sm:col-span-2 lg:col-span-3 space-y-3">
            <p className="text-muted-foreground">You don't have a package yet.</p>
            <Button asChild><Link to="/book-tutor">Choose a tutor</Link></Button>
          </div>
        )}
        {packages.map((p) => {
          const mine = items.filter((i) => i.package_id === p.id);
          const attended = mine.filter((i) => i.status === "attended").length;
          const upcoming = mine.filter((i) => i.status === "confirmed").length;
          return (
            <article key={p.id} className="rounded-lg border border-border bg-card p-4 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <p className="font-serif text-lg font-bold text-foreground">{name(p.teacher_id)}</p>
                <Badge variant={p.status === "confirmed" ? "default" : p.status === "cancelled" ? "destructive" : "secondary"}>{p.status === "pending" ? "Payment check" : p.status}</Badge>
              </div>
              <div className="flex gap-1" aria-label={`${attended} of ${p.classes_total} attended`}>
                {Array.from({ length: p.classes_total }, (_, i) => (
                  <span key={i} className={`h-2.5 flex-1 rounded-full ${i < attended ? "bg-primary" : i < attended + upcoming ? "bg-accent" : "bg-muted"}`} />
                ))}
              </div>
              <p className="text-sm text-muted-foreground">{attended} attended · {upcoming} booked · {p.classes_total - p.classes_used} left to book</p>
            </article>
          );
        })}
      </section>

      <section className="rounded-lg border border-border bg-card p-4 space-y-3">
        <div className="flex items-center justify-between">
          <Button variant="ghost" size="icon" aria-label="Previous month" onClick={() => { setDay(null); setMonth(new Date(month.getFullYear(), month.getMonth() - 1, 1)); }}><ChevronLeft className="h-5 w-5" /></Button>
          <h2 className="font-serif text-xl font-bold">{month.toLocaleDateString("en-GB", { month: "long", year: "numeric" })}</h2>
          <Button variant="ghost" size="icon" aria-label="Next month" onClick={() => { setDay(null); setMonth(new Date(month.getFullYear(), month.getMonth() + 1, 1)); }}><ChevronRight className="h-5 w-5" /></Button>
        </div>
        <div className="grid grid-cols-7 gap-1 text-center text-xs text-muted-foreground">{DAYS.map((d) => <div key={d}>{d}</div>)}</div>
        <div className="grid grid-cols-7 gap-1">
          {cells.map((d, i) => {
            if (!d) return <div key={i} />;
            const k = dayKey(d); const list = byDay.get(k) || [];
            return (
              <button key={i} type="button" onClick={() => setDay(day === k ? null : k)}
                className={`min-h-16 rounded-md border p-1 text-left align-top transition-colors ${day === k ? "border-primary ring-2 ring-primary/30" : "border-border"} ${k === today ? "bg-primary/10 font-bold" : ""}`}>
                <span className="text-xs font-semibold">{d.getDate()}</span>
                <div className="mt-1 space-y-0.5">
                  {list.map((c) => <span key={c.id} className={`block truncate rounded px-1 text-[10px] ${statusStyle[c.status]}`}>{c.start.toLocaleTimeString("en-GB", { hour: "numeric", minute: "2-digit" })}</span>)}
                </div>
              </button>
            );
          })}
        </div>
        <div className="flex flex-wrap gap-3 text-xs text-muted-foreground">
          {Object.keys(statusLabel).map((s) => <span key={s} className="flex items-center gap-1"><span className={`h-3 w-3 rounded ${statusStyle[s]}`} />{statusLabel[s]}</span>)}
        </div>
      </section>

      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="font-serif text-2xl font-bold">{day ? "Classes on this day" : "Classes this month"}</h2>
          {day && <Button variant="ghost" onClick={() => setDay(null)}>Show whole month</Button>}
        </div>
        {shown.length === 0 && <p className="rounded-lg border border-border bg-card p-5 text-muted-foreground">No classes here. <Link to="/book-tutor#free-times" className="underline">Book a class</Link></p>}
        {shown.map((i) => {
          const started = +i.start <= now;
          const open = i.status === "confirmed" || i.status === "pending";
          return (
            <div key={i.id} className="rounded-lg border border-border bg-card p-4 flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="font-semibold text-foreground">{fmtSlot(i.start.toISOString())} · {name(i.teacher_id)}</p>
                <p className="text-sm text-muted-foreground flex items-center gap-1">{i.mode === "online" ? <><Video className="h-4 w-4" />Online</> : <><MapPin className="h-4 w-4" />At the club</>}</p>
                {i.meeting_link && open && <a href={i.meeting_link} target="_blank" rel="noreferrer" className="text-sm text-primary underline">Join video call</a>}
              </div>
              <div className="flex items-center gap-2">
                <span className={`rounded px-2 py-0.5 text-xs ${statusStyle[i.status]}`}>{statusLabel[i.status]}</span>
                {open && started && <Button size="sm" disabled={busy === i.id} onClick={() => mark(i, "attended")}><CheckCircle2 className="h-4 w-4 mr-1" />Attended</Button>}
                {open && !started && <Button size="sm" variant="outline" disabled={busy === i.id} onClick={() => mark(i, "cancelled")}><XCircle className="h-4 w-4 mr-1" />Cancel</Button>}
              </div>
            </div>
          );
        })}
      </section>
    </div>
  );
}
