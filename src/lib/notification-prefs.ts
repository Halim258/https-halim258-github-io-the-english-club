import { useEffect, useState } from "react";

export type NotifCategory = "achievement" | "lesson" | "streak" | "tip" | "info";

export const NOTIF_CATEGORIES: { key: NotifCategory; label: string }[] = [
  { key: "achievement", label: "Achievements" },
  { key: "lesson", label: "Lessons" },
  { key: "streak", label: "Streaks" },
  { key: "tip", label: "Tips" },
  { key: "info", label: "General" },
];

export interface NotifPrefs {
  sound: boolean;
  toast: boolean;
  muted: NotifCategory[];
  desktop: boolean;
  quietHours: boolean;
  quietFrom: number; // hour 0-23
  quietTo: number;   // hour 0-23
  titleBadge: boolean;
}

const KEY = "notif_prefs_v1";
const DEFAULTS: NotifPrefs = {
  sound: true,
  toast: true,
  muted: [],
  desktop: false,
  quietHours: false,
  quietFrom: 22,
  quietTo: 7,
  titleBadge: true,
};

/** True when the current time falls inside the user's quiet-hours window. */
export function isQuietNow(prefs: NotifPrefs, now = new Date()): boolean {
  if (!prefs.quietHours) return false;
  const h = now.getHours();
  const { quietFrom: from, quietTo: to } = prefs;
  if (from === to) return false;
  return from < to ? h >= from && h < to : h >= from || h < to;
}

export async function requestDesktopPermission(): Promise<boolean> {
  if (typeof Notification === "undefined") return false;
  if (Notification.permission === "granted") return true;
  if (Notification.permission === "denied") return false;
  try { return (await Notification.requestPermission()) === "granted"; } catch { return false; }
}

export function showDesktopNotification(title: string, body: string) {
  try {
    if (typeof Notification === "undefined" || Notification.permission !== "granted") return;
    if (typeof document !== "undefined" && document.visibilityState === "visible") return;
    new Notification(title, { body, icon: "/placeholder.svg", tag: `${title}|${body}` });
  } catch { /* ignore */ }
}

let baseTitle: string | null = null;
/** Prefixes the tab title with the unread count, e.g. "(3) The English Club". */
export function setTitleBadge(count: number) {
  if (typeof document === "undefined") return;
  if (baseTitle === null) baseTitle = document.title.replace(/^\(\d+\+?\)\s*/, "");
  document.title = count > 0 ? `(${count > 99 ? "99+" : count}) ${baseTitle}` : baseTitle;
}

export function loadPrefs(): NotifPrefs {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return DEFAULTS;
    return { ...DEFAULTS, ...JSON.parse(raw) };
  } catch { return DEFAULTS; }
}

export function savePrefs(prefs: NotifPrefs) {
  localStorage.setItem(KEY, JSON.stringify(prefs));
  window.dispatchEvent(new CustomEvent("notif-prefs-changed", { detail: prefs }));
}

export function useNotifPrefs(): [NotifPrefs, (p: NotifPrefs) => void] {
  const [prefs, setPrefs] = useState<NotifPrefs>(() => loadPrefs());
  useEffect(() => {
    const h = (e: Event) => setPrefs((e as CustomEvent).detail as NotifPrefs);
    window.addEventListener("notif-prefs-changed", h);
    return () => window.removeEventListener("notif-prefs-changed", h);
  }, []);
  const update = (p: NotifPrefs) => { savePrefs(p); setPrefs(p); };
  return [prefs, update];
}

let audioCtx: AudioContext | null = null;
export function playNotifSound() {
  try {
    audioCtx = audioCtx || new (window.AudioContext || (window as any).webkitAudioContext)();
    const ctx = audioCtx;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(880, now);
    osc.frequency.exponentialRampToValueAtTime(1320, now + 0.12);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.18, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.32);
    osc.connect(gain).connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.34);
  } catch { /* ignore */ }
}

export interface Groupable { created_at: string }

/**
 * Collapses consecutive-in-list duplicates (same title + message + type) into a
 * single entry carrying a `stackCount`, so repeated alerts don't flood the list.
 */
export function stackDuplicates<T extends { id: string; title: string; message: string; type: string; read: boolean }>(
  items: T[]
): (T & { stackCount: number; stackedIds: string[] })[] {
  const map = new Map<string, T & { stackCount: number; stackedIds: string[] }>();
  const out: (T & { stackCount: number; stackedIds: string[] })[] = [];
  for (const it of items) {
    const key = `${it.type}|${it.title}|${it.message}`;
    const existing = map.get(key);
    if (existing) {
      existing.stackCount += 1;
      existing.stackedIds.push(it.id);
      if (!it.read) existing.read = false;
      continue;
    }
    const entry = { ...it, stackCount: 1, stackedIds: [it.id] };
    map.set(key, entry);
    out.push(entry);
  }
  return out;
}

export function groupByRecency<T extends Groupable>(items: T[]): { label: string; items: T[] }[] {
  const now = Date.now();
  const dayMs = 86400000;
  const buckets: Record<string, T[]> = { Today: [], "This week": [], Earlier: [] };
  for (const it of items) {
    const age = now - new Date(it.created_at).getTime();
    if (age < dayMs) buckets["Today"].push(it);
    else if (age < 7 * dayMs) buckets["This week"].push(it);
    else buckets["Earlier"].push(it);
  }
  return Object.entries(buckets).filter(([, v]) => v.length).map(([label, items]) => ({ label, items }));
}
/* ── Role-aware sections: each role sees the groups that matter to them ── */
export type RoleKind = "admin" | "teacher" | "student";
export interface RoleSection { key: string; label: string }

export const ROLE_SECTIONS: Record<RoleKind, RoleSection[]> = {
  admin: [
    { key: "payments", label: "Payments" },
    { key: "signups", label: "Sign-ups" },
    { key: "activity", label: "Student activity" },
    { key: "messages", label: "Messages" },
    { key: "other", label: "Other" },
  ],
  teacher: [
    { key: "bookings", label: "Bookings & classes" },
    { key: "students", label: "My students" },
    { key: "messages", label: "Messages" },
    { key: "other", label: "Other" },
  ],
  student: [
    { key: "lessons", label: "Lessons" },
    { key: "rewards", label: "Rewards" },
    { key: "classes", label: "My classes" },
    { key: "messages", label: "Messages" },
    { key: "news", label: "Tips & news" },
  ],
};

export function roleKind(role: string | null | undefined): RoleKind {
  if (role === "admin" || role === "secretary") return "admin";
  if (role === "teacher") return "teacher";
  return "student";
}

export function sectionOf(n: { title: string; message: string; type: string; link: string | null }, kind: RoleKind): string {
  const t = `${n.title} ${n.message}`.toLowerCase();
  const l = (n.link || "").toLowerCase();
  const isMsg = l.includes("/messages") || /message|chat|inbox/.test(t);
  if (kind === "admin") {
    if (l.includes("payment") || l.includes("receipt") || /paid|payment|egp|receipt/.test(t)) return "payments";
    if (l.includes("signup") || l.includes("approval") || l.includes("grant") || /sign(ed)? ?up|approval|new student|registered|joined/.test(t)) return "signups";
    if (isMsg) return "messages";
    if (n.type === "lesson" || l.includes("/admin/student") || l.includes("/courses") || /started|signed in|completed|finished|lesson|course/.test(t)) return "activity";
    return "other";
  }
  if (kind === "teacher") {
    if (l.includes("tutor") || l.includes("class") || /book|package|class|slot|lesson time/.test(t)) return "bookings";
    if (isMsg) return "messages";
    if (n.type === "lesson" || /student|answer|assessment|review|rated/.test(t)) return "students";
    return "other";
  }
  if (l.includes("my-classes") || l.includes("tutor") || /class|package|booking|tutor/.test(t)) return "classes";
  if (isMsg) return "messages";
  if (n.type === "achievement" || n.type === "streak" || /badge|achievement|streak|xp|certificate/.test(t)) return "rewards";
  if (n.type === "lesson") return "lessons";
  return "news";
}
