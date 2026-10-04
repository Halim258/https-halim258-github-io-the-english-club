import { useEffect, useState } from "react";
import { Timer, ChevronDown } from "lucide-react";
import { Link } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { formatDuration } from "@/hooks/useStudyTime";
import { courseLabel } from "@/lib/study-time";
import { Button } from "@/components/ui/button";

type Row = {
  user_id: string;
  full_name: string | null;
  email: string | null;
  total_seconds: number;
  days_studied: number;
  courses: { level_id: string; seconds: number }[];
};

const RANGES = [
  { days: 7, label: "7 days" },
  { days: 30, label: "30 days" },
  { days: 0, label: "All time" },
];

export default function AdminStudyLeaderboard() {
  const [days, setDays] = useState(30);
  const [rows, setRows] = useState<Row[] | null>(null);
  const [open, setOpen] = useState<string | null>(null);

  useEffect(() => {
    setRows(null);
    supabase.rpc("get_study_leaderboard" as never, { _days: days } as never).then(({ data }) => {
      setRows(((data as unknown as Row[]) ?? []).map((r) => ({ ...r, total_seconds: Number(r.total_seconds), days_studied: Number(r.days_studied) })));
    });
  }, [days]);

  const max = Math.max(1, ...(rows ?? []).map((r) => r.total_seconds));

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        <Timer className="h-5 w-5 text-primary" />
        <h2 className="font-display text-lg font-semibold">Who studies the most</h2>
        <div className="ml-auto flex gap-1">
          {RANGES.map((r) => (
            <Button key={r.days} size="sm" variant={days === r.days ? "default" : "outline"} onClick={() => setDays(r.days)}>
              {r.label}
            </Button>
          ))}
        </div>
      </div>

      {!rows ? (
        <p className="py-8 text-center text-sm text-muted-foreground">Loading…</p>
      ) : rows.length === 0 ? (
        <p className="py-8 text-center text-sm text-muted-foreground">No study time recorded in this period.</p>
      ) : (
        <ol className="space-y-2">
          {rows.map((r, i) => {
            const name = r.full_name?.trim() || r.email || "Student";
            const isOpen = open === r.user_id;
            return (
              <li key={r.user_id} className="rounded-2xl border bg-card p-3 shadow-soft">
                <button className="flex w-full items-center gap-3 text-left" onClick={() => setOpen(isOpen ? null : r.user_id)}>
                  <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-xs font-bold ${i < 3 ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}>
                    {i + 1}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex justify-between gap-2 text-sm">
                      <span className="truncate font-medium">{name}</span>
                      <span className="shrink-0 font-semibold">{formatDuration(r.total_seconds)}</span>
                    </div>
                    <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-muted">
                      <div className="h-full rounded-full bg-primary" style={{ width: `${(r.total_seconds / max) * 100}%` }} />
                    </div>
                    <p className="mt-1 text-[11px] text-muted-foreground">
                      {r.days_studied} days studied · {r.courses.length} courses
                    </p>
                  </div>
                  <ChevronDown className={`h-4 w-4 shrink-0 transition-transform ${isOpen ? "rotate-180" : ""}`} />
                </button>
                {isOpen && (
                  <div className="mt-3 space-y-1.5 border-t pt-3 pl-11">
                    {r.courses.length === 0 ? (
                      <p className="text-xs text-muted-foreground">No time per course yet (only general site time).</p>
                    ) : (
                      r.courses.map((c) => (
                        <div key={c.level_id} className="flex justify-between text-xs">
                          <span>{courseLabel(c.level_id)}</span>
                          <span className="text-muted-foreground">{formatDuration(Number(c.seconds))}</span>
                        </div>
                      ))
                    )}
                    <Link to={`/admin/students/${r.user_id}/progress`} className="inline-block pt-1 text-xs font-medium text-primary hover:underline">
                      Open full progress →
                    </Link>
                  </div>
                )}
              </li>
            );
          })}
        </ol>
      )}
    </div>
  );
}
