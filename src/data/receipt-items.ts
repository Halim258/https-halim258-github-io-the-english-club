export interface ReceiptItem {
  key: string;
  label: string;
  price: number | null;   // default price; staff can change unless fixed
  fixed: boolean;
  months?: number;        // how many months the receipt covers
  settlement?: boolean;   // true = links to a previous unpaid receipt
  hidden?: boolean;       // older keys, kept so old receipts still read correctly
}

export const RECEIPT_ITEMS: ReceiptItem[] = [
  { key: "general_1m", label: "General", price: 1000, fixed: false, months: 1 },
  { key: "general", label: "General", price: 1500, fixed: false, months: 3 },
  { key: "conversation_1m", label: "Conversation", price: 1000, fixed: false, months: 1 },
  { key: "conversation", label: "Conversation", price: 1500, fixed: false, months: 3 },
  { key: "advanced", label: "Advanced", price: 500, fixed: false, months: 1 },
  { key: "private", label: "Private", price: 1500, fixed: false },
  { key: "space", label: "Space", price: null, fixed: false },
  { key: "exam", label: "Exam", price: 50, fixed: false },
  { key: "certificate", label: "Certificate", price: 100, fixed: false },
  { key: "remaining", label: "Remaining (settle an older receipt)", price: null, fixed: false, settlement: true },
];

const LEGACY: ReceiptItem[] = [
  { key: "membership_beginner", label: "General", price: 1500, fixed: false, months: 3, hidden: true },
  { key: "membership_conversation", label: "Conversation", price: 1500, fixed: false, months: 3, hidden: true },
  { key: "membership_advanced", label: "Advanced", price: 500, fixed: false, hidden: true },
];

export const receiptItem = (key?: string | null) =>
  RECEIPT_ITEMS.find((i) => i.key === key) || LEGACY.find((i) => i.key === key);

export const receiptItemLabel = (key?: string | null, fallback?: string | null) =>
  receiptItem(key)?.label || (fallback || "").replace(/^membership:\s*/i, "") || "—";

/** First day (YYYY-MM-01) of the current month. */
export const currentMonthStart = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-01`;
};

/** True when a receipt covers the given month (default: this month). */
export function receiptCoversMonth(
  r: { item_key?: string | null; status?: string | null; period_month?: string | null; months_covered?: number | null },
  month = currentMonthStart(),
) {
  if (r.status === "faulty" || !r.period_month) return false;
  if (["space", "remaining", "exam", "certificate"].includes(r.item_key || "")) return false;
  const start = r.period_month.slice(0, 7);
  const [y, m] = start.split("-").map(Number);
  const n = Math.max(1, r.months_covered || 1);
  const end = new Date(y, m - 1 + n, 1);
  const endKey = `${end.getFullYear()}-${String(end.getMonth() + 1).padStart(2, "0")}`;
  const k = month.slice(0, 7);
  return start <= k && k < endKey;
}
