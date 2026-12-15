import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  BookOpen, Clock, Award, CalendarDays, TrendingUp, CheckCircle2,
  GraduationCap, ArrowRight, History, BarChart3, Sparkles,
  Bookmark, Trophy, Star, LogOut, Zap, Flame, Target, Mic2, Brain, Radio, PenLine
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import ActivityFeed, { useActivityFeed } from "@/components/progress/ActivityFeed";
import { FadeInUp, ScaleIn } from "@/components/AnimatedSection";
import { useAuth } from "@/hooks/useAuth";
import DailyChallenge from "@/components/DailyChallenge";
import StudyStreakCalendar from "@/components/StudyStreakCalendar";
import OnboardingWelcome from "@/components/OnboardingWelcome";
import StudyGoals from "@/components/StudyGoals";
import LibraryProgressCard from "@/components/LibraryProgressCard";
import StudyTimeCard from "@/components/StudyTimeCard";
import MyCertificates from "@/components/MyCertificates";
import StudyTargetCard from "@/components/StudyTargetCard";
import LearningBadge from "@/components/LearningBadge";

import { lessons as allLessons } from "@/data/lessons";
import { Progress } from "@/components/ui/progress";
import { getSlideProgress } from "@/hooks/useSlideProgress";
import { formatRelativeTime } from "@/lib/format-time";
import CourseProgress from "@/components/CourseProgress";
import { useProgressEvents } from "@/lib/progress-events";
import { getLevelMinutes, getTotalMinutes, getWeeklyMinutes, formatDuration, useStudyTimeVersion } from "@/lib/study-time";

interface TestResult {
  id: string;
  score: number;
  total_questions: number;
  cefr_level: string;
  time_taken_seconds: number | null;
  created_at: string;
}

interface LessonProgress {
  level_id: string;
  lesson_number: number;
  completed: boolean;
  score: number | null;
  completed_at?: string | null;
}

interface BookmarkRow {
  level_id: string;
  lesson_number: number;
  created_at: string;
}

interface AchievementRow {
  badge_key: string;
  earned_at: string;
}

interface XpRow {
  total_xp: number;
  current_streak: number;
  longest_streak: number;
  last_activity_date: string | null;
}

interface InProgressRow {
  lesson_key: string;
  reached: number;
  total: number;
  updated_at: string;
}

const LEVEL_ORDER = ["A1", "A2", "B1", "B2", "C1", "C2"];

const BADGES: Record<string, { icon: React.ElementType; label: string; desc: string }> = {
  first_test: { icon: GraduationCap, label: "First Test", desc: "Completed your first placement test" },
  five_lessons: { icon: BookOpen, label: "Getting Started", desc: "Completed 5 lessons" },
  ten_lessons: { icon: Star, label: "Dedicated Learner", desc: "Completed 10 lessons" },
  perfect_score: { icon: Trophy, label: "Perfect Score", desc: "Scored 100% on a test" },
  streak_3: { icon: Zap, label: "On Fire", desc: "3 lessons in a row" },
  level_up: { icon: TrendingUp, label: "Level Up", desc: "Improved your CEFR level" },
};

const quickActions = [
  { icon: BookOpen, label: "Courses", to: "/courses" },
  { icon: Brain, label: "AI Tutor", to: "/ai-tutor" },
  { icon: Mic2, label: "Speaking", to: "/practice" },
  { icon: Target, label: "Vocab Quiz", to: "/vocab-quiz" },
  { icon: PenLine, label: "Idioms", to: "/idioms" },
  { icon: Trophy, label: "Leaderboard", to: "/leaderboard" },
];

const dailyTips = [
  "Try reading an English article for 10 minutes today!",
  "Practice speaking by describing your day in English.",
  "Listen to a podcast or FM Radio to improve your listening.",
  "Review your flashcards — spaced repetition is key!",
  "Write 5 sentences using a new word you learned.",
  "Watch a short video in English without subtitles.",
  "Talk to the AI Tutor about a topic you enjoy!",
];

function StudentActivitySection({ userId }: { userId: string | undefined }) {
  const { items, loading } = useActivityFeed(userId, 100);
  return (
    <FadeInUp delay={0.08}>
      <div className="mb-6">
        <ActivityFeed
          items={items}
          loading={loading}
          title="What You've Done So Far"
          emptyText="Start a lesson and your learning history will appear here."
        />
      </div>
    </FadeInUp>
  );
}

export default function StudentDashboard() {
  const { user, role } = useAuth();
  const navigate = useNavigate();

  // Auto-redirect admins/secretaries/teachers to their own dashboard so that
  // when the navbar Dashboard link resolves before the user role has loaded
  // (defaulting to `/dashboard`), non-students still end up in the right place.
  useEffect(() => {
    if (role === "admin" || role === "secretary") {
      navigate("/admin", { replace: true });
    } else if (role === "teacher") {
      navigate("/teacher-dashboard", { replace: true });
    }
  }, [role, navigate]);

  const [testResults, setTestResults] = useState<TestResult[]>([]);
  const [progress, setProgress] = useState<LessonProgress[]>([]);
  const [bookmarks, setBookmarks] = useState<BookmarkRow[]>([]);
  const [achievements, setAchievements] = useState<AchievementRow[]>([]);
  const [xp, setXp] = useState<XpRow | null>(null);
  const [profile, setProfile] = useState<{ full_name: string | null }>({ full_name: null });
  const [inProgress, setInProgress] = useState<InProgressRow[]>([]);
  const [loading, setLoading] = useState(true);

  const todayTip = dailyTips[new Date().getDay() % dailyTips.length];
  const timeVersion = useStudyTimeVersion();

  const loadDashboard = async () => {
    if (!user) return;
      const [testsRes, progressRes, bookmarksRes, achievementsRes, profileRes, xpRes, slideRes] = await Promise.all([
        supabase.from("placement_test_results").select("id, score, total_questions, cefr_level, time_taken_seconds, created_at")
          .eq("user_id", user!.id).order("created_at", { ascending: true }),
        supabase.from("lesson_progress").select("level_id, lesson_number, completed, score, completed_at")
          .eq("user_id", user!.id).order("completed_at", { ascending: false }),
        supabase.from("bookmarks").select("level_id, lesson_number, created_at")
          .eq("user_id", user!.id).order("created_at", { ascending: false }),
        supabase.from("achievements").select("badge_key, earned_at")
          .eq("user_id", user!.id),
        supabase.from("profiles").select("full_name").eq("id", user!.id).single(),
        supabase.from("user_xp").select("total_xp, current_streak, longest_streak, last_activity_date")
          .eq("user_id", user!.id).maybeSingle(),
        supabase.from("lesson_slide_progress").select("lesson_key, reached, total, updated_at")
          .eq("user_id", user!.id).order("updated_at", { ascending: false }),
      ]);
      setTestResults(testsRes.data || []);
      setProgress(progressRes.data || []);
      setBookmarks(bookmarksRes.data || []);
      setAchievements(achievementsRes.data || []);
      if (profileRes.data) setProfile(profileRes.data);
      setXp(xpRes.data || null);
      setInProgress((slideRes.data as InProgressRow[]) || []);
      setLoading(false);
  };

  useEffect(() => {
    loadDashboard();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user]);

  useProgressEvents(() => loadDashboard());

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate("/");
  };

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
      </div>
    );
  }

  const completedLessons = progress.filter((p) => p.completed).length;
  const latestResult = testResults.length > 0 ? testResults[testResults.length - 1] : null;
  const previousResult = testResults.length > 1 ? testResults[testResults.length - 2] : null;
  const levelImproved = latestResult && previousResult
    ? LEVEL_ORDER.indexOf(latestResult.cefr_level) > LEVEL_ORDER.indexOf(previousResult.cefr_level) : false;

  const levelProgress = ["reading", "a1", "a2", "b1", "b2", "c1", "c2"].map((lvl) => {
    const lvlProgress = progress.filter((p) => p.level_id === lvl);
    const completed = lvlProgress.filter((p) => p.completed).length;
    const total = Object.keys(allLessons).filter((k) => k.startsWith(`${lvl}-`)).length || 20;
    const completedSet = new Set(lvlProgress.filter((p) => p.completed).map((p) => p.lesson_number));
    let nextLesson = 1;
    while (completedSet.has(nextLesson) && nextLesson <= total) nextLesson++;
    if (nextLesson > total) nextLesson = total;
    const percent = total > 0 ? Math.round((completed / total) * 100) : 0;

    // Determine last studied lesson + timestamp for this level:
    // combine completed_at from Supabase with local slide progress.
    let lastLesson: number | undefined;
    let lastAtMs = 0;
    lvlProgress.forEach((p) => {
      if (p.completed_at) {
        const t = new Date(p.completed_at).getTime();
        if (t > lastAtMs) {
          lastAtMs = t;
          lastLesson = p.lesson_number;
        }
      }
    });
    for (let n = 1; n <= total; n++) {
      const sp = getSlideProgress(`${lvl}-${n}`);
      if (sp && sp.updatedAt > lastAtMs) {
        lastAtMs = sp.updatedAt;
        lastLesson = n;
      }
    }
    const lastAt = lastAtMs > 0 ? new Date(lastAtMs).toISOString() : undefined;
    const scored = lvlProgress.filter((p) => p.completed && typeof p.score === "number");
    const avgAccuracy = scored.length
      ? Math.round(scored.reduce((s, p) => s + (p.score || 0), 0) / scored.length)
      : 0;
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const _tv = timeVersion; // bind reactivity
    const minutes = getLevelMinutes(user?.id, lvl);
    return { level: lvl, completed, total, percent, nextLesson, lastLesson, lastAt, avgAccuracy, minutes };
  });

  const totalLessonsAll = levelProgress.reduce((s, lp) => s + lp.total, 0);
  const totalCompletedAll = levelProgress.reduce((s, lp) => s + lp.completed, 0);
  const overallPercent = totalLessonsAll > 0 ? Math.round((totalCompletedAll / totalLessonsAll) * 100) : 0;
  const scoredAll = progress.filter((p) => p.completed && typeof p.score === "number");
  const overallAccuracy = scoredAll.length
    ? Math.round(scoredAll.reduce((s, p) => s + (p.score || 0), 0) / scoredAll.length)
    : 0;
  const totalMinutes = getTotalMinutes(user?.id);
  const weeklyMinutes = getWeeklyMinutes(user?.id);
  void timeVersion;

  const greeting = new Date().getHours() < 12 ? "morning" : new Date().getHours() < 17 ? "afternoon" : "evening";

  const completedKeys = new Set(
    progress.filter(p => p.completed).map(p => `${p.level_id}-${p.lesson_number}`)
  );
  const started = inProgress
    .filter(r => r.total > 0 && (r.reached + 1) < r.total && !completedKeys.has(r.lesson_key))
    .slice(0, 12);

  return (
    <div className="container mx-auto px-4 py-6 md:py-10 pb-24 md:pb-10">
      <OnboardingWelcome />
      {/* Page header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
        <div className="min-w-0">
          <p className="text-sm text-muted-foreground mb-1">Good {greeting} 👋</p>
          <h1 className="text-2xl md:text-3xl font-semibold">
            {profile.full_name ? `${profile.full_name}` : "Welcome back!"}
          </h1>
          <p className="text-sm text-muted-foreground mt-1">Your lessons, level and study progress in one place.</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Button asChild className="gap-2"><Link to="/student-portal">Open my lessons & exams<ArrowRight className="h-4 w-4" /></Link></Button>
          <Button variant="ghost" onClick={handleLogout} className="text-muted-foreground">
            <LogOut className="h-4 w-4 me-1.5" /> Log Out
          </Button>
        </div>
      </div>

      {/* Lead: continue where you left off + current level */}
      <div className="grid gap-4 lg:grid-cols-3 mb-6 [&>*]:min-w-0">
        {/* In Progress — every lesson the student has started */}
        <section className="lg:col-span-2 rounded-xl border bg-card p-5">
          <div className="flex items-center justify-between gap-3 mb-3">
            <h2 className="text-base font-semibold flex items-center gap-2">
              <BookOpen className="h-4 w-4 text-primary" />
              Pick Up Where You Left Off
            </h2>
            {started.length > 0 && (
              <span className="text-xs text-muted-foreground">{started.length} in progress</span>
            )}
          </div>
          {started.length === 0 ? (
            <div className="rounded-lg border border-dashed p-4 text-sm text-muted-foreground">
              No lesson in progress right now.{" "}
              <Link to="/courses" className="font-medium text-primary hover:underline">Browse courses</Link>
            </div>
          ) : (
            <div className="grid gap-2 sm:grid-cols-2">
              {started.map((r) => {
                const dash = r.lesson_key.lastIndexOf("-");
                const levelId = r.lesson_key.slice(0, dash);
                const lessonNum = r.lesson_key.slice(dash + 1);
                const pct = Math.min(100, Math.round(((r.reached + 1) / Math.max(1, r.total)) * 100));
                return (
                  <Link
                    key={r.lesson_key}
                    to={`/courses/${levelId}/${lessonNum}/slides`}
                    className="rounded-lg border p-3 hover:border-primary/40 hover:bg-muted/40 transition-colors"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2 min-w-0">
                        <span className="text-xs font-semibold text-primary shrink-0">{levelId.toUpperCase()}</span>
                        <span className="text-sm font-medium truncate">Lesson {lessonNum}</span>
                      </div>
                      <span className="text-xs font-medium text-muted-foreground shrink-0">{pct}%</span>
                    </div>
                    <div className="h-1.5 rounded-full bg-muted overflow-hidden mb-2">
                      <div className="h-full rounded-full bg-primary" style={{ width: `${pct}%` }} />
                    </div>
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <span>Slide {r.reached + 1} of {r.total}</span>
                      <span>{formatRelativeTime(r.updated_at)}</span>
                    </div>
                  </Link>
                );
              })}
            </div>
          )}
        </section>

        {/* CEFR Level */}
        <section className="rounded-xl border bg-card p-5">
          <div className="flex items-center justify-between gap-3 mb-4">
            <h2 className="text-base font-semibold flex items-center gap-2">
              <GraduationCap className="h-4 w-4 text-primary" />
              Your CEFR Level
            </h2>
            <Button asChild variant="outline" size="sm">
              <Link to="/placement-test">
                Take Test <ArrowRight className="ms-1 h-3.5 w-3.5" />
              </Link>
            </Button>
          </div>

          {latestResult ? (
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-highlight">
                <span className="text-xl font-semibold text-highlight-foreground font-display">{latestResult.cefr_level}</span>
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm text-muted-foreground">Current level</p>
                <p className="text-lg font-semibold">{latestResult.cefr_level}</p>
                <p className="text-xs text-muted-foreground">
                  Last score: {latestResult.score}/{latestResult.total_questions} ({Math.round((latestResult.score / latestResult.total_questions) * 100)}%)
                </p>
                {levelImproved && (
                  <span className="inline-flex items-center gap-1 mt-1 text-xs font-medium text-primary">
                    <TrendingUp className="h-3 w-3" /> Improved from {previousResult!.cefr_level}!
                  </span>
                )}
              </div>
            </div>
          ) : (
            <div className="py-4">
              <p className="text-sm text-muted-foreground mb-3">Take a placement test to discover your level</p>
              <Button asChild size="sm">
                <Link to="/placement-test">Start Test</Link>
              </Button>
            </div>
          )}

          {testResults.length > 1 && (
            <div className="mt-4 pt-4 border-t">
              <p className="text-xs font-medium text-muted-foreground mb-2 flex items-center gap-1">
                <History className="h-3 w-3" /> Test History
              </p>
              <div className="flex gap-2 flex-wrap">
                {[...testResults].reverse().map((t, i) => (
                  <div key={t.id} className={`rounded-lg border px-3 py-1.5 text-xs ${i === 0 ? "border-primary/40 bg-muted/40" : ""}`}>
                    <span className="font-semibold">{t.cefr_level}</span>
                    <span className="text-muted-foreground ms-1">{Math.round((t.score / t.total_questions) * 100)}%</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {latestResult && (
            <div className="mt-4 pt-4 border-t">
              <p className="text-sm text-muted-foreground mb-3">
                Continue with {latestResult.cefr_level} level courses
              </p>
              <Button asChild variant="outline" size="sm" className="w-full">
                <Link to={`/courses/${latestResult.cefr_level.toLowerCase()}`}>
                  Go to {latestResult.cefr_level} <ArrowRight className="ms-1 h-3.5 w-3.5" />
                </Link>
              </Button>
            </div>
          )}
        </section>
      </div>

      {/* Quick Stats with XP & Streak */}
      <div className="grid gap-3 grid-cols-2 md:grid-cols-3 lg:grid-cols-6 mb-6">
        {[
          { icon: BookOpen, label: "Lessons Done", value: completedLessons.toString() },
          { icon: Target, label: "Avg Accuracy", value: scoredAll.length ? `${overallAccuracy}%` : "—" },
          { icon: Clock, label: "Time Studied", value: formatDuration(totalMinutes) },
          { icon: Flame, label: "Streak", value: xp ? `${xp.current_streak}d` : "0d" },
          { icon: Zap, label: "Total XP", value: xp ? xp.total_xp.toLocaleString() : "0" },
          { icon: Award, label: "Badges", value: achievements.length.toString() },
        ].map((s) => (
          <div key={s.label} className="rounded-xl border bg-card p-4">
            <p className="flex items-center gap-1.5 text-sm text-muted-foreground">
              <s.icon className="h-3.5 w-3.5 shrink-0" />
              <span className="truncate">{s.label}</span>
            </p>
            <p className="mt-1 text-2xl font-semibold tabular-nums">{s.value}</p>
          </div>
        ))}
      </div>

      <LearningBadge className="mb-6" />
      <StudyTargetCard className="mb-6" />

      {/* Goals, streak and progress */}
      <div className="mb-6 grid gap-4 lg:grid-cols-2 [&>*]:min-w-0">
        <FadeInUp delay={0.05}><StudyGoals /></FadeInUp>
        <FadeInUp delay={0.06}><StudyStreakCalendar /></FadeInUp>
        <FadeInUp delay={0.08}><DailyChallenge /></FadeInUp>
        <FadeInUp delay={0.09}><LibraryProgressCard /></FadeInUp>
      </div>

      <StudyTimeCard />

      <div className="grid gap-4 lg:gap-6 lg:grid-cols-3 mb-6">
        {/* Left Column */}
        <div className="lg:col-span-2 space-y-6 min-w-0">
          {/* Lesson Progress */}
          <FadeInUp delay={0.1}>
            <div className="rounded-xl border bg-card p-5">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-base font-semibold flex items-center gap-2">
                  <BarChart3 className="h-4 w-4 text-primary" />
                  Lesson Progress
                </h2>
                <span className="text-sm text-muted-foreground tabular-nums">
                  {totalCompletedAll}/{totalLessonsAll} · {overallPercent}%
                </span>
              </div>
              <div className="mb-5 h-2 rounded-full bg-muted overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${overallPercent}%` }}
                  transition={{ duration: 0.9 }}
                  className="h-full rounded-full bg-primary"
                />
              </div>
              <div className="space-y-3">
                {levelProgress.map((lp) => {
                  const done = lp.completed === lp.total && lp.total > 0;
                  const started = lp.completed > 0;
                  return (
                    <Link
                      key={lp.level}
                      to={done ? `/courses/${lp.level}` : `/courses/${lp.level}/${lp.nextLesson}/slides`}
                      className="group block rounded-lg border border-transparent p-2 -m-2 hover:border-border hover:bg-muted/40 transition-colors"
                    >
                      <CourseProgress
                        variant="row"
                        label={lp.level}
                        showEmpty
                        data={{
                          completed: lp.completed,
                          total: lp.total,
                          nextLesson: lp.nextLesson,
                          lastLesson: lp.lastLesson,
                          lastAt: lp.lastAt,
                          avgAccuracy: lp.avgAccuracy,
                          minutes: lp.minutes,
                        }}
                      />
                    </Link>
                  );
                })}
              </div>
            </div>
          </FadeInUp>
        </div>

        {/* Right Sidebar */}
        <div className="space-y-6 min-w-0">
          {/* Bookmarks */}
          <FadeInUp delay={0.15}>
            <div className="rounded-xl border bg-card p-5">
              <h2 className="text-base font-semibold flex items-center gap-2 mb-4">
                <Bookmark className="h-4 w-4 text-primary" />
                Saved Lessons
              </h2>
              {bookmarks.length === 0 ? (
                <p className="text-sm text-muted-foreground py-2">
                  No bookmarks yet. Save lessons to find them here.
                </p>
              ) : (
                <div className="space-y-2">
                  {bookmarks.slice(0, 5).map((b) => (
                    <Link
                      key={`${b.level_id}-${b.lesson_number}`}
                      to={`/courses/${b.level_id}/${b.lesson_number}`}
                      className="flex min-h-10 items-center justify-between rounded-lg border p-3 hover:bg-muted/40 transition-colors group"
                    >
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-semibold text-primary">{b.level_id.toUpperCase()}</span>
                        <span className="text-sm">Lesson {b.lesson_number}</span>
                      </div>
                      <ArrowRight className="h-3.5 w-3.5 text-muted-foreground group-hover:text-primary transition-colors rtl:rotate-180" />
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </FadeInUp>

          {/* Achievements */}
          <FadeInUp delay={0.2}>
            <div className="rounded-xl border bg-card p-5">
              <h2 className="text-base font-semibold flex items-center gap-2 mb-4">
                <Award className="h-4 w-4 text-primary" />
                Achievements
              </h2>
              <div className="grid grid-cols-3 gap-2">
                {Object.entries(BADGES).map(([key, badge]) => {
                  const earned = achievements.some((a) => a.badge_key === key);
                  return (
                    <div
                      key={key}
                      className={`flex flex-col items-center gap-1 rounded-lg border p-3 text-center ${
                        earned ? "bg-highlight/15 border-highlight/50" : "bg-muted/30 opacity-50"
                      }`}
                      title={badge.desc}
                    >
                      <badge.icon className={`h-5 w-5 ${earned ? "text-foreground" : "text-muted-foreground"}`} />
                      <span className="text-xs font-medium leading-tight">{badge.label}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </FadeInUp>
        </div>
      </div>

      {/* Recently Completed */}
      {progress.filter(p => p.completed).length > 0 && (
        <FadeInUp delay={0.05}>
          <div className="rounded-xl border bg-card p-5 mb-6">
            <h2 className="text-base font-semibold flex items-center gap-2 mb-3">
              <Clock className="h-4 w-4 text-primary" />
              Recently Completed
            </h2>
            <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
              {progress
                .filter(p => p.completed)
                .slice(0, 8)
                .map((p) => (
                  <Link
                    key={`${p.level_id}-${p.lesson_number}`}
                    to={`/courses/${p.level_id}/${p.lesson_number}/slides`}
                    className="shrink-0 flex min-h-10 items-center gap-2 rounded-lg border px-3 py-2 hover:bg-muted/40 transition-colors group"
                  >
                    <span className="text-xs font-semibold text-primary">{p.level_id.toUpperCase()}</span>
                    <span className="text-sm font-medium">L{p.lesson_number}</span>
                    {p.score !== null && (
                      <span className="text-xs text-muted-foreground">{p.score}%</span>
                    )}
                    <ArrowRight className="h-3 w-3 text-muted-foreground group-hover:text-primary transition-colors rtl:rotate-180" />
                  </Link>
                ))}
            </div>
          </div>
        </FadeInUp>
      )}

      {/* Quick Actions */}
      <FadeInUp delay={0.05}>
        <div className="mb-6">
          <h2 className="text-base font-semibold mb-3">Quick Actions</h2>
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
            {quickActions.map((a) => (
              <Link
                key={a.to}
                to={a.to}
                className="flex flex-col items-center gap-2 rounded-xl border bg-card p-3 hover:border-primary/40 hover:bg-muted/40 transition-colors group"
              >
                <a.icon className="h-5 w-5 text-primary" />
                <span className="text-xs font-medium text-muted-foreground group-hover:text-foreground transition-colors">{a.label}</span>
              </Link>
            ))}
          </div>
        </div>
      </FadeInUp>

      <MyCertificates />

      <StudentActivitySection userId={user?.id} />

      {/* Daily Tip */}
      <div className="rounded-xl border bg-card p-4 flex items-start gap-3">
        <Sparkles className="h-4 w-4 mt-0.5 shrink-0 text-primary" />
        <div>
          <p className="text-sm font-medium mb-0.5">Daily Learning Tip</p>
          <p className="text-sm text-muted-foreground">{todayTip}</p>
        </div>
      </div>
    </div>
  );
}
