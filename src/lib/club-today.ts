import { receiptCoversMonth } from "@/data/receipt-items";

const DAY_KEYS = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"];

/** Day indexes (0 = Sunday) from a group's days text, e.g. "Sun, Thu" or "Saturday". */
export function groupDayIndexes(days?: string | null): number[] {
  if (!days) return [];
  return days
    .split(/[,/&|-]+|\s+and\s+/i)
    .map((d) => DAY_KEYS.indexOf(d.trim().slice(0, 3).toLowerCase()))
    .filter((i) => i >= 0);
}

const toMinutes = (t?: string | null) => {
  const m = /^(\d{1,2}):(\d{2})/.exec(t || "");
  return m ? Number(m[1]) * 60 + Number(m[2]) : Number.MAX_SAFE_INTEGER;
};

const localDateKey = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

export interface ClassToday {
  id: string;
  name: string;
  start: string | null;
  end: string | null;
  level: string | null;
  teacher: string | null;
  students: number;
  logged: boolean;
}

/** Groups that meet on the given date, earliest first, with student counts and whether a session was logged. */
export function classesOn(date: Date, groups: any[], students: any[], sessions: any[]): ClassToday[] {
  const day = date.getDay();
  const key = localDateKey(date);
  const loggedLegacy = new Set(
    sessions.filter((s) => (s.session_date || "").slice(0, 10) === key).map((s) => s.group_id),
  );
  return groups
    .filter((g) => groupDayIndexes(g.days).includes(day))
    .map((g) => ({
      id: g.id,
      name: g.name,
      start: g.start_time ?? null,
      end: g.end_time ?? null,
      level: g.level ?? null,
      teacher: g.teacher_name ?? null,
      students: students.filter((s) => s.school_group_id === g.id).length,
      logged: g.legacy_id != null && loggedLegacy.has(g.legacy_id),
    }))
    .sort((a, b) => toMinutes(a.start) - toMinutes(b.start));
}

/** The next date (from tomorrow, up to a week ahead) on which any group meets. */
export function nextClassDay(from: Date, groups: any[]): Date | null {
  const days = new Set(groups.flatMap((g) => groupDayIndexes(g.days)));
  if (!days.size) return null;
  for (let i = 1; i <= 7; i++) {
    const d = new Date(from);
    d.setDate(d.getDate() + i);
    if (days.has(d.getDay())) return d;
  }
  return null;
}

/** Students in a group with no receipt covering the given month ("YYYY-MM-01"). */
export function unpaidForMonth(month: string, students: any[], receipts: any[], groups: any[]) {
  const paid = new Set(
    receipts.filter((r) => r.student_record_id && receiptCoversMonth(r, month)).map((r) => r.student_record_id),
  );
  const groupName = new Map(groups.map((g) => [g.id, g.name]));
  return students
    .filter((s) => s.school_group_id && s.status !== "revoked" && !paid.has(s.id))
    .map((s) => ({
      id: s.id as string,
      name: (s.name as string) || "Student",
      group: groupName.get(s.school_group_id) || "",
      phone: (s.whatsapp || s.phone_number || "") as string,
    }))
    .sort((a, b) => a.group.localeCompare(b.group) || a.name.localeCompare(b.name));
}
