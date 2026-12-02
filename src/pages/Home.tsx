import { Link, useLocation } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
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

/* ── Animated Counter ── */
function AnimatedCounter({ target, suffix = "" }: { target: number; suffix?: string }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    const duration = 2000;
    const start = Date.now();
    const step = () => {
      const elapsed = Date.now() - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.floor(eased * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [isInView, target]);

  return <span ref={ref}>{display}{suffix}</span>;
}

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
  { step: "02", title: "Pick a Course", desc: "Browse 40+ courses — from general English to specialized professional tracks.", icon: BookOpen },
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

const testimonials = [
  {
    quote: "It's not just a place to learn English, it's my second home.",
    name: "May Magdy",
    role: "Student",
    color: "from-rose-400 to-pink-500",
  },
  {
    quote: "I really love this place, everyone here is amazing. I'm lucky to have such a great family!",
    name: "Nour Elanany",
    role: "Student",
    color: "from-violet-400 to-purple-500",
  },
  {
    quote: "Without any compliments, I feel home in The English Club.",
    name: "Ahmed Yousry",
    role: "Student",
    color: "from-sky-400 to-blue-500",
  },
  {
    quote: "The teachers are so supportive and the atmosphere makes learning fun every single day.",
    name: "Sara Mohamed",
    role: "Student",
    color: "from-emerald-400 to-green-500",
  },
  {
    quote: "My English improved dramatically in just 3 months. The courses are well-structured and engaging.",
    name: "Omar Hassan",
    role: "Student",
    color: "from-amber-400 to-orange-500",
  },
  {
    quote: "PCC Competition changed my life. I went from shy to a confident public speaker!",
    name: "Mariam Khalil",
    role: "PCC Winner",
    color: "from-teal-400 to-cyan-500",
  },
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
      {/* ═══════════════ HERO — Editorial Academic Excellence ═══════════════ */}
       <section dir="ltr" className="border-b bg-background text-foreground">
         <div className="mx-auto grid min-h-[min(calc(100svh-4.5rem),720px)] max-w-7xl items-center gap-8 px-5 py-8 sm:px-8 md:py-10 lg:grid-cols-12 lg:gap-12 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
             className="relative z-20 order-1 space-y-6 lg:col-span-5"
          >
            <div className="inline-flex items-center gap-2 border border-foreground/10 bg-foreground/[0.035] px-3 py-2">
              <span className="h-2 w-2 bg-primary" aria-hidden="true" />
              <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-foreground">
                Agamy, Alexandria · In-person & Online
              </span>
            </div>

            <div className="space-y-4">
               <h1 className="font-display text-5xl leading-[1.07] sm:text-6xl md:text-7xl lg:text-[4.25rem]">
                <SplitText text="The English" /><br />
                <em className="text-primary"><SplitText text="Club." delay={0.4} /></em>
              </h1>
              <p className="max-w-lg text-base leading-7 text-muted-foreground md:text-lg md:leading-8">
                Learn English, Italian and other languages through structured courses, guided self-study, and live lessons with teachers. Join us at our Alexandria centre or learn online from anywhere.
              </p>
            </div>

             <div className="relative z-20 grid gap-3 sm:flex sm:flex-row sm:flex-wrap">
              <Magnet><Button asChild size="lg" variant="editorial" className="group h-12 w-full justify-center px-6 shadow-md transition-shadow hover:shadow-lg sm:w-auto sm:px-8">
                <Link to="/book-tutor">
                  Book a Class <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </Button></Magnet>
              <Magnet><Button asChild size="lg" variant="editorial" className="h-12 w-full justify-center bg-destructive px-6 shadow-md transition-shadow hover:bg-destructive/90 hover:shadow-lg sm:w-auto sm:px-8">
                <Link to="/placement-test">Find Your Level</Link>
              </Button></Magnet>
              <Magnet><Button asChild size="lg" variant="editorial" className="group h-12 w-full justify-center bg-foreground px-6 text-background shadow-md transition-all hover:bg-foreground/90 hover:shadow-lg sm:w-auto sm:px-8">
                <Link to="/signup">
                  Create Your Account <Video className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </Button></Magnet>
              <AppDownloadDialog />
            </div>

            <div className="grid grid-cols-3 gap-3 border-t border-foreground/15 pt-6 sm:gap-6 md:pt-8">
              <div>
                <strong className="block font-display text-xl text-foreground sm:text-2xl">English</strong>
                <span className="mt-1 block text-[9px] font-semibold uppercase leading-4 tracking-[0.12em] text-muted-foreground">Structured learning</span>
              </div>
              <div>
                <strong className="block font-display text-xl text-foreground sm:text-2xl">Italian</strong>
                <span className="mt-1 block text-[9px] font-semibold uppercase leading-4 tracking-[0.12em] text-muted-foreground">Language courses</span>
              </div>
              <div>
                <strong className="block font-display text-xl text-foreground sm:text-2xl">Online + Centre</strong>
                <span className="mt-1 block text-[9px] font-semibold uppercase leading-4 tracking-[0.12em] text-muted-foreground">Flexible learning</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 22 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
             className="relative z-0 order-2 lg:col-span-7"
          >
             <div className="pointer-events-none absolute -right-3 -top-3 h-20 w-20 bg-primary/10 sm:-right-4 sm:-top-4 sm:h-28 sm:w-28" aria-hidden="true" />
             <div className="pointer-events-none absolute -bottom-3 -left-3 h-24 w-28 border border-foreground/15 sm:-bottom-4 sm:-left-4 sm:h-36 sm:w-40" aria-hidden="true" />

            <div className="relative aspect-[4/5] overflow-hidden bg-muted shadow-2xl min-[420px]:aspect-[5/4] sm:aspect-[16/11] lg:aspect-[16/10]">
              <Parallax amount={50} className="absolute -inset-y-8 inset-x-0"><HeroSlideshow /></Parallax>
              <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-secondary/50 via-transparent to-secondary/20" aria-hidden="true" />

              <div className="absolute left-4 right-4 top-4 flex justify-center sm:left-8 sm:right-8 sm:top-6">
                <div className="bg-primary px-4 py-2 text-center text-[9px] font-bold uppercase tracking-[0.18em] text-primary-foreground shadow-lg sm:px-6 sm:text-[10px]">
                  Cambridge-aligned curriculum
                </div>
              </div>

              <div className="absolute bottom-3 left-3 right-3 border-l-4 border-primary bg-card/95 p-3 shadow-xl backdrop-blur-md sm:bottom-8 sm:left-8 sm:right-8 sm:p-6">
                <div className="mb-3 flex items-center justify-between gap-3 sm:mb-4 sm:gap-4">
                  <h2 className="font-sans text-[10px] font-bold uppercase tracking-[0.18em] text-foreground sm:text-xs">Your learning journey</h2>
                  <span className="shrink-0 text-[10px] font-bold uppercase tracking-[0.14em] text-primary">
                    {user ? `${learningJourney.currentLevel ?? "A1"} level` : "6 levels"}
                  </span>
                </div>
                <div className="grid grid-cols-6 gap-1.5" aria-label="English levels from A1 to C2">
                  {CEFR_LEVELS.map((level, index) => (
                    <div key={level} className="space-y-2 text-center" aria-current={user && index === currentLevelIndex ? "step" : undefined}>
                      <div className={`h-1.5 transition-colors ${user ? (index <= currentLevelIndex ? "bg-primary" : "bg-border") : (index < 2 ? "bg-primary" : "bg-border")}`} />
                      <span className={`block text-[9px] font-bold sm:text-[10px] ${user && index === currentLevelIndex ? "text-primary" : "text-muted-foreground"}`}>
                        {level}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="mt-3 flex flex-wrap justify-between gap-1 text-[9px] font-semibold uppercase tracking-[0.08em] text-muted-foreground sm:tracking-[0.12em]">
                  <span>{user ? `${completedLessons} lessons complete` : "Beginner"}</span>
                  <span>{user ? `Current: ${learningJourney.currentLevel ?? "A1"}` : "Fluent"}</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ═══════════════ CONTINUE LEARNING ═══════════════ */}
      <ContinueLearning />

      {/* ═══════════════ STUDY REMINDER (students) ═══════════════ */}
      <HomeStudyReminder />

      <RadioBanner />

      <FacebookFeed />

      {/* ═══════════════ WORD OF THE DAY + LEARNING GUIDE ═══════════════ */}
       <section className="border-b bg-card py-10 md:py-14">
         <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
           <div className="grid items-stretch gap-6 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <LearningGuide />
            </div>
            <WordOfTheDay />
          </div>
        </div>
      </section>

      {/* ═══════════════ STATS ═══════════════ */}
       <section dir="ltr" className="relative overflow-hidden border-b bg-secondary py-12 text-secondary-foreground md:py-16">
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-60px" }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 lg:gap-8"
          >
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                variants={staggerItem}
                 whileHover={{ y: -2 }}
                className="relative text-center group cursor-default"
              >
                 <div className="mb-3 inline-flex h-12 w-12 items-center justify-center border border-secondary-foreground/20 bg-secondary-foreground/5 transition-colors duration-300 group-hover:bg-primary md:mb-4">
                  <s.icon className="h-5 w-5 md:h-6 md:w-6 text-primary group-hover:text-primary-foreground transition-colors duration-300" />
                </div>
                 <p className="font-display text-xl font-bold text-secondary-foreground md:text-2xl lg:text-3xl">
                  {s.value}
                </p>
                 <p className="mt-1 text-xs font-medium text-secondary-foreground/70 md:text-sm">{s.label}</p>
                {i < stats.length - 1 && (
                   <div className="absolute right-0 top-1/2 hidden h-12 w-px -translate-y-1/2 bg-secondary-foreground/20 md:block" />
                )}
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ═══════════════ TRUST BADGES ═══════════════ */}
      <section dir="ltr" className="py-8 md:py-10 overflow-hidden">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            
          >
            <ScrollVelocity>
            {[
              { icon: Shield, text: "Cambridge Aligned" },
              { icon: Clock, text: "7+ Years Experience" },
              { icon: Users, text: "500+ Graduates" },
              { icon: MapPin, text: "Alexandria, Egypt" },
              { icon: Award, text: "Certified Teachers" },
            ].map((badge) => (
              <motion.div
                key={badge.text}
                whileHover={{ scale: 1.05, y: -2 }}
                className="flex items-center gap-2.5 rounded-full border bg-card/80 backdrop-blur-sm px-4 py-2.5 shadow-soft"
              >
                <div className="h-7 w-7 rounded-full bg-primary/10 flex items-center justify-center">
                  <badge.icon className="h-3.5 w-3.5 text-primary" />
                </div>
                <span className="text-xs md:text-sm font-semibold whitespace-nowrap">{badge.text}</span>
              </motion.div>
            ))}
            </ScrollVelocity>
          </motion.div>
        </div>
      </section>

      {/* ═══════════════ HOW IT WORKS ═══════════════ */}
      <section dir="ltr" className="py-14 md:py-20 lg:py-28">
        <div className="container mx-auto px-4">
          <FadeInUp>
            <div className="flex items-center justify-center gap-2 mb-2">
              <Zap className="h-4 w-4 text-primary" />
              <p className="text-center text-xs font-semibold uppercase tracking-widest text-primary">How It Works</p>
            </div>
            <h2 className="text-center text-2xl md:text-3xl lg:text-4xl font-bold font-display">
              Your Learning Journey in 4 Steps
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-center text-muted-foreground text-sm md:text-base">
              Getting started is simple. Here's how The English Club takes you from enrollment to excellence.
            </p>
          </FadeInUp>

          <div className="mt-10 md:mt-14 relative">
            {/* Connection line */}
            <div className="hidden lg:block absolute top-[3.5rem] left-[12%] right-[12%] h-0.5 bg-gradient-to-r from-transparent via-border to-transparent" />

            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-60px" }}
              className="grid gap-4 md:gap-6 grid-cols-2 lg:grid-cols-4"
            >
              {howItWorks.map((item, i) => (
                <motion.div
                  key={item.step}
                  variants={staggerItem}
                  className="relative rounded-2xl border bg-card p-5 md:p-7 shadow-soft hover:shadow-card hover:-translate-y-1.5 transition-all duration-300 group"
                >
                  <div className="flex items-center gap-3 mb-3 md:mb-4">
                    <div className="relative h-10 w-10 md:h-12 md:w-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                      <item.icon className="h-4 w-4 md:h-5 md:w-5 text-primary group-hover:text-primary-foreground transition-colors duration-300" />
                      <span className="absolute -top-2 -right-2 h-5 w-5 md:h-6 md:w-6 rounded-full bg-primary text-primary-foreground text-[9px] md:text-[10px] font-bold flex items-center justify-center font-display shadow-sm">
                        {item.step}
                      </span>
                    </div>
                  </div>
                  <h3 className="text-sm md:text-base font-semibold font-display">{item.title}</h3>
                  <p className="mt-1.5 md:mt-2 text-xs md:text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ═══════════════ PLACEMENT TEST PROMO ═══════════════ */}
      <section dir="ltr" className="py-14 md:py-20 lg:py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6 }}
              className="relative overflow-hidden border bg-card p-5 shadow-card sm:p-8 md:p-12 lg:p-16"
          >
            <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full -translate-y-1/2 translate-x-1/3 blur-3xl" />
            <div className="absolute bottom-0 left-0 w-72 h-72 bg-accent/10 rounded-full translate-y-1/3 -translate-x-1/4 blur-3xl" />
            <div className="relative z-10 grid gap-8 lg:grid-cols-2 items-center">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-widest text-primary">
                  <Target className="h-3.5 w-3.5" />
                  Step 1 — Know Your Level
                </div>
                <h2 className="font-display text-2xl md:text-3xl lg:text-4xl leading-tight">
                  Not sure where to begin? <span className="italic text-primary">Start here.</span>
                </h2>
                <p className="text-muted-foreground text-sm md:text-base leading-relaxed max-w-md">
                  Our adaptive placement test evaluates your grammar, vocabulary, and reading skills, then recommends the perfect starting level.
                </p>
                <ul className="space-y-2.5">
                  {[
                    "25 smart, adaptive questions",
                    "Instant CEFR level result (A1–C2)",
                    "Personalized course recommendation",
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-2 text-sm text-foreground/80">
                      <CheckCircle2 className="h-4 w-4 text-accent shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row items-center justify-center gap-4">
                <Link to="/placement-test" className="w-full sm:w-auto">
                  <Button size="lg" className="w-full rounded-full px-8 py-6 text-sm font-semibold shadow-lg hover:shadow-elevated hover:scale-[1.02] transition-all">
                    Take the Free Test <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
                <Link to="/courses" className="w-full sm:w-auto">
                  <Button size="lg" variant="outline" className="w-full rounded-full px-8 py-6 text-sm font-semibold hover:scale-[1.02] transition-all">
                    Browse Courses
                  </Button>
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ═══════════════ FEATURES ═══════════════ */}
      <section dir="ltr" className="relative py-14 md:py-20 lg:py-28 overflow-hidden border-y bg-muted/20">
        <PetalTopRight className="opacity-50" />
        <div className="container mx-auto px-4 relative z-10">
          <FadeInUp>
            <div className="flex items-center justify-center gap-2 md:gap-3 mb-3">
              <Sparkles className="h-5 w-5 md:h-6 md:w-6 text-primary" />
              <p className="text-center text-sm md:text-base lg:text-lg font-bold uppercase tracking-widest text-primary">Why Choose Us</p>
            </div>
            <h2 className="text-center text-2xl md:text-3xl lg:text-4xl font-bold font-display">
              A Complete English Learning Platform
            </h2>
            <p className="mx-auto mt-3 max-w-lg text-center text-muted-foreground text-sm md:text-base">
              Everything you need to learn English — from beginner to advanced.
            </p>
          </FadeInUp>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-60px" }}
            className="mt-10 md:mt-14 grid gap-4 md:gap-5 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
          >
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                variants={staggerItem}
                className={`relative rounded-2xl border bg-gradient-to-br ${f.color} p-5 md:p-7 shadow-soft transition-all hover:shadow-card hover:-translate-y-1.5 duration-300 group overflow-hidden`}
              >
                {/* Decorative corner glow */}
                <div className="absolute -top-10 -right-10 w-32 h-32 rounded-full bg-primary/5 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="relative z-10">
                  <div className={`mb-4 md:mb-5 inline-flex h-12 w-12 md:h-14 md:w-14 items-center justify-center rounded-xl ${f.accent} shadow-sm group-hover:scale-110 group-hover:shadow-md transition-all duration-300`}>
                    <f.icon className="h-5 w-5 md:h-6 md:w-6 text-primary" />
                  </div>
                  <h3 className="text-sm md:text-base font-semibold font-display">{f.title}</h3>
                  <p className="mt-1.5 md:mt-2 text-xs md:text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>

          <FadeInUp delay={0.2}>
            <div className="mt-10 md:mt-12 flex flex-wrap justify-center gap-3">
              <Link to="/courses">
                <Button className="rounded-full font-semibold px-6 hover:scale-[1.02] transition-transform text-sm">
                  Explore Courses <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Link to="/fm">
                <Button variant="outline" className="rounded-full font-semibold px-6 hover:scale-[1.02] transition-transform text-sm">
                  <Radio className="mr-2 h-4 w-4" /> FM Radio
                </Button>
              </Link>
            </div>
          </FadeInUp>
        </div>
      </section>

      {/* ═══════════════ EVERY LESSON INCLUDES ═══════════════ */}
      <section dir="ltr" className="py-14 md:py-20 lg:py-28">
        <div className="container mx-auto px-4">
          <FadeInUp>
            <div className="flex items-center justify-center gap-2 mb-2">
              <BookOpen className="h-4 w-4 text-primary" />
              <p className="text-center text-xs font-semibold uppercase tracking-widest text-primary">Lesson Structure</p>
            </div>
            <h2 className="text-center text-2xl md:text-3xl lg:text-4xl font-bold font-display">
              Every Lesson Includes
            </h2>
            <p className="mx-auto mt-3 max-w-md text-center text-muted-foreground text-sm md:text-base">
              A complete learning experience in every session.
            </p>
          </FadeInUp>
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-60px" }}
            className="mt-10 md:mt-12 grid grid-cols-3 md:grid-cols-3 lg:grid-cols-6 gap-3 md:gap-4"
          >
            {lessonIncludes.map((item) => (
              <Link key={item.label} to={item.to} className="block group">
                <motion.div
                  variants={staggerItem}
                  className="relative flex flex-col items-center rounded-2xl border bg-card p-4 md:p-6 shadow-soft transition-all hover:shadow-card hover:-translate-y-1.5 duration-300 overflow-hidden h-full"
                >
                  <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <img src={item.image} alt={item.label} className="relative h-10 w-10 md:h-12 md:w-12 mb-2 md:mb-3 object-contain group-hover:scale-110 transition-transform duration-300 rounded-lg" loading="lazy" width={48} height={48} />
                  <span className="relative text-xs md:text-sm font-semibold font-display text-center group-hover:text-primary transition-colors">{item.label}</span>
                  <span className="relative text-[10px] md:text-[11px] text-muted-foreground mt-1 text-center hidden sm:block">{item.desc}</span>
                </motion.div>
              </Link>
            ))}
          </motion.div>
        </div>
      </section>



      {/* ═══════════════ MILESTONES BANNER ═══════════════ */}
      <section dir="ltr" className="relative h-48 md:h-56 overflow-hidden">
        <img src={classroomAerial} alt="The English Club classroom" className="absolute inset-0 w-full h-full object-cover" loading="lazy" width={1280} height={512} />
        <div className="absolute inset-0 bg-secondary/75 backdrop-blur-[2px]" />
        <div className="absolute inset-0 flex items-center">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center"
            >
              {[
                { icon: Globe2, value: "10+", label: "Nationalities" },
                { icon: Award, value: "50+", label: "PCC Winners" },
                { icon: BookOpen, value: "1000+", label: "Lessons Delivered" },
                { icon: Heart, value: "98%", label: "Satisfaction Rate" },
              ].map((m) => (
                <div key={m.label} className="flex flex-col items-center">
                  <m.icon className="h-5 w-5 text-primary-foreground/70 mb-2" />
                  <p className="text-2xl md:text-3xl font-bold text-primary-foreground font-display">{m.value}</p>
                  <p className="text-xs text-primary-foreground/70 mt-1">{m.label}</p>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      <section id="gallery" dir="ltr" className="border-y bg-muted/20 py-20 md:py-28">
        <div className="container mx-auto px-4">
          <FadeInUp>
            <div className="flex items-center justify-center gap-2 mb-2">
              <Camera className="h-4 w-4 text-primary" />
              <p className="text-center text-xs font-semibold uppercase tracking-widest text-primary">Gallery</p>
            </div>
            <h2 className="text-center text-2xl md:text-3xl lg:text-4xl font-bold font-display mb-3">
              Life at The English Club
            </h2>
            <p className="mx-auto max-w-md text-center text-muted-foreground mb-14">
              A glimpse into our classrooms, events, and community moments.
            </p>
          </FadeInUp>
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-60px" }}
            className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4"
          >
            <motion.div variants={staggerItem} className="col-span-2 row-span-2 overflow-hidden rounded-2xl border shadow-soft group relative">
              <img src={gallery1} alt="Students at The English Club" className="h-full w-full object-cover transition-transform group-hover:scale-105 duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </motion.div>
            {[gallery2, gallery3, gallery4, gallery5, gallery6, gallery7].map((img, i) => (
              <motion.div key={i} variants={staggerItem} className="overflow-hidden rounded-2xl border shadow-soft group aspect-square relative">
                <img src={img} alt={`Gallery photo ${i + 2}`} className="h-full w-full object-cover transition-transform group-hover:scale-105 duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ═══════════════ PCC COMPETITION ═══════════════ */}
      <section id="pcc" dir="ltr" className="py-20 md:py-28 relative overflow-hidden">
        <div className="container mx-auto px-4">
          <FadeInUp>
            <div className="flex items-center justify-center gap-2 mb-2">
              <Award className="h-4 w-4 text-primary" />
              <p className="text-center text-xs font-semibold uppercase tracking-widest text-primary">Competition</p>
            </div>
            <h2 className="text-center text-2xl md:text-3xl lg:text-4xl font-bold font-display">
              PCC — Presentation Course & Competition
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-center text-muted-foreground">
              Our flagship program that transforms students into confident public speakers through structured training and competitive presentation events.
            </p>
          </FadeInUp>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-60px" }}
            className="mt-14 grid gap-5 md:grid-cols-3"
          >
            {[
              { icon: Mic2, title: "Presentation Course", desc: "Learn public speaking skills — structuring ideas, body language, vocal delivery, and visual aids through workshops.", color: "from-blue-500/10 to-blue-500/5", num: "01" },
              { icon: Users, title: "Team Competition", desc: "Form teams and compete in live presentation battles, judged on content, delivery, creativity, and teamwork.", color: "from-violet-500/10 to-violet-500/5", num: "02" },
              { icon: Trophy, title: "Awards & Recognition", desc: "Top presenters earn PCC medals, trophies, and certificates — building confidence and a speaking portfolio.", color: "from-amber-500/10 to-amber-500/5", num: "03" },
            ].map((item) => (
              <motion.div
                key={item.title}
                variants={staggerItem}
                className={`relative rounded-2xl border bg-gradient-to-br ${item.color} p-7 shadow-soft transition-all hover:shadow-card hover:-translate-y-1.5 duration-300 group overflow-hidden`}
              >
                <span className="absolute top-3 right-4 text-5xl font-bold text-primary/[0.06] font-display select-none">{item.num}</span>
                <div className="mb-5 inline-flex h-14 w-14 items-center justify-center rounded-xl bg-card shadow-sm group-hover:scale-110 transition-transform duration-300">
                  <item.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-base font-semibold font-display">{item.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </motion.div>

          <FadeInUp delay={0.2}>
            <div className="mt-10 rounded-2xl border bg-card shadow-soft overflow-hidden">
              <div className="flex flex-col md:flex-row items-stretch">
                {/* Left: Presentation image */}
                <div className="w-full md:w-2/5 relative group">
                  <img src={pccPresentation} alt="Student presenting at PCC" className="w-full h-64 md:h-full object-cover transition-transform group-hover:scale-105 duration-700" loading="lazy" width={1024} height={1024} />
                  <div className="absolute inset-0 bg-gradient-to-t from-secondary/40 to-transparent" />
                </div>
                {/* Right: Content */}
                <div className="flex-1 p-7 md:p-10 flex flex-col justify-center">
                  <h3 className="text-lg font-semibold font-display mb-4 flex items-center gap-2">
                    <Trophy className="h-5 w-5 text-accent" />
                    Why Join PCC?
                  </h3>
                  <ul className="space-y-3">
                    {[
                      "Build real-world presentation & public speaking skills",
                      "Compete with peers in a supportive, encouraging environment",
                      "Earn certificates and medals recognized by The English Club",
                      "Boost your confidence for academic and professional settings",
                    ].map((item) => (
                      <li key={item} className="flex items-start gap-3 text-sm text-muted-foreground">
                        <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  {/* Awards mini gallery */}
                  <div className="mt-6 flex gap-3">
                    <div className="w-20 h-16 rounded-lg overflow-hidden border shadow-sm">
                      <img src={pccAwards} alt="PCC trophies" className="w-full h-full object-cover" loading="lazy" width={800} height={600} />
                    </div>
                    <div className="w-20 h-16 rounded-lg overflow-hidden border shadow-sm">
                      <img src={gallery7} alt="PCC event" className="w-full h-full object-cover" loading="lazy" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </FadeInUp>
        </div>
      </section>

      {/* ═══════════════ TESTIMONIALS ═══════════════ */}
      <section id="testimonials" dir="ltr" className="border-y bg-muted/20 py-20 md:py-28 relative overflow-hidden">
        <div className="absolute top-10 right-10 text-[200px] text-primary/[0.03] font-serif select-none pointer-events-none leading-none">"</div>
        <div className="container mx-auto px-4 relative z-10">
          <FadeInUp>
            <div className="flex items-center justify-center gap-2 mb-2">
              <Heart className="h-4 w-4 text-primary" />
              <p className="text-center text-xs font-semibold uppercase tracking-widest text-primary">Reviews</p>
            </div>
            <h2 className="text-center text-2xl md:text-3xl lg:text-4xl font-bold font-display mb-3">
              What Our Students Say
            </h2>
            <p className="mx-auto max-w-md text-center text-muted-foreground mb-14">
              Real words from real students — our community speaks for itself.
            </p>
          </FadeInUp>

          {/* Infinite scrolling marquee — pauses on hover */}
          <div className="relative group/marquee">
            {/* Fade edges */}
            <div className="absolute left-0 top-0 bottom-0 w-16 bg-gradient-to-r from-muted/20 to-transparent z-10 pointer-events-none" />
            <div className="absolute right-0 top-0 bottom-0 w-16 bg-gradient-to-l from-muted/20 to-transparent z-10 pointer-events-none" />
            
            <div
              className="flex gap-5 overflow-hidden"
            >
              <div
                className="flex gap-5 animate-marquee group-hover/marquee:[animation-play-state:paused]"
                style={{ width: `${320 * testimonials.length * 2}px` }}
              >
                {[...testimonials, ...testimonials].map((t, i) => (
                  <div
                    key={`${t.name}-${i}`}
                    className="w-[300px] shrink-0 rounded-2xl border bg-card p-6 shadow-soft hover:shadow-elevated transition-shadow duration-300 relative overflow-hidden group"
                  >
                    <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-primary to-accent rounded-l-2xl scale-y-0 group-hover:scale-y-100 origin-top transition-transform duration-500" />
                    <div className="flex items-center gap-3 mb-4">
                      <div className={`h-10 w-10 rounded-full bg-gradient-to-br ${t.color} flex items-center justify-center shadow-sm`}>
                        <span className="text-xs font-bold text-white">
                          {t.name.split(" ").map((n) => n[0]).join("")}
                        </span>
                      </div>
                      <div>
                        <p className="text-sm font-semibold font-display">{t.name}</p>
                        <p className="text-[11px] text-muted-foreground">{t.role}</p>
                      </div>
                    </div>
                    <div className="flex gap-0.5 mb-3">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <Star key={s} className="h-3.5 w-3.5 fill-accent text-accent" />
                      ))}
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed italic">
                      "{t.quote}"
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════ COURSES ═══════════════ */}
      <CoursesSection />

      {/* ═══════════════ FAQ ═══════════════ */}
      <TestimonialsSection />

      {/* ═══════════════ FAQ ═══════════════ */}
      <FAQSection />

      {/* ═══════════════ LOCATION ═══════════════ */}
      <LocationSection />

      {/* ═══════════════ FINAL CTA ═══════════════ */}
      <section dir="ltr" className="gradient-primary py-24 md:py-32 relative overflow-hidden">
        {/* Decorative shapes + floating particles */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute -top-20 -left-20 w-80 h-80 rounded-full bg-primary-foreground/5 blur-3xl" />
          <div className="absolute -bottom-20 -right-20 w-96 h-96 rounded-full bg-primary-foreground/5 blur-3xl" />
          {[...Array(10)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1.5 h-1.5 rounded-full bg-primary-foreground/10"
              style={{ left: `${8 + i * 10}%`, top: `${15 + (i % 4) * 20}%` }}
              animate={{
                y: [0, -35, 0],
                opacity: [0.2, 0.6, 0.2],
                scale: [1, 1.4, 1],
              }}
              transition={{
                duration: 4 + i * 0.5,
                repeat: Infinity,
                delay: i * 0.5,
                ease: "easeInOut",
              }}
            />
          ))}
        </div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <FadeInUp>
            <div className="flex justify-center mb-6">
              <motion.div
                className="h-20 w-20 rounded-2xl bg-primary-foreground/15 flex items-center justify-center backdrop-blur-sm border border-primary-foreground/10"
                animate={{ rotate: [0, 5, -5, 0], scale: [1, 1.08, 1] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              >
                <GraduationCap className="h-10 w-10 text-primary-foreground" />
              </motion.div>
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-primary-foreground font-display leading-tight">
              Ready to Start Your<br className="hidden sm:block" /> English Journey?
            </h2>
            <p className="mx-auto mt-5 max-w-lg text-primary-foreground/80 text-lg">
              Join hundreds of students at The English Club — Alexandria's premier English language school.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3">
              <Link to="/signup">
                <Button size="lg" variant="secondary" className="rounded-full px-8 font-semibold font-display h-13 text-base hover:scale-[1.03] transition-transform shadow-lg">
                  Sign Up Free <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" onClick={(event) => openWhatsAppUrl(WHATSAPP_URL, event)}>
                <Button size="lg" variant="outline" className="rounded-full px-8 font-semibold font-display h-13 text-base border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 hover:scale-[1.03] transition-all">
                  <MessageCircle className="mr-2 h-4 w-4" /> WhatsApp Us
                </Button>
              </a>
              <Link to="/apply-teacher">
                <Button size="lg" variant="outline" className="rounded-full px-8 font-semibold font-display h-13 text-base border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 hover:scale-[1.03] transition-all">
                  <GraduationCap className="mr-2 h-4 w-4" /> Apply as a Teacher
                </Button>
              </Link>
            </div>
            <div className="mt-8 flex items-center justify-center gap-3">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.key}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`The English Club on ${social.label}`}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-primary-foreground/25 text-primary-foreground/80 transition-all hover:scale-105 hover:bg-primary-foreground/10 hover:text-primary-foreground"
                >
                  {social.key === "facebook" ? <Facebook className="h-4 w-4" /> : <Instagram className="h-4 w-4" />}
                  <span className="sr-only">{social.label}</span>
                </a>
              ))}
            </div>
          </FadeInUp>
        </div>
      </section>
      
      <ScrollToTopButton />
    </div>
  );
}
