import ExamPreparationCoursePlan from "@/components/lesson/ExamPreparationCoursePlan";
import { Link, useParams } from "react-router-dom";
import { ChevronLeft, MessageCircle, CheckCircle2, PlayCircle, ArrowRight, BookOpen, Headphones, PenLine, Mic2, ClipboardList } from "lucide-react";
import { motion } from "framer-motion";
import { FadeInUp, staggerContainer, staggerItem } from "@/components/AnimatedSection";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { categories } from "@/data/course-categories";
import { getCourseImage } from "@/data/course-images";
import { lessons } from "@/data/lessons";
import { useCourseProgress } from "@/hooks/useCourseProgress";
import CourseProgress from "@/components/CourseProgress";
import { useMemo, useState, useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { getWhatsAppUrl, openWhatsAppUrl } from "@/lib/whatsapp";

const WHATSAPP_URL = getWhatsAppUrl();

// Map course names to lesson level IDs
const courseLevelMap: Record<string, string> = {
  // Communication
  "Speaking & Conversation Practice": "speaking",
  "Listening Skills": "listening",
  "Pronunciation & Accent Training": "pronunciation",
  "Fluency Development": "fluency",
  // Writing
  "English Writing Basics": "writing",
  "Academic Writing": "academic-writing",
  "Creative Writing": "writing",
  "Business Writing": "writing",
  "Email Writing": "writing",
  // Grammar
  "English Grammar (Basic → Advanced)": "grammar-course",
  "Tenses Mastery": "grammar-course",
  "Sentence Structure": "grammar-course",
  // Exam Prep (all map to same level)
  "📖 Reading Skills": "exam-prep-six-week",
  "🎧 Listening Skills": "exam-prep-six-week",
  "✍️ Writing Skills": "exam-prep-six-week",
  "🗣️ Speaking Skills": "exam-prep-six-week",
  "📋 Exam Overview & Strategies": "exam-prep-six-week",
  "🎓 IELTS, TOEFL & Cambridge Prep": "exam-prep",
  // Professional
  "Business English": "business",
  "English for Interviews": "professional",
  "Workplace Communication": "professional",
  "Presentation Skills": "professional",
  // Core
  "General English (A1–C2)": "a1",
  "English for Beginners": "reading",
  "Intensive English Course": "a2",
  "Intermediate English": "b1",
  "Advanced English": "c1",
  "Upper-Intermediate English (B2)": "b2",
  "Proficiency English (C2)": "c2",
  "English Phonics": "phonics",
  // Reading & Vocabulary
  "Reading Comprehension": "reading-comp",
  "Vocabulary Building": "vocab-build",
  "Idioms & Expressions": "idioms",
  "Phrasal Verbs Course": "phrasal",
  // Interactive
  "English through Movies & Series": "movies",
  "English through Stories": "stories",
  "Real-life Conversation Practice": "real-life",
  "Slang & Everyday English": "slang",
  // Specialized
  "English for Travel": "travel",
  "English for Kids": "kids",
  "English for Teenagers": "teens",
  "Medical English": "medical",
  "Engineering English": "engineering",
  "Safety English": "safety",
  "IT English": "it-english",
  "Web Development English": "web-development",
  "ESP (Specific Purposes)": "professional",
  // New courses
  "English through Music": "music",
  "The Perfect Recorder Method": "recorder",
  "English through News": "news",
  "Legal English": "legal",
  "Hospitality English": "hospitality",
  "Customer Service English": "customer-service",
  "Conversation Practice": "conversation",
  "English for Social Media": "social-media",
  "English for Healthcare": "healthcare",
  "English for Finance": "finance",
  "English for Aviation": "aviation",
  "Public School English": "egyptian-public",
  "National School English": "egyptian-national",
  "International School English": "egyptian-international",
  // Spanish A1–C2 (Cervantes-style)
  "Español A1.1 — Getting Started": "es-a1",
  "Español A1.2 — Everyday Life": "es-a1",
  "Español A1.3 — Living and Traveling": "es-a1",
  "Español A2.1 — Personal Experiences": "es-a2",
  "Español A2.2 — Society and Services": "es-a2",
  "Español A2.3 — Life Events": "es-a2",
  "Español B1.1 — Communication": "es-b1",
  "Español B1.2 — Lifestyle": "es-b1",
  "Español B1.3 — Culture and Society": "es-b1",
  "Español B1.4 — Opinions and Discussions": "es-b1",
  "Español B2.1 — Modern Society": "es-b2",
  "Español B2.2 — Professional Spanish": "es-b2",
  "Español B2.3 — Critical Thinking": "es-b2",
  "Español B2.4 — Academic and Cultural Spanish": "es-b2",
  "Español C1.1 — Advanced Communication": "es-c1",
  "Español C1.2 — Academic and Professional Language": "es-c1",
  "Español C1.3 — Business and Leadership": "es-c1",
  "Español C1.4 — Literature and Arts": "es-c1",
  "Español C1.5 — Global Issues": "es-c1",
  "Español C1.6 — DELE C1 Preparation": "es-c1",
  // German A1–C2 (Goethe-Institut)
  "Deutsch A1 — Goethe-Zertifikat": "de-a1",
  "Deutsch A2 — Goethe-Zertifikat": "de-a2",
  "Deutsch B1 — Goethe-Zertifikat": "de-b1",
  "Deutsch B2 — Goethe-Zertifikat": "de-b2",
  "Deutsch C1 — Goethe-Zertifikat": "de-c1",
  "Deutsch C2 — Großes Deutsches Sprachdiplom": "de-c2",
  // Italian A1–C2 (CILS/CELI)
  "Italiano A1 — CILS/CELI": "it-a1",
  "Italiano A2 — CILS/CELI": "it-a2",
  "Italiano B1 — CILS/CELI": "it-b1",
  "Italiano B2 — CILS/CELI": "it-b2",
  "Italiano C1 — CILS/CELI": "it-c1",
  "Italiano C2 — CILS/CELI": "it-c2",
  // Arabic Speech Therapy — التخاطب
  "المستوى الأول — الانتباه والتواصل": "ar-th-1",
  "المستوى الثاني — اللغة الاستقبالية": "ar-th-2",
  "المستوى الثالث — اللغة التعبيرية": "ar-th-3",
  "المستوى الرابع — المفاهيم الأساسية": "ar-th-4",
  "المستوى الخامس — النطق (Articulation)": "ar-th-5",
  "المستوى السادس — القواعد اللغوية": "ar-th-6",
  "المستوى السابع — المهارات الاجتماعية": "ar-th-7",
  "المستوى الثامن — الاستعداد الأكاديمي": "ar-th-8",
  // Arabic Speech Therapy Books — علاج التخاطب مبني على المراجع
  "كتاب 1 — اضطرابات التواصل بين النظرية والتطبيق": "ar-sp-1",
  "كتاب 2 — الاضطرابات الصوتية": "ar-sp-2",
  "كتاب 3 — مشكلات الكلام واللجلجة": "ar-sp-3",
  "كتاب 4 — اضطرابات النطق والكلام": "ar-sp-4",
  "كتاب 5 — مشكلات التواصل اللغوي": "ar-sp-5",
  "كتاب 6 — النيروسيكولوجيا واللغة": "ar-sp-6",
  "كتاب 7 — مهارات الاتصال اللغوي": "ar-sp-7",
  "كتاب 8 — مدخل علم اللغة واضطرابها": "ar-sp-8",
  "كتاب 9 — الاضطرابات النطقية الفونولوجية": "ar-sp-9",
  "كتاب 10 — تنمية المهارات اللغوية لأطفال ما قبل المدرسة": "ar-sp-10",
  // Arabic Drawing — دورة الرسم
  "المرحلة الأولى — أساسيات الرسم": "ar-draw-1",
  "المرحلة الثانية — رسم الأشياء البسيطة": "ar-draw-2",
  "المرحلة الثالثة — الشخصيات والوجوه": "ar-draw-3",
  "المرحلة الرابعة — الطبيعة والمناظر": "ar-draw-4",
  "المرحلة الخامسة — الظل والإضاءة": "ar-draw-5",
  "المرحلة السادسة — الإبداع والمشاريع": "ar-draw-6",
  // Arabic Music — منهج الموسيقى
  "المستوى الأول — أساسيات الموسيقى": "ar-mus-1",
  "المستوى الثاني — الإيقاع": "ar-mus-2",
  "المستوى الثالث — الغناء": "ar-mus-3",
  "المستوى الرابع — العزف الأساسي": "ar-mus-4",
  "المستوى الخامس — القراءة الموسيقية": "ar-mus-5",
  "المستوى السادس — الهارموني والتأليف": "ar-mus-6",
};

function getCourseHasLessons(courseName: string): boolean {
  const levelId = courseLevelMap[courseName];
  if (!levelId) return false;
  return Object.keys(lessons).some((k) => k.startsWith(`${levelId}-`));
}

function getCourseLessonCount(courseName: string): number {
  const levelId = courseLevelMap[courseName];
  if (!levelId) return 0;
  return Object.keys(lessons).filter((k) => k.startsWith(`${levelId}-`)).length;
}


export default function CategoryDetail() {
  const { categorySlug } = useParams();
  const cat = categories.find((c) => c.slug === categorySlug);

  // Compute level IDs and lesson counts for progress tracking
  const { levelIds, lessonCounts } = useMemo(() => {
    const ids: string[] = [];
    const counts: Record<string, number> = {};
    if (cat) {
      cat.courses.forEach((course) => {
        const levelId = courseLevelMap[course.name];
        if (levelId && !ids.includes(levelId)) {
          ids.push(levelId);
          counts[levelId] = Object.keys(lessons).filter((k) => k.startsWith(`${levelId}-`)).length;
        }
      });
    }
    return { levelIds: ids, lessonCounts: counts };
  }, [cat]);

  const { progress } = useCourseProgress(levelIds, lessonCounts);

  if (!cat) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-semibold">Category not found</h1>
        <Link to="/courses" className="mt-4 inline-block text-primary hover:underline">← Back to courses</Link>
      </div>
    );
  }

  return (
    <div className="overflow-x-hidden">
      {/* Header */}
      <section className="border-b">
        <div className="container mx-auto max-w-5xl px-4 py-8 md:py-10">
          <Link to="/courses" className="mb-5 inline-flex min-h-10 items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground">
            <ChevronLeft className="h-4 w-4 rtl:rotate-180" /> Back to all courses
          </Link>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="grid items-center gap-6 md:grid-cols-[1fr_280px]"
          >
            <div className="min-w-0">
              <h1 className="text-2xl font-semibold md:text-3xl">{cat.title}</h1>
              <p className="mt-2 max-w-xl text-muted-foreground">{cat.description}</p>
              <p className="mt-3 text-sm text-muted-foreground">{cat.courses.length} courses available</p>
            </div>
            <img src={cat.image} alt={cat.title} className="hidden aspect-[4/3] w-full rounded-2xl border object-cover md:block" />
          </motion.div>
        </div>
      </section>

      {/* Exam Prep — Custom Skill-Based Layout */}
      {categorySlug === "exam-prep" ? (
        <ExamPreparationCoursePlan />
      ) : (
      <section className="py-10 md:py-12">
        <div className="container mx-auto px-4 max-w-5xl">
          <FadeInUp>
            <h2 className="mb-5 text-lg font-semibold">Choose a course to start</h2>
          </FadeInUp>

           <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="show"
            className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
          >
            {cat.courses.map((course, i) => {
              const hasLessons = getCourseHasLessons(course.name);
              const lessonCount = getCourseLessonCount(course.name);
              const levelId = courseLevelMap[course.name];
              const hasModules = Array.isArray(course.modules) && course.modules.length > 0;
              const coursePath = hasModules
                ? `/curriculum/${cat.slug}/${i}`
                : course.name === "English for Kids"
                ? "/courses/kids"
                : course.name === "English through Stories"
                ? "/courses/stories"
                : course.name === "English through Movies & Series"
                ? "/courses/movies"
                : hasLessons
                ? `/courses/${levelId}`
                : `/courses/${levelId || cat.slug}`;

              return (
                <motion.div key={course.name} variants={staggerItem}>
                  <Link to={coursePath} className="group flex h-full flex-col overflow-hidden rounded-xl border bg-card transition-colors hover:border-primary/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
                    {/* Course Image */}
                    <img
                      src={getCourseImage(course.name, cat.image)}
                      alt={course.name}
                      loading="lazy"
                      className="h-36 w-full object-cover"
                    />
                    {/* Content */}
                    <div className="flex flex-1 flex-col p-4">
                      <h3 className="text-base font-semibold leading-snug group-hover:text-primary">{course.name}</h3>
                      {hasLessons && (
                        <p className="mt-1 text-sm text-muted-foreground">{lessonCount} lessons</p>
                      )}
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground line-clamp-2">{course.description}</p>
                      {course.topics && course.topics.length > 0 && (
                        <div className="mt-3 flex flex-wrap gap-1.5">
                          {course.topics.map((topic) => (
                            <span key={topic} className="rounded-md bg-muted px-2 py-0.5 text-xs text-muted-foreground">
                              {topic}
                            </span>
                          ))}
                        </div>
                      )}
                      {/* Progress Bar */}
                      {hasLessons && levelId && progress[levelId] && progress[levelId].completed > 0 && (
                        <div className="mt-4">
                          <CourseProgress
                            variant="card"
                            data={{
                              completed: progress[levelId].completed,
                              total: progress[levelId].total,
                              lastLesson: progress[levelId].lastLesson,
                              lastAt: progress[levelId].lastAt,
                            }}
                          />
                        </div>
                      )}
                      <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-medium text-primary">
                        Start learning
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5" />
                      </span>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </motion.div>

          {/* CTA */}
          <FadeInUp delay={0.2}>
            <div className="mt-10 flex flex-col gap-4 rounded-xl border bg-card p-5 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm text-muted-foreground">Not sure which course is right for you?</p>
              <div className="flex flex-col gap-2 sm:flex-row">
                <Link to="/placement-test">
                  <Button variant="outline" className="w-full sm:w-auto">
                    Take placement test
                  </Button>
                </Link>
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" onClick={(event) => openWhatsAppUrl(WHATSAPP_URL, event)}>
                  <Button className="w-full sm:w-auto">
                    <MessageCircle className="me-2 h-4 w-4" />
                    Ask us on WhatsApp
                  </Button>
                </a>
              </div>
            </div>
          </FadeInUp>
        </div>
      </section>
      )}
    </div>
  );
}
