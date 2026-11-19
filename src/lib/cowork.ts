/** Coworking billing: time is charged by the exact minute at the hourly rate (mirrors cowork_checkout in the database). */
export const timeCost = (minutes: number, hourlyRate: number) =>
  Math.round((Math.max(0, minutes) / 60) * hourlyRate * 100) / 100;

export const drinksTotal = (items: { unit_price: number; quantity: number }[]) =>
  items.reduce((s, i) => s + Number(i.unit_price) * i.quantity, 0);

export const billTotal = (minutes: number, hourlyRate: number, items: { unit_price: number; quantity: number }[]) =>
  Math.round((timeCost(minutes, hourlyRate) + drinksTotal(items)) * 100) / 100;

export const minutesSince = (iso: string, now = Date.now()) => Math.max(0, Math.floor((now - new Date(iso).getTime()) / 60000));

export const formatDuration = (ms: number) => {
  const t = Math.max(0, Math.floor(ms / 1000));
  const h = Math.floor(t / 3600), m = Math.floor((t % 3600) / 60), s = t % 60;
  return `${h}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
};

export const normalizePhone = (p: string) =>
  p.replace(/[٠-٩]/g, d => String("٠١٢٣٤٥٦٧٨٩".indexOf(d))).replace(/[۰-۹]/g, d => String("۰۱۲۳۴۵۶۷۸۹".indexOf(d))).replace(/[^\d+]/g, "");

export const egp = (n: number | null | undefined) => `${Number(n || 0).toLocaleString("en-EG", { maximumFractionDigits: 2 })} EGP`;
