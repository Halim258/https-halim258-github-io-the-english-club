export type Stage = "general" | "conversation" | "advanced";

export const STAGE_LABEL: Record<Stage, string> = {
  general: "General",
  conversation: "Conversation",
  advanced: "Advanced",
};

export interface ReceiptLike {
  id: string;
  student_record_id?: string | null;
  student_name?: string | null;
  phone_number?: string | null;
  item_key?: string | null;
  item_label?: string | null;
  paid_fees?: number | null;
  fees?: number | null;
  remaining_fees?: number | null;
  settles_receipt_id?: string | null;
  status?: string | null;
  receipt_number?: number | null;
  reservation_date?: string | null;
  created_at?: string | null;
}

export function receiptStage(r: ReceiptLike): Stage | null {
  const t = `${r.item_key || ""} ${r.item_label || ""}`.toLowerCase();
  if (t.includes("conversation") || t.includes("convo")) return "conversation";
  if (t.includes("advanced")) return "advanced";
  if (t.includes("beginner") || t.includes("general")) return "general";
  return null;
}

export function groupStage(level?: string | null): Stage | null {
  const t = (level || "").toLowerCase();
  if (!t) return null;
  if (t.includes("conv")) return "conversation";
  if (t.includes("adv") || /\b(b2|c1|c2)\b/.test(t)) return "advanced";
  return "general";
}

export interface StudentMoney {
  stages: Stage[];
  latestStage: Stage | null;
  paid: number;
  owed: number;
  count: number;
  lastDate: string | null;
}

const norm = (s?: string | null) => (s || "").trim().toLowerCase();
const phone = (s?: string | null) => (s || "").replace(/\D/g, "").slice(-10);

/** Links every receipt to a student (by record id, then phone, then name). */
export function buildStudentMoney(
  students: { id: string; name: string; phone_number: string | null }[],
  receipts: ReceiptLike[],
): Map<string, StudentMoney> {
  const byPhone = new Map<string, string>();
  const byName = new Map<string, string>();
  students.forEach(s => {
    const p = phone(s.phone_number);
    if (p) byPhone.set(p, s.id);
    byName.set(norm(s.name), s.id);
  });
  const settled = new Set(receipts.map(r => r.settles_receipt_id).filter(Boolean) as string[]);
  const out = new Map<string, StudentMoney>();
  const sorted = [...receipts].sort((a, b) =>
    (a.reservation_date || a.created_at || "").localeCompare(b.reservation_date || b.created_at || ""));
  for (const r of sorted) {
    if (r.status === "faulty") continue;
    const sid = r.student_record_id || byPhone.get(phone(r.phone_number)) || byName.get(norm(r.student_name));
    if (!sid) continue;
    const m = out.get(sid) || { stages: [], latestStage: null, paid: 0, owed: 0, count: 0, lastDate: null };
    const st = receiptStage(r);
    if (st) { if (!m.stages.includes(st)) m.stages.push(st); m.latestStage = st; }
    m.paid += Number(r.paid_fees || 0);
    if (!settled.has(r.id)) m.owed += Math.max(0, Number(r.remaining_fees || 0));
    m.count += 1;
    m.lastDate = r.reservation_date || r.created_at || m.lastDate;
    out.set(sid, m);
  }
  return out;
}
