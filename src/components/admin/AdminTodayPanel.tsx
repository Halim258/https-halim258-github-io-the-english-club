import { useMemo, useState } from "react";
import { CalendarClock, CheckCircle2, MessageCircle, Wallet, ArrowRight, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { classesOn, nextClassDay, unpaidForMonth } from "@/lib/club-today";

interface Props {
  groups: any[];
  schoolStudents: any[];
  sessions: any[];
  receipts: any[];
  onNavigate: (tab: string) => void;
}

const dayLabel = (d: Date) => d.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "short" });
const waLink = (phone: string) => {
  const digits = phone.replace(/\D/g, "");
  const intl = digits.startsWith("0") ? `2${digits}` : digits;
  return intl.length >= 10 ? `https://wa.me/${intl}` : null;
};

/** Today's classes and who hasn't paid this month: the two things the club checks every day. */
export default function AdminTodayPanel({ groups, schoolStudents, sessions, receipts, onNavigate }: Props) {
  const [showAll, setShowAll] = useState(false);
  const now = new Date();
  const today = useMemo(() => classesOn(now, groups, schoolStudents, sessions), [groups, schoolStudents, sessions]); // eslint-disable-line react-hooks/exhaustive-deps
  const next = useMemo(() => (today.length ? null : nextClassDay(now, groups)), [today.length, groups]); // eslint-disable-line react-hooks/exhaustive-deps
  const nextClasses = useMemo(() => (next ? classesOn(next, groups, schoolStudents, []) : []), [next, groups, schoolStudents]);

  const monthKey = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-01`;
  const monthName = now.toLocaleDateString("en-GB", { month: "long" });
  const unpaid = useMemo(() => unpaidForMonth(monthKey, schoolStudents, receipts, groups), [monthKey, schoolStudents, receipts, groups]);
  const inGroups = schoolStudents.filter((s) => s.school_group_id && s.status !== "revoked").length;
  const shown = showAll ? unpaid : unpaid.slice(0, 6);

  const list = today.length ? today : nextClasses;

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {/* Classes */}
      <div className="border border-border bg-card p-5 md:p-6">
        <div className="mb-4 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <CalendarClock className="h-4 w-4 text-primary" />
            <h2 className="font-display text-lg font-bold">
              {today.length ? "Classes today" : next ? `No classes today · next on ${dayLabel(next)}` : "Classes"}
            </h2>
          </div>
          <Button size="sm" variant="ghost" className="gap-1 rounded-none text-[11px]" onClick={() => onNavigate("groups")}>
            Groups <ArrowRight className="h-3 w-3" />
          </Button>
        </div>
        {list.length === 0 ? (
          <p className="text-sm text-muted-foreground">No group has its days set yet. Add days and times in Groups to see the timetable here.</p>
        ) : (
          <ul className="space-y-2.5">
            {list.map((c) => (
              <li key={c.id} className="flex items-center gap-3 border border-border p-3.5">
                <div className="w-20 shrink-0 font-display text-base font-bold tabular-nums">{c.start || "—"}</div>
                <div className="min-w-0 flex-1">
                  <p className="truncate font-semibold">{c.name}{c.level ? <span className="ml-2 text-xs font-medium text-muted-foreground">{c.level}</span> : null}</p>
                  <p className="mt-0.5 flex items-center gap-1 text-[12px] text-muted-foreground">
                    <Users className="h-3 w-3" /> {c.students} {c.students === 1 ? "student" : "students"}
                    {c.teacher ? ` · ${c.teacher}` : " · no teacher set"}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Payments for this month */}
      <div className="border border-border bg-card p-5 md:p-6">
        <div className="mb-4 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Wallet className="h-4 w-4 text-primary" />
            <h2 className="font-display text-lg font-bold">{monthName} payments</h2>
          </div>
          <Button size="sm" variant="ghost" className="gap-1 rounded-none text-[11px]" onClick={() => onNavigate("receipts")}>
            Receipts <ArrowRight className="h-3 w-3" />
          </Button>
        </div>
        <div className="mb-4">
          <div className="flex items-baseline justify-between text-sm">
            <span className="font-medium">{inGroups - unpaid.length} of {inGroups} students in groups have paid</span>
            <span className="text-[11px] text-muted-foreground">Due on the 1st</span>
          </div>
          <div className="mt-2 h-2 w-full bg-muted">
            <div className="h-2 bg-primary transition-all" style={{ width: `${inGroups ? Math.round(((inGroups - unpaid.length) / inGroups) * 100) : 0}%` }} />
          </div>
        </div>
        {unpaid.length === 0 ? (
          <div className="flex items-center gap-3 border border-emerald-500/40 bg-emerald-500/5 p-4">
            <CheckCircle2 className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
            <p className="text-sm font-medium">Everyone in a group has paid for {monthName}.</p>
          </div>
        ) : (
          <>
            <ul className="divide-y divide-border border border-border">
              {shown.map((s) => {
                const wa = s.phone ? waLink(s.phone) : null;
                return (
                  <li key={s.id} className="flex items-center gap-3 px-3.5 py-2.5">
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium">{s.name}</p>
                      <p className="text-[12px] text-muted-foreground">{s.group}</p>
                    </div>
                    {wa && (
                      <a href={wa} target="_blank" rel="noopener noreferrer" aria-label={`WhatsApp ${s.name}`}
                        className="flex h-8 w-8 shrink-0 items-center justify-center border border-border text-primary hover:bg-muted">
                        <MessageCircle className="h-4 w-4" />
                      </a>
                    )}
                  </li>
                );
              })}
            </ul>
            {unpaid.length > 6 && (
              <button onClick={() => setShowAll((v) => !v)} className="mt-2 text-[12px] font-semibold text-primary hover:underline">
                {showAll ? "Show fewer" : `Show all ${unpaid.length}`}
              </button>
            )}
          </>
        )}
      </div>
    </div>
  );
}
