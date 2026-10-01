import { useEffect, useMemo, useState } from "react";
import { CalendarDays, ChevronLeft, ChevronRight, Clock, Download, Users2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { createClient } from "@supabase/supabase-js";
import type { Database } from "@/integrations/supabase/types";
import {
  buildGroupEntries,
  ClubEvent,
  formatScheduleTime,
  monthKey,
  ScheduleEntry,
  ScheduleGroup,
} from "@/lib/club-schedule";

const INITIAL_MONTH = new Date(2026, 9, 1);
const publicScheduleClient = createClient<Database>(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY,
  { auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false } },
);

export default function Schedule() {
  const [month, setMonth] = useState(INITIAL_MONTH);
  const [events, setEvents] = useState<ClubEvent[]>([]);
  const [groups, setGroups] = useState<ScheduleGroup[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    const load = async () => {
      setLoading(true);
      const year = month.getFullYear();
      const index = month.getMonth();
      const first = `${monthKey(year, index)}-01`;
      const next = new Date(year, index + 1, 1);
      const nextFirst = `${monthKey(next.getFullYear(), next.getMonth())}-01`;
      const [eventResult, groupResult] = await Promise.all([
        publicScheduleClient.from("club_events").select("*").gte("event_date", first).lt("event_date", nextFirst).order("event_date").order("start_time"),
        publicScheduleClient.from("schedule_group_feed").select("group_id, name, level, days, start_time, end_time"),
      ]);
      if (!active) return;
      setEvents((eventResult.data as ClubEvent[] | null) || []);
      setGroups((groupResult.data as ScheduleGroup[] | null) || []);
      setLoading(false);
    };
    load();
    return () => { active = false; };
  }, [month]);

  const entries = useMemo(() => {
    const special: ScheduleEntry[] = events.map((event) => ({
      id: event.id,
      date: event.event_date,
      titleEn: event.title_en,
      titleAr: event.title_ar,
      descriptionEn: event.description_en,
      descriptionAr: event.description_ar,
      startTime: event.start_time,
      endTime: event.end_time,
      kind: "event",
    }));
    return [...special, ...buildGroupEntries(groups, month.getFullYear(), month.getMonth())]
      .sort((a, b) => a.date.localeCompare(b.date) || (a.startTime || "99:99").localeCompare(b.startTime || "99:99"));
  }, [events, groups, month]);

  const monthEn = month.toLocaleDateString("en-GB", { month: "long", year: "numeric" });
  const monthAr = month.toLocaleDateString("ar-EG", { month: "long", year: "numeric" });

  return (
    <div className="schedule-page mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-10">
      <div className="schedule-toolbar mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Button variant="outline" size="icon" onClick={() => setMonth(new Date(month.getFullYear(), month.getMonth() - 1, 1))} aria-label="Previous month"><ChevronLeft /></Button>
          <Button variant="outline" onClick={() => setMonth(INITIAL_MONTH)}>October 2026</Button>
          <Button variant="outline" size="icon" onClick={() => setMonth(new Date(month.getFullYear(), month.getMonth() + 1, 1))} aria-label="Next month"><ChevronRight /></Button>
        </div>
        <Button variant="editorial" onClick={() => window.print()}><Download /> Save / Print</Button>
      </div>

      <section className="schedule-poster overflow-hidden border border-foreground bg-card shadow-elevated">
        <header className="border-b border-foreground bg-secondary px-5 py-7 text-secondary-foreground sm:px-9 sm:py-9">
          <div className="flex items-start justify-between gap-6">
            <div>
              <p className="font-editorial-mono text-[10px] font-semibold uppercase tracking-[0.2em] opacity-75">The English Club · Alexandria</p>
              <h1 className="mt-2 text-3xl sm:text-5xl">{monthEn}</h1>
              <p className="mt-2 text-sm opacity-75">Monthly programme · Learn, play, meet</p>
            </div>
            <div dir="rtl" className="text-right">
              <p className="text-sm opacity-75">ذا إنجلش كلوب · الإسكندرية</p>
              <p className="mt-2 text-2xl font-bold sm:text-4xl">{monthAr}</p>
              <p className="mt-2 text-sm opacity-75">برنامج الشهر · نتعلم ونلعب ونتعرف</p>
            </div>
          </div>
        </header>

        <div className="border-b border-border bg-muted/60 px-5 py-3 sm:px-9">
          <div className="flex flex-wrap gap-x-5 gap-y-2 text-xs font-semibold">
            <span className="flex items-center gap-2"><span className="h-2.5 w-2.5 bg-primary" /> Club event · فعالية</span>
            <span className="flex items-center gap-2"><span className="h-2.5 w-2.5 bg-secondary" /> Group class · حصة مجموعة</span>
          </div>
        </div>

        <div className="divide-y divide-border">
          {loading ? (
            <div className="p-12 text-center text-muted-foreground">Loading the month…</div>
          ) : entries.length === 0 ? (
            <div className="p-12 text-center">
              <CalendarDays className="mx-auto mb-3 h-8 w-8 text-muted-foreground" />
              <p className="font-semibold">No events have been added for this month.</p>
              <p dir="rtl" className="mt-1 text-sm text-muted-foreground">لم تتم إضافة فعاليات لهذا الشهر.</p>
            </div>
          ) : entries.map((entry) => {
            const date = new Date(`${entry.date}T12:00:00`);
            return (
              <article key={entry.id} className="grid grid-cols-[4.25rem_minmax(0,1fr)] sm:grid-cols-[7rem_minmax(0,1fr)_minmax(0,1fr)]">
                <div className={`flex flex-col items-center justify-center border-r border-border px-2 py-5 ${entry.kind === "event" ? "bg-primary text-primary-foreground" : "bg-secondary text-secondary-foreground"}`}>
                  <span className="font-editorial-mono text-[10px] font-semibold uppercase">{date.toLocaleDateString("en-GB", { weekday: "short" })}</span>
                  <strong className="font-display text-3xl leading-none sm:text-4xl">{date.getDate()}</strong>
                  <span className="mt-1 text-[10px] font-semibold uppercase">{date.toLocaleDateString("en-GB", { month: "short" })}</span>
                </div>
                <div className="px-4 py-4 sm:px-6 sm:py-5">
                  <div className="mb-2 flex flex-wrap items-center gap-2 text-[11px] font-semibold uppercase text-primary">
                    {entry.kind === "group" ? <Users2 className="h-3.5 w-3.5" /> : <CalendarDays className="h-3.5 w-3.5" />}
                    <span>{entry.kind === "group" ? "Group class" : "Club event"}</span>
                    <span className="flex items-center gap-1 text-foreground"><Clock className="h-3.5 w-3.5" /> {formatScheduleTime(entry.startTime, entry.endTime)}</span>
                  </div>
                  <h2 className="text-lg leading-snug sm:text-xl">{entry.titleEn}</h2>
                  {entry.descriptionEn && <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground">{entry.descriptionEn}</p>}
                </div>
                <div dir="rtl" className="col-span-2 border-t border-border px-4 py-4 text-right sm:col-span-1 sm:border-l sm:border-t-0 sm:px-6 sm:py-5">
                  <p className="mb-2 text-[11px] font-semibold text-primary">{date.toLocaleDateString("ar-EG", { weekday: "long", day: "numeric", month: "long" })} · {entry.startTime ? formatScheduleTime(entry.startTime, entry.endTime) : "الموعد يعلن قريبًا"}</p>
                  <h2 className="text-lg leading-snug sm:text-xl">{entry.titleAr}</h2>
                  {entry.descriptionAr && <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{entry.descriptionAr}</p>}
                </div>
              </article>
            );
          })}
        </div>
        <footer className="flex flex-wrap items-center justify-between gap-2 border-t border-foreground bg-background px-5 py-4 text-xs sm:px-9">
          <strong>The English Club Alexandria</strong>
          <span dir="rtl" className="text-muted-foreground">نلتقي لنتعلم ونستمتع معًا</span>
        </footer>
      </section>
    </div>
  );
}