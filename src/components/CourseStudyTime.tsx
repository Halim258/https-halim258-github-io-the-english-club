import { useEffect, useState } from "react";
import { Clock } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { formatDuration } from "@/hooks/useStudyTime";
import { courseLabel } from "@/lib/study-time";

type Row = { level_id: string; seconds: number };

/** Time spent in each course for one student (own profile, or staff viewing). */
export default function CourseStudyTime({ userId }: { userId: string }) {
  const [rows, setRows] = useState<Row[] | null>(null);

  useEffect(() => {
    (supabase.from("course_study_time" as never) as any)
      .select("level_id, seconds")
      .eq("user_id", userId)
      .then(({ data }: { data: Row[] | null }) => {
        const map = new Map<string, number>();
        (data ?? []).forEach((r) => map.set(r.level_id, (map.get(r.level_id) ?? 0) + r.seconds));
        setRows([...map].map(([level_id, seconds]) => ({ level_id, seconds })).sort((a, b) => b.seconds - a.seconds));
      });
  }, [userId]);

  if (!rows) return null;
  const max = Math.max(1, ...rows.map((r) => r.seconds));

  return (
    <div className="rounded-xl border bg-card p-5">
      <h3 className="mb-3 flex items-center gap-2 text-base font-semibold">
        <Clock className="h-4 w-4 text-primary" /> Time in each course
      </h3>
      {rows.length === 0 ? (
        <p className="text-sm text-muted-foreground">Open a lesson to start counting your study time.</p>
      ) : (
        <ul className="space-y-3">
          {rows.map((r) => (
            <li key={r.level_id}>
              <div className="mb-1 flex justify-between gap-2 text-sm">
                <span className="font-medium">{courseLabel(r.level_id)}</span>
                <span className="shrink-0 tabular-nums text-muted-foreground">{formatDuration(r.seconds)}</span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-muted">
                <div className="h-full rounded-full bg-primary" style={{ width: `${(r.seconds / max) * 100}%` }} />
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
