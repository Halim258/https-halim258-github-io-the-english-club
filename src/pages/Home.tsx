import { Link, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  BookOpen, ArrowRight, Users, Award, GraduationCap,
  Headphones, PenLine, MessageCircle, BarChart3, Globe2, Star, CheckCircle2, Camera,
  Sparkles, Target, Zap, Trophy, Heart, Play, ChevronRight, Radio, Mic2, Quote,
  Shield, Clock, MapPin, Video, Facebook, Instagram
} from "lucide-react";
import { SOCIAL_LINKS } from "@/lib/social";
import gallery1 from "@/assets/gallery-1.png";
import gallery2 from "@/assets/gallery-2.png";
import gallery3 from "@/assets/gallery-3.png";
import gallery4 from "@/assets/gallery-4.png";
import gallery5 from "@/assets/gallery-5.png";
import gallery6 from "@/assets/gallery-6.png";
import gallery7 from "@/assets/gallery-7.png";
import audienceSelfLearning from "@/assets/audience-self-learning.png";
import audienceInternational from "@/assets/audience-international.png";
import audienceTeacher from "@/assets/audience-teacher.png";
import lessonVocabulary from "@/assets/lesson-vocabulary.png";
import lessonConversation from "@/assets/lesson-conversation.png";
import lessonGrammar from "@/assets/lesson-grammar.png";
import lessonSpeaking from "@/assets/lesson-speaking.png";
import lessonExam from "@/assets/lesson-exam.png";
import lessonHomework from "@/assets/lesson-homework.png";
import heroBg from "@/assets/hero-bg.jpg";
import HeroSlideshow from "@/components/HeroSlideshow";
import studentsLearning from "@/assets/hero-students-new.png";
import pccPresentation from "@/assets/pcc-presentation.jpg";
import pccAwards from "@/assets/pcc-awards.jpg";
import classroomAerial from "@/assets/classroom-aerial.jpg";

import { Button } from "@/components/ui/button";
import { PetalTopRight, PetalBottomLeft } from "@/components/PetalDecoration";
import SplitText from "@/components/motion/SplitText";
import Magnet from "@/components/motion/Magnet";
import ScrollVelocity from "@/components/motion/ScrollVelocity";
import Parallax from "@/components/motion/Parallax";
import { FadeInUp, FadeIn, ScaleIn, staggerContainer, staggerItem } from "@/components/AnimatedSection";
import FAQSection from "@/components/home/FAQSection";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import LocationSection from "@/components/home/LocationSection";
import CoursesSection from "@/components/home/CoursesSection";
import ContinueLearning from "@/components/ContinueLearning";
import HomeStudyReminder from "@/components/HomeStudyReminder";
import FacebookFeed from "@/components/FacebookFeed";
import RadioBanner from "@/components/RadioBanner";
import { getWhatsAppUrl, openWhatsAppUrl } from "@/lib/whatsapp";


import ScrollToTopButton from "@/components/ScrollToTopButton";
import LearningGuide from "@/components/home/LearningGuide";
import OnboardingTour from "@/components/OnboardingTour";
import WordOfTheDay from "@/components/home/WordOfTheDay";
import AppDownloadDialog from "@/components/AppDownloadDialog";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";

const WHATSAPP_URL = getWhatsAppUrl();
const CEFR_LEVELS = ["A1", "A2", "B1", "B2", "C1", "C2"] as const;

const audiences = [
  { image: audienceSelfLearning, title: "ذاكر لوحدك", subtitle: "Self-Study", desc: "كورسات مجانية بنظامك ووقتك", to: "/courses", tag: "مجاني" },
  { image: audienceInternational, title: "اتعلم أونلاين", subtitle: "Online Learning", desc: "من أي مكان في مصر والعالم", to: "/courses", tag: "أونلاين" },
  { image: audienceTeacher, title: "مع مدرّس خاص", subtitle: "1-on-1 Teacher", desc: "حصص فردية مع مدرسين معتمدين", to: "/teachers", tag: "بريميوم" },
];

const stats = [
  { value: "English", label: "Structured language pathways", icon: BookOpen },
  { value: "Italian", label: "Language courses", icon: Globe2 },
  { value: "Live", label: "Teacher-led classes", icon: Users },
  { value: "Online", label: "Learn from anywhere", icon: Video },
];

const features = [
  {
    icon: BookOpen,
    title: "Cambridge Curriculum",
    desc: "Lessons aligned from A1 to C2 — grammar, vocabulary, speaking & writing all covered.",
    color: "from-primary/15 to-primary/5",
    accent: "bg-primary/10",
  },
  {
    icon: Headphones,
    title: "Interactive Tools",
    desc: "Flip cards, dialogues, grammar drills, and FM radio for immersive listening practice.",
    color: "from-blue-500/15 to-blue-500/5",
    accent: "bg-blue-500/10",
  },
  {
    icon: MessageCircle,
    title: "Teacher Support",
    desc: "Book expert teachers for personalized 1-on-1 lessons with guided curriculum.",
    color: "from-emerald-500/15 to-emerald-500/5",
    accent: "bg-emerald-500/10",
  },
  {
    icon: BarChart3,
    title: "Track Progress",
    desc: "Exams, homework, and performance analytics to measure your learning journey.",
    color: "from-violet-500/15 to-violet-500/5",
    accent: "bg-violet-500/10",
  },
  {
    icon: Target,
    title: "Exam Preparation",
    desc: "IELTS, TOEFL, Cambridge — targeted prep with mock tests and strategies.",
    color: "from-orange-500/15 to-orange-500/5",
    accent: "bg-orange-500/10",
  },
  {
    icon: Sparkles,
    title: "PCC Competition",
    desc: "Our flagship presentation course that turns students into confident speakers.",
    color: "from-amber-500/15 to-amber-500/5",
    accent: "bg-amber-500/10",
  },
];

const howItWorks = [
  { step: "01", title: "Choose Your Level", desc: "Take a placement test or pick your CEFR level from A1 to C2.", icon: Target },
  { step: "02", title: "Pick a Course", desc: "Explore course categories and choose a learning path that matches your goals.", icon: BookOpen },
  { step: "03", title: "Start Learning", desc: "Access structured lessons with vocabulary, grammar, speaking & homework.", icon: Play },
  { step: "04", title: "Track & Grow", desc: "Take exams, earn certificates, and watch your progress soar.", icon: Trophy },
];

const lessonIncludes = [
  { image: lessonVocabulary, label: "Vocabulary", desc: "New words in context", to: "/vocab-quiz" },
  { image: lessonConversation, label: "Conversation", desc: "Real dialogue practice", to: "/practice" },
  { image: lessonGrammar, label: "Grammar", desc: "Rules & exercises", to: "/grammar" },
  { image: lessonSpeaking, label: "Speaking", desc: "Pronunciation drills", to: "/pronunciation" },
  { image: lessonExam, label: "Exam", desc: "Level assessments", to: "/placement-test" },
  { image: lessonHomework, label: "Homework", desc: "Reinforce learning", to: "/writing" },
];

export default function Home() {
  const location = useLocation();
  const { user, loading: authLoading } = useAuth();
  const [learningJourney, setLearningJourney] = useState<{
    currentLevel: string | null;
    completedByLevel: Record<string, number>;
  }>({ currentLevel: null, completedByLevel: {} });

  useEffect(() => {
    if (authLoading) return;
    if (!user) {
      setLearningJourney({ currentLevel: null, completedByLevel: {} });
      return;
    }

    let cancelled = false;
    void Promise.all([
      supabase
        .from("placement_test_results")
        .select("cefr_level")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false })
        .limit(1)
        .maybeSingle(),
      supabase
        .from("lesson_progress")
        .select("level_id, lesson_number, completed, completed_at")
        .eq("user_id", user.id)
        .order("completed_at", { ascending: false, nullsFirst: false }),
    ]).then(([testResult, progressResult]) => {
      if (cancelled) return;

      const completedSets: Record<string, Set<number>> = {};
      for (const row of progressResult.data ?? []) {
        const level = row.level_id.toUpperCase();
        if (!CEFR_LEVELS.includes(level as (typeof CEFR_LEVELS)[number]) || !row.completed) continue;
        completedSets[level] ??= new Set<number>();
        completedSets[level].add(row.lesson_number);
      }

      const recentCourseLevel = progressResult.data?.find((row) =>
        CEFR_LEVELS.includes(row.level_id.toUpperCase() as (typeof CEFR_LEVELS)[number])
      )?.level_id.toUpperCase();
      const testedLevel = testResult.data?.cefr_level?.toUpperCase();
      const currentLevel = recentCourseLevel || testedLevel || "A1";
      const completedByLevel = Object.fromEntries(
        CEFR_LEVELS.map((level) => [level, completedSets[level]?.size ?? 0])
      );

      setLearningJourney({ currentLevel, completedByLevel });
    });

    return () => {
      cancelled = true;
    };
  }, [authLoading, user]);

  const currentLevelIndex = learningJourney.currentLevel
    ? CEFR_LEVELS.indexOf(learningJourney.currentLevel as (typeof CEFR_LEVELS)[number])
    : -1;
  const completedLessons = Object.values(learningJourney.completedByLevel).reduce((sum, count) => sum + count, 0);

  useEffect(() => {
    const scrollTo = (location.state as any)?.scrollTo;
    if (scrollTo) {
      setTimeout(() => {
        document.getElementById(scrollTo)?.scrollIntoView({ behavior: "smooth" });
      }, 100);
      window.history.replaceState({}, "");
    }
  }, [location.state]);

  return (
    <div className="overflow-x-hidden">
      <OnboardingTour />
      {/* ═══════════════ HERO: level route ═══════════════ */}
      <section dir="ltr" className="relative border-b bg-background text-foreground">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-10 sm:px-8 md:py-14 lg:grid-cols-12 lg:gap-14">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="relative z-20 order-1 space-y-7 lg:col-span-6"
          >
            <p className="text-sm font-medium text-primary">English school in Agamy, Alexandria, and online</p>

            <div className="space-y-5">
              <h1 className="font-display text-[2.75rem] font-extrabold leading-[1.02] sm:text-6xl lg:text-[4.5rem]">
                The English Club
              </h1>
              <p className="max-w-xl text-base leading-7 text-muted-foreground md:text-lg md:leading-8">
                Six levels, from your first words to fluent English. Learn with our teachers in small groups at the centre, or study online at your own pace.
              </p>
            </div>

            {/* Level route: A1 to C2 as a tram line, marker on the student's current level */}
            <div className="rounded-xl border bg-card p-5 sm:p-6">
              <div className="mb-5 flex items-baseline justify-between gap-3">
                <h2 className="font-sans text-base font-semibold text-foreground">
                  {user ? "Where you are now" : "Your route to fluent English"}
                </h2>
                <span className="shrink-0 text-sm text-muted-foreground">
                  {user ? `${completedLessons} lessons done` : "Most students start at A1 or A2"}
                </span>
              </div>
              <ol className="relative grid grid-cols-6" aria-label="English levels from A1 to C2">
                <span className="absolute left-[8.33%] right-[8.33%] top-[11px] h-[3px] rounded-full bg-border" aria-hidden="true" />
                <span
                  className="absolute left-[8.33%] top-[11px] h-[3px] rounded-full bg-primary transition-all duration-700"
                  style={{ width: `${(Math.max(user ? currentLevelIndex : 0, 0) / 5) * 83.34}%` }}
                  aria-hidden="true"
                />
                {CEFR_LEVELS.map((level, index) => {
                  const here = (user ? currentLevelIndex : 0) === index;
                  const passed = user && index < currentLevelIndex;
                  return (
                    <li key={level} className="relative flex flex-col items-center gap-2" aria-current={here ? "step" : undefined}>
                      <span
                        className={`relative z-10 flex h-[25px] w-[25px] items-center justify-center rounded-full border-[3px] ${
                          here
                            ? "border-highlight bg-highlight shadow-[0_0_0_4px_hsl(var(--highlight)/0.25)]"
                            : passed
                              ? "border-primary bg-primary"
                              : "border-border bg-card"
                        }`}
                        aria-hidden="true"
                      />
                      <span className={`text-sm font-semibold ${here ? "text-foreground" : "text-muted-foreground"}`}>{level}</span>
                    </li>
                  );
                })}
              </ol>
              <p className="mt-4 text-sm text-muted-foreground">
                {user
                  ? `You're on ${learningJourney.currentLevel ?? "A1"}. Keep going from your next lesson.`
                  : "Take the free placement test and we'll show you which stop is yours."}
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <Button asChild size="lg" className="h-12 rounded-lg px-7 text-base font-semibold">
                <Link to="/placement-test">Find your level</Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="h-12 rounded-lg border-foreground/25 px-7 text-base font-semibold">
                <Link to="/book-tutor">Book a class</Link>
              </Button>
            </div>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
              {!user && (
                <Link to="/signup" className="font-medium text-foreground underline decoration-foreground/30 underline-offset-4 hover:decoration-primary">
                  Create your account
                </Link>
              )}
              <AppDownloadDialog />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="relative z-0 order-2 lg:col-span-6"
          >
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-muted min-[420px]:aspect-[5/4] lg:aspect-[4/5]">
              <Parallax amount={40} className="absolute -inset-y-8 inset-x-0"><HeroSlideshow /></Parallax>
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-secondary/60 to-transparent" aria-hidden="true" />
              <p className="absolute bottom-4 left-4 right-4 text-sm font-medium text-white sm:bottom-6 sm:left-6">
                Classes at our centre in Agamy, Alexandria
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ═══════════════ CONTINUE LEARNING ═══════════════ */}
      <div className="pb-4 md:pb-6">
        <ContinueLearning />

        {/* ═══════════════ STUDY REMINDER (students) ═══════════════ */}
        <HomeStudyReminder />

        <RadioBanner />
      </div>

      <FacebookFeed />

      {/* ═══════════════ WORD OF THE DAY + LEARNING GUIDE ═══════════════ */}
      <section className="border-b bg-card py-14 md:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-10 lg:grid-cols-3 lg:gap-12">
            <div className="lg:col-span-2">
              <LearningGuide />
            </div>
            <div className="lg:sticky lg:top-24 lg:self-start">
              <WordOfTheDay />
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════ STATS + TRUST BADGES ═══════════════ */}
      <section dir="ltr" className="bg-background py-14 md:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-60px" }}
            className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-4 md:gap-x-0 md:divide-x"
          >
            {stats.map((s) => (
              <motion.div key={s.label} variants={staggerItem} className="md:px-8 md:first:ps-0">
                <s.icon className="h-5 w-5 text-primary" aria-hidden="true" />
                <p className="mt-3 font-display text-2xl font-bold text-foreground md:text-3xl">{s.value}</p>
                <p className="mt-1 text-sm text-muted-foreground">{s.label}</p>
              </motion.div>
            ))}
          </motion.div>

          <div className="mt-12 border-t pt-8">
            <ScrollVelocity>
              {[
                { icon: BookOpen, text: "Structured learning" },
                { icon: Video, text: "Online classes" },
                { icon: Users, text: "Teacher-led lessons" },
                { icon: MapPin, text: "Alexandria, Egypt" },
                { icon: Globe2, text: "Learn from anywhere" },
              ].map((badge) => (
                <div
                  key={badge.text}
                  className="flex items-center gap-2 rounded-full border bg-card px-4 py-2"
                >
                  <badge.icon className="h-4 w-4 text-primary" aria-hidden="true" />
                  <span className="whitespace-nowrap text-sm font-medium">{badge.text}</span>
                </div>
              ))}
            </ScrollVelocity>
          </div>
        </div>
      </section>

      {/* ═══════════════ HOW IT WORKS ═══════════════ */}
      <section dir="ltr" className="border-y bg-card py-14 md:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <FadeInUp className="max-w-2xl">
            <h2 className="text-3xl font-bold tracking-tight md:text-4xl">Your learning journey in 4 steps</h2>
            <p className="mt-3 text-base leading-7 text-muted-foreground">
              Here's how The English Club takes you from enrollment to excellence.
            </p>
          </FadeInUp>

          <motion.ol
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-60px" }}
            className="relative mt-10 grid gap-8 sm:grid-cols-2 md:mt-12 lg:grid-cols-4 lg:gap-6"
          >
            <span
              className="absolute left-5 right-[calc(25%-2.375rem)] top-5 hidden h-px bg-border lg:block"
              aria-hidden="true"
            />
            {howItWorks.map((item, i) => (
              <motion.li key={item.step} variants={staggerItem} className="relative">
                <span className="relative z-10 flex h-10 w-10 items-center justify-center rounded-full border-2 border-primary bg-card text-sm font-semibold text-primary">
                  {i + 1}
                </span>
                <h3 className="mt-4 text-lg font-semibold">{item.title}</h3>
                <p className="mt-1.5 text-sm leading-6 text-muted-foreground">{item.desc}</p>
              </motion.li>
            ))}
          </motion.ol>
        </div>
      </section>

      {/* ═══════════════ PLACEMENT TEST PROMO ═══════════════ */}
      <section dir="ltr" className="bg-background py-14 md:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <FadeInUp>
            <div className="grid items-center gap-8 rounded-2xl border bg-card p-6 sm:p-10 lg:grid-cols-12 lg:gap-12 lg:p-12">
              <div className="lg:col-span-7">
                <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
                  Not sure where to begin? <span className="text-primary">Start here.</span>
                </h2>
                <p className="mt-3 max-w-xl text-base leading-7 text-muted-foreground">
                  Our adaptive placement test checks your grammar, vocabulary and reading, then recommends the right starting level for you.
                </p>
              </div>
              <div className="lg:col-span-5">
                <ul className="space-y-3">
                  {[
                    "25 smart, adaptive questions",
                    "Instant CEFR level result (A1–C2)",
                    "Personalized course recommendation",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm text-foreground">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  <Button asChild size="lg">
                    <Link to="/placement-test">
                      Take the free test <ArrowRight className="rtl:rotate-180" />
                    </Link>
                  </Button>
                  <Button asChild size="lg" variant="outline">
                    <Link to="/courses">Browse courses</Link>
                  </Button>
                </div>
              </div>
            </div>
          </FadeInUp>
        </div>
      </section>

      {/* ═══════════════ FEATURES ═══════════════ */}
      <section dir="ltr" className="border-y bg-card py-14 md:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <FadeInUp className="max-w-2xl">
            <h2 className="text-3xl font-bold tracking-tight md:text-4xl">A complete English learning platform</h2>
            <p className="mt-3 text-base leading-7 text-muted-foreground">
              Everything you need to learn English, from beginner to advanced.
            </p>
          </FadeInUp>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-60px" }}
            className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2 md:mt-12 lg:grid-cols-3"
          >
            {features.map((f) => (
              <motion.div key={f.title} variants={staggerItem} className="flex gap-4 border-t pt-6">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                  <f.icon className="h-5 w-5 text-primary" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <h3 className="text-base font-semibold">{f.title}</h3>
                  <p className="mt-1.5 text-sm leading-6 text-muted-foreground">{f.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>

          <div className="mt-10 flex flex-wrap gap-3">
            <Button asChild variant="outline">
              <Link to="/courses">
                Explore courses <ArrowRight className="rtl:rotate-180" />
              </Link>
            </Button>
            <Button asChild variant="ghost">
              <Link to="/fm">
                <Radio /> FM radio
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* ═══════════════ EVERY LESSON INCLUDES ═══════════════ */}
      <section dir="ltr" className="bg-background py-14 md:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <FadeInUp className="max-w-2xl">
            <h2 className="text-3xl font-bold tracking-tight md:text-4xl">Every lesson includes</h2>
            <p className="mt-3 text-base leading-7 text-muted-foreground">
              A complete learning experience in every session.
            </p>
          </FadeInUp>
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-60px" }}
            className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 md:mt-12 md:gap-4 lg:grid-cols-6"
          >
            {lessonIncludes.map((item) => (
              <Link key={item.label} to={item.to} className="group block">
                <motion.div
                  variants={staggerItem}
                  className="flex h-full flex-col items-center rounded-xl border bg-card p-5 text-center transition-colors group-hover:border-primary/40"
                >
                  <img src={item.image} alt={item.label} className="mb-3 h-12 w-12 rounded-lg object-contain" loading="lazy" width={48} height={48} />
                  <span className="text-sm font-semibold text-foreground group-hover:text-primary">{item.label}</span>
                  <span className="mt-1 text-xs text-muted-foreground">{item.desc}</span>
                </motion.div>
              </Link>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ═══════════════ MILESTONES BANNER ═══════════════ */}
      <section dir="ltr" className="relative overflow-hidden bg-secondary py-14 text-secondary-foreground md:py-20">
        <img src={classroomAerial} alt="The English Club classroom" className="absolute inset-0 h-full w-full object-cover opacity-20" loading="lazy" width={1280} height={512} />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-4"
          >
            {[
              { icon: Globe2, value: "10+", label: "Nationalities" },
              { icon: Award, value: "50+", label: "PCC winners" },
              { icon: BookOpen, value: "1000+", label: "Lessons delivered" },
              { icon: Heart, value: "98%", label: "Satisfaction rate" },
            ].map((m) => (
              <div key={m.label}>
                <m.icon className="h-5 w-5 text-secondary-foreground/60" aria-hidden="true" />
                <p className="mt-3 font-display text-3xl font-bold md:text-4xl">{m.value}</p>
                <p className="mt-1 text-sm text-secondary-foreground/75">{m.label}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      <section id="gallery" dir="ltr" className="bg-background py-14 md:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <FadeInUp className="max-w-2xl">
            <h2 className="text-3xl font-bold tracking-tight md:text-4xl">Life at The English Club</h2>
            <p className="mt-3 text-base leading-7 text-muted-foreground">
              Our classrooms, events and community moments.
            </p>
          </FadeInUp>
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-60px" }}
            className="mt-10 grid grid-cols-2 gap-3 md:mt-12 md:grid-cols-3 md:gap-4"
          >
            <motion.div variants={staggerItem} className="col-span-2 row-span-2 overflow-hidden rounded-2xl bg-muted">
              <img src={gallery1} alt="Students at The English Club" className="h-full w-full object-cover" />
            </motion.div>
            {[gallery2, gallery3, gallery4, gallery5, gallery6, gallery7].map((img, i) => (
              <motion.div key={i} variants={staggerItem} className="aspect-square overflow-hidden rounded-xl bg-muted">
                <img src={img} alt={`Gallery photo ${i + 2}`} className="h-full w-full object-cover" />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ═══════════════ PCC COMPETITION ═══════════════ */}
      <section id="pcc" dir="ltr" className="border-y bg-card py-14 md:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <FadeInUp className="max-w-2xl">
            <h2 className="text-3xl font-bold tracking-tight md:text-4xl">PCC: Presentation Course &amp; Competition</h2>
            <p className="mt-3 text-base leading-7 text-muted-foreground">
              Our flagship program turns students into confident public speakers through structured training and competitive presentation events.
            </p>
          </FadeInUp>

          <div className="mt-10 grid gap-10 md:mt-12 lg:grid-cols-2 lg:gap-14">
            <FadeInUp>
              <div className="aspect-[4/3] overflow-hidden rounded-2xl bg-muted">
                <img src={pccPresentation} alt="Student presenting at PCC" className="h-full w-full object-cover" loading="lazy" width={1024} height={1024} />
              </div>
              <div className="mt-3 grid grid-cols-2 gap-3">
                <div className="aspect-[4/3] overflow-hidden rounded-xl bg-muted">
                  <img src={pccAwards} alt="PCC trophies" className="h-full w-full object-cover" loading="lazy" width={800} height={600} />
                </div>
                <div className="aspect-[4/3] overflow-hidden rounded-xl bg-muted">
                  <img src={gallery7} alt="PCC event" className="h-full w-full object-cover" loading="lazy" />
                </div>
              </div>
            </FadeInUp>

            <div>
              <motion.ol
                variants={staggerContainer}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: "-60px" }}
                className="space-y-6"
              >
                {[
                  { title: "Presentation course", desc: "Learn public speaking skills: structuring ideas, body language, vocal delivery and visual aids, through workshops." },
                  { title: "Team competition", desc: "Form teams and compete in live presentation battles, judged on content, delivery, creativity and teamwork." },
                  { title: "Awards and recognition", desc: "Top presenters earn PCC medals, trophies and certificates, building confidence and a speaking portfolio." },
                ].map((item, i) => (
                  <motion.li key={item.title} variants={staggerItem} className="flex gap-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-primary text-sm font-semibold text-primary">
                      {i + 1}
                    </span>
                    <div className="min-w-0 pt-1.5">
                      <h3 className="text-lg font-semibold">{item.title}</h3>
                      <p className="mt-1 text-sm leading-6 text-muted-foreground">{item.desc}</p>
                    </div>
                  </motion.li>
                ))}
              </motion.ol>

              <div className="mt-8 rounded-xl border bg-background p-6">
                <h3 className="flex items-center gap-2 text-base font-semibold">
                  <Trophy className="h-5 w-5 text-primary" aria-hidden="true" />
                  Why join PCC?
                </h3>
                <ul className="mt-4 space-y-3">
                  {[
                    "Build real-world presentation and public speaking skills",
                    "Compete with peers in a supportive, encouraging environment",
                    "Earn certificates and medals recognized by The English Club",
                    "Boost your confidence for academic and professional settings",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm text-muted-foreground">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Published reviews are displayed below from the reviews database. */}
      {/* ═══════════════ COURSES ═══════════════ */}
      <CoursesSection />

      {/* ═══════════════ TESTIMONIALS ═══════════════ */}
      <TestimonialsSection />

      {/* ═══════════════ FAQ ═══════════════ */}
      <FAQSection />

      {/* ═══════════════ LOCATION ═══════════════ */}
      <LocationSection />

      {/* ═══════════════ FINAL CTA ═══════════════ */}
      <section dir="ltr" className="bg-background py-14 md:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <FadeInUp>
            <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl">
                <h2 className="text-3xl font-bold tracking-tight md:text-4xl">Ready to start your English journey?</h2>
                <p className="mt-3 text-base leading-7 text-muted-foreground">
                  Join hundreds of students at The English Club, Alexandria's premier English language school.
                </p>
                <div className="mt-6 flex items-center gap-3">
                  {SOCIAL_LINKS.map((social) => (
                    <a
                      key={social.key}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`The English Club on ${social.label}`}
                      className="flex h-11 w-11 items-center justify-center rounded-lg border text-muted-foreground transition-colors hover:border-primary hover:text-primary"
                    >
                      {social.key === "facebook" ? <Facebook className="h-4 w-4" /> : <Instagram className="h-4 w-4" />}
                      <span className="sr-only">{social.label}</span>
                    </a>
                  ))}
                </div>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <Button asChild size="lg">
                  <Link to="/signup">
                    Sign up free <ArrowRight className="rtl:rotate-180" />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" onClick={(event) => openWhatsAppUrl(WHATSAPP_URL, event)}>
                    <MessageCircle /> WhatsApp us
                  </a>
                </Button>
                <Button asChild size="lg" variant="ghost">
                  <Link to="/apply-teacher">
                    <GraduationCap /> Apply as a teacher
                  </Link>
                </Button>
              </div>
            </div>
          </FadeInUp>
        </div>
      </section>
      
      <ScrollToTopButton />
    </div>
  );
}
