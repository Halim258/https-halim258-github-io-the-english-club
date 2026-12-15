import { useCallback, useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Check, Clock, Flame, Pencil, Sparkles, Target, Trophy } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { formatDuration, useStudyTime } from "@/hooks/useStudyTime";
import {
  GOAL_OPTIONS,
  goalMinutes,
  goalProgress,
  minutesOf,
  reminderMessage,
} from "@/lib/study-reminder";

/**
 * Home-page study reminder shown to signed-in students: how much they have
 * studied today, this week and overall, plus the dream they are working toward.
 * The daily goal and the dream line are saved back to the student's profile.
 */
export default function HomeStudyReminder() {
  const { user, role } = useAuth();
  const { stats, loading } = useStudyTime();

  const [streak, setStreak] = useState(0);
  const [xp, setXp] = useState(0);
  const [storedGoal, setStoredGoal] = useState<number | null>(null);
  const [dream, setDream] = useState<string | null>(null);
  const [editingDream, setEditingDream] = useState(false);
  const [draft, setDraft] = useState("");
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  const isStudent = !!user && role === "student";

  useEffect(() => {
    if (!isStudent || !user) return;
    let cancelled = false;

    void (async () => {
      const [xpRes, profileRes] = await Promise.all([
        supabase
          .from("user_xp")
          .select("total_xp, current_streak")
          .eq("user_id", user.id)
          .maybeSingle(),
        supabase
          .from("profiles")
          .select("dream, daily_goal_minutes")
          .eq("id", user.id)
          .maybeSingle(),
      ]);
      if (cancelled) return;
      setXp(xpRes.data?.total_xp ?? 0);
      setStreak(xpRes.data?.current_streak ?? 0);
      setDream(profileRes.data?.dream ?? null);
      setStoredGoal(profileRes.data?.daily_goal_minutes ?? null);
    })();

    return () => {
      cancelled = true;
    };
  }, [isStudent, user]);

  const goal = goalMinutes(storedGoal);
  const today = minutesOf(stats.todaySeconds);
  const progress = goalProgress(stats.todaySeconds, goal);
  const message = useMemo(
    () =>
      reminderMessage({
        todaySeconds: stats.todaySeconds,
        goal,
        streak,
        daysStudied: stats.daysStudied,
      }),
    [stats.todaySeconds, goal, streak, stats.daysStudied],
  );

  const save = useCallback(
    async (patch: { dream?: string | null; daily_goal_minutes?: number | null }) => {
      if (!user) return;
      setSaving(true);
      setSaved(false);
      const { error } = await supabase.from("profiles").update(patch).eq("id", user.id);
      setSaving(false);
      if (error) return;
      setSaved(true);
      window.setTimeout(() => setSaved(false), 2200);
    },
    [user],
  );

  if (!isStudent) return null;

  const done = progress >= 100;
  const tone =
    message.tone === "done"
      ? "border-s-success"
      : message.tone === "progress"
        ? "border-s-primary"
        : "border-s-secondary";
  const R = 34;
  const C = 2 * Math.PI * R;

  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="relative z-20 mx-auto mb-4 max-w-7xl px-5 sm:px-8"
      aria-label="Study reminder"
    >
      <div className={`overflow-hidden rounded-xl border border-s-4 bg-card ${tone} shadow-sm`}>
        <div className="grid gap-6 p-5 sm:p-6 lg:grid-cols-12 lg:gap-8">
          {/* Message + daily goal */}
          <div className="lg:col-span-7">
            <div className="flex items-start gap-4 sm:gap-5">
              <div className="relative h-20 w-20 shrink-0" role="img" aria-label={`${progress}% of today's goal`}>
                <svg viewBox="0 0 80 80" className="h-full w-full -rotate-90">
                  <circle cx="40" cy="40" r={R} fill="none" strokeWidth="6" className="stroke-border" />
                  <circle
                    cx="40" cy="40" r={R} fill="none" strokeWidth="6" strokeLinecap="round"
                    strokeDasharray={C}
                    strokeDashoffset={C - (C * progress) / 100}
                    className={`transition-all duration-700 ${done ? "stroke-success" : "stroke-primary"}`}
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  {done ? (
                    <Check className="h-7 w-7 text-success" />
                  ) : (
                    <>
                      <span className="font-display text-lg font-bold leading-none text-foreground">{today}</span>
                      <span className="mt-0.5 text-xs text-muted-foreground">/ {goal} min</span>
                    </>
                  )}
                </div>
              </div>
              <div className="min-w-0">
                <p className="text-sm font-medium text-primary">Study reminder</p>
                <h2 className="mt-1 text-xl font-semibold leading-snug text-foreground sm:text-2xl">
                  {message.title}
                </h2>
                <p className="mt-1 text-sm leading-6 text-muted-foreground">{message.note}</p>
                {!done && (
                  <Link
                    to="/courses"
                    className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-lg bg-primary px-5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 active:scale-[0.98]"
                  >
                    Study now <ArrowRight className="h-4 w-4 rtl:rotate-180" />
                  </Link>
                )}
              </div>
            </div>


            <div className="mt-4 flex flex-wrap items-center gap-2">
              <span className="me-1 text-sm text-muted-foreground">
                Daily goal
              </span>
              {GOAL_OPTIONS.map((option) => (
                <button
                  key={option}
                  type="button"
                  disabled={saving}
                  onClick={() => {
                    setStoredGoal(option);
                    void save({ daily_goal_minutes: option });
                  }}
                  className={`min-h-10 rounded-lg border px-3 text-sm font-medium transition-colors ${
                    goal === option
                      ? "border-secondary bg-secondary text-secondary-foreground"
                      : "border-border bg-background text-foreground hover:border-primary hover:text-primary"
                  }`}
                >
                  {option} min
                </button>
              ))}
            </div>
          </div>

          {/* Study totals */}
          <div className="lg:col-span-5 lg:border-s lg:border-border lg:ps-8">
            <p className="text-sm font-medium text-foreground">
              How much you studied
            </p>
            <dl className="mt-3 grid grid-cols-2 gap-x-4 gap-y-3">
              {[
                { icon: Clock, label: "This week", value: loading ? "—" : formatDuration(stats.weekSeconds) },
                { icon: Trophy, label: "All time", value: loading ? "—" : formatDuration(stats.totalSeconds) },
                { icon: Flame, label: "Streak", value: `${streak} day${streak === 1 ? "" : "s"}` },
                { icon: Sparkles, label: "XP", value: xp.toLocaleString() },
              ].map((item) => (
                <div key={item.label}>
                  <dt className="flex items-center gap-1.5 text-sm text-muted-foreground">
                    <item.icon className="h-3.5 w-3.5 text-primary" /> {item.label}
                  </dt>
                  <dd className="mt-0.5 text-xl font-semibold text-foreground md:text-2xl">{item.value}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-3 text-sm text-muted-foreground">
              {loading ? "Counting your study time…" : `${stats.daysStudied} days studied so far`}
            </p>
          </div>
        </div>

        {/* Dream line */}
        <div className="border-t border-border bg-muted/40 px-5 py-4 sm:px-6">
          {editingDream ? (
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
              <input
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                maxLength={120}
                placeholder="My dream: speak English at work, pass IELTS 7, study abroad…"
                className="min-h-11 w-full rounded-lg border border-border bg-background px-3 text-sm text-foreground outline-none focus:border-primary focus:ring-2 focus:ring-ring/30"
              />
              <div className="flex gap-2">
                <button
                  type="button"
                  disabled={saving}
                  onClick={async () => {
                    const value = draft.trim();
                    setDream(value || null);
                    setEditingDream(false);
                    await save({ dream: value || null });
                  }}
                  className="inline-flex min-h-11 items-center gap-1.5 rounded-lg bg-primary px-4 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-60"
                >
                  <Check className="h-3.5 w-3.5" /> Save
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setDraft(dream ?? "");
                    setEditingDream(false);
                  }}
                  className="min-h-11 rounded-lg border border-border bg-background px-4 text-sm font-medium text-muted-foreground hover:border-foreground hover:text-foreground"
                >
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="flex min-w-0 items-center gap-2 text-base font-medium text-foreground">
                <Target className="h-4 w-4 shrink-0 text-primary" />
                <span className={dream ? "italic" : "text-muted-foreground"}>{dream ? `“${dream}”` : "Write your dream — it keeps you studying."}</span>
              </p>
              <div className="flex items-center gap-2">
                {saved && (
                  <span className="inline-flex items-center gap-1 text-sm font-medium text-success">
                    <Check className="h-3.5 w-3.5" /> Saved
                  </span>
                )}
                <button
                  type="button"
                  onClick={() => {
                    setDraft(dream ?? "");
                    setEditingDream(true);
                  }}
                  className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-border bg-background px-3 text-sm font-medium text-muted-foreground transition-colors hover:border-primary hover:text-primary"
                >
                  <Pencil className="h-3.5 w-3.5" /> {dream ? "Edit dream" : "Add dream"}
                </button>
                <Link
                  to="/progress"
                  className="inline-flex min-h-10 items-center gap-1.5 rounded-lg px-3 text-sm font-medium text-primary transition-colors hover:bg-primary/10"
                >
                  My progress <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" />
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </motion.section>
  );
}
