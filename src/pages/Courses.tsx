import { Link, useNavigate, useParams } from "react-router-dom";
import { ChevronRight, ChevronLeft, BookOpen, ArrowRight, GraduationCap, Phone, CheckCircle2, Sparkles, Lock, Clock, Award, Download, Brain, Mic2, Target, BookMarked, PenLine, Search, X, School, BriefcaseBusiness } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { useMemo, useState, useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { lessons } from "@/data/lessons";
import { FadeInUp, staggerContainer, staggerItem } from "@/components/AnimatedSection";
import { categories } from "@/data/course-categories";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { useCourseProgress } from "@/hooks/useCourseProgress";
import ContinueLearning from "@/components/ContinueLearning";
import { useSlideProgressMap } from "@/hooks/useSlideProgress";
import CourseProgress from "@/components/CourseProgress";
import { notifyAdmins } from "@/lib/notifications";
import { customerServiceModules } from "@/data/customer-service-workplace";
import { getLevelAssessment } from "@/data/level-assessments";
import { getExamParts, hasLevelExams, stageStatus, type ExamResult } from "@/lib/level-exams";
import { generateCourseCertificate } from "@/lib/generate-course-certificate";

function CardProgress({
  p,
  accent = "primary",
}: {
  p: { completed: number; total: number; percentage: number; lastLesson?: number; lastAt?: string };
  accent?: "primary" | "amber";
}) {
  return (
    <div className="mt-3">
      <CourseProgress
        data={{ completed: p.completed, total: p.total, lastLesson: p.lastLesson, lastAt: p.lastAt }}
        accent={accent}
        variant="card"
        showEmpty
      />
    </div>
  );
}

import readingImg from "@/assets/levels/reading.jpg";
import kidsImg from "@/assets/levels/kids.jpg";
import phonicsImg from "@/assets/levels/phonics.jpg";
import a1Img from "@/assets/levels/a1.jpg";
import a2Img from "@/assets/levels/a2.jpg";
import b1Img from "@/assets/levels/b1.jpg";
import b2Img from "@/assets/levels/b2.jpg";
import c1Img from "@/assets/levels/c1.jpg";
import c2Img from "@/assets/levels/c2.jpg";
import schoolEnglishImg from "@/assets/classroom-aerial.jpg";

type Level = { id: string; label: string; sublabel: string; lessons: number; description: string; color: string; image: string };

const introductory: Level = {
  id: "reading", label: "English Reading Course",
  sublabel: "Alphabet → Phonics → Sight Words → Short Sentences → Critical Reading",
  lessons: 20, description: "Build foundational reading skills from scratch",
  color: "from-rose-500 to-orange-500", image: readingImg,
};

const kidsLevel: Level = {
  id: "kids", label: "English for Kids (A1 → A2)",
  sublabel: "Colors → Animals → Family → Food → Numbers → Past & Future → Comparing → Storytelling",
  lessons: 30, description: "Fun, interactive lessons for young learners aged 5-10 — Stage 1 builds first words, Stage 2 takes them up to A2",
  color: "from-amber-400 to-pink-500", image: kidsImg,
};


const phonicsLevel: Level = {
  id: "phonics", label: "English Phonics Course",
  sublabel: "Letter Sounds → Blends → Digraphs → Magic e → Vowel Teams → Silent Letters",
  lessons: 20, description: "The complete English phonics code, taught step by step until every sound is mastered",
  color: "from-sky-500 to-indigo-500", image: phonicsImg,
};

const cefrLevels: Level[] = [
  { id: "a1", label: "A1", sublabel: "Beginner", lessons: 20, description: "Greetings, numbers, family, weather, hobbies, health, feelings", color: "from-emerald-400 to-emerald-600", image: a1Img },
  { id: "a2", label: "A2", sublabel: "Elementary", lessons: 20, description: "Daily routines, past tense, travel, restaurants, technology, environment", color: "from-teal-400 to-teal-600", image: a2Img },
  { id: "b1", label: "B1", sublabel: "Intermediate", lessons: 20, description: "Opinions, careers, media, health, education, social issues", color: "from-blue-400 to-blue-600", image: b1Img },
  { id: "b2", label: "B2", sublabel: "Upper-Intermediate", lessons: 20, description: "Passive voice, globalisation, science, art, ethics, digital society", color: "from-indigo-400 to-indigo-600", image: b2Img },
  { id: "c1", label: "C1", sublabel: "Advanced", lessons: 20, description: "Philosophy, sociolinguistics, environmental policy, psychology, academic writing", color: "from-violet-400 to-violet-600", image: c1Img },
  { id: "c2", label: "C2", sublabel: "Proficiency", lessons: 20, description: "Rhetoric, translation, corpus linguistics, discourse analysis, language & identity", color: "from-purple-400 to-purple-600", image: c2Img },
];

const egyptianSchoolTracks = [
  {
    title: "Public School English",
    levelId: "egyptian-public",
    audience: "Egyptian Ministry curriculum support",
    description: "Step-by-step English support for government school students with Arabic-friendly explanations, workbook practice, and exam revision.",
    books: ["Primary English Book", "Preparatory English Book", "Secondary Exam Book"],
    ministryBooks: [
      { stage: "Primary", grades: "Grade 4 → Grade 6", books: "Connect / Ministry English Student Book + Workbook" },
      { stage: "Preparatory", grades: "Prep 1 → Prep 3", books: "New Hello! / Ministry English Student Book + Workbook" },
      { stage: "Secondary", grades: "Secondary 1 → Secondary 3", books: "Ministry English curriculum + exam revision book" },
    ],
    skills: ["Unit vocabulary", "Grammar drills", "Reading passages", "Model answers"],
  },
  {
    title: "National School English",
    levelId: "egyptian-national",
    audience: "National curriculum learners",
    description: "Stronger reading, writing, grammar, and school exam preparation for students who need confident classroom performance.",
    books: ["National Reader", "Grammar Builder", "Writing Portfolio"],
    ministryBooks: [
      { stage: "Primary", grades: "Grade 4 → Grade 6", books: "Connect Plus / school English book + workbook practice" },
      { stage: "Preparatory", grades: "Prep 1 → Prep 3", books: "National English reader + Ministry-aligned grammar book" },
      { stage: "Secondary", grades: "Secondary 1 → Secondary 3", books: "National school English + Thanaweya-style writing and comprehension" },
    ],
    skills: ["Comprehension", "Paragraph writing", "School projects", "Term revision"],
  },
  {
    title: "International School English",
    levelId: "egyptian-international",
    audience: "British, American, IB-style support",
    description: "Advanced English for international-school students with literature, academic writing, presentations, and critical thinking.",
    books: ["Literature Companion", "Academic Writing Book", "Presentation Workbook"],
    ministryBooks: [
      { stage: "Lower School", grades: "Grade 4 → Grade 6", books: "School reader + vocabulary workbook mapped to Egyptian grade skills" },
      { stage: "Middle School", grades: "Grade 7 → Grade 9", books: "Literature companion + grammar and writing workbook" },
      { stage: "High School", grades: "Grade 10 → Grade 12", books: "Academic writing, presentation, and exam-prep book" },
    ],
    skills: ["Literary analysis", "Essay structure", "Research language", "Speaking tasks"],
  },
];

const publicSchoolFeatureSets = [
  {
    title: "Lessons & Workbook",
    subtitle: "Book-by-book classroom practice",
    icon: BookMarked,
    items: [
      "Unit vocabulary and Arabic-supported meaning checks",
      "Workbook grammar drills after every reading skill",
      "Reading passages with comprehension and model answers",
      "Paragraph, email, dialogue, and story-writing practice",
    ],
  },
  {
    title: "Exams & Revision",
    subtitle: "Term-ready assessment practice",
    icon: Target,
    items: [
      "Monthly quizzes based on ministry-style question formats",
      "Term 1 and Term 2 revision packs",
      "Reading, grammar, writing, and vocabulary mock exams",
      "Model-answer correction points for full-mark responses",
    ],
  },
  {
    title: "Teacher Tools",
    subtitle: "Classroom delivery support",
    icon: GraduationCap,
    items: [
      "Weekly lesson-plan checklist for the selected stage",
      "Homework review flow with answer-discussion prompts",
      "Attendance, participation, and weak-skill follow-up ideas",
      "Printable yearly reading/workbook plan PDF",
    ],
  },
  {
    title: "Student Tools",
    subtitle: "Home study and parent follow-up",
    icon: Brain,
    items: [
      "Self-study checklist for each book unit",
      "Vocabulary notebook, spelling, and reading-log routine",
      "Progress tracking through lesson completion",
      "Practice downloads for revision before school exams",
    ],
  },
];

const publicStageCurriculum = {
  Primary: [
    "Connect themes: identity, school life, family, community, food, nature, and daily routines",
    "Phonics, spelling, picture-supported reading, short writing, and workbook completion",
    "Simple grammar: present simple, can/can't, there is/are, prepositions, and question words",
  ],
  Preparatory: [
    "New Hello-style units: reading texts, dialogues, vocabulary sets, grammar presentation, and workbook drills",
    "Skills: comprehension, sentence transformation, paragraph writing, listening tasks, and speaking functions",
    "Exam focus: vocabulary choice, grammar accuracy, reading questions, and guided writing",
  ],
  Secondary: [
    "Secondary English units: reading passages, language notes, critical vocabulary, translation-style support, and writing",
    "Skills: inference, essay/paragraph development, summary ideas, grammar review, and exam timing",
    "Exam focus: ministry-style comprehension, language functions, writing task planning, and model answers",
  ],
};

// CEFR sub-level breakdown for Spanish courses (Cervantes-style)
// Maps a level id to ordered sub-level bands (label, subtitle, first & last lesson numbers).
const SUB_LEVEL_GROUPS: Record<string, { code: string; title: string; from: number; to: number }[]> = {
  "phonics": [
    { code: "Stage 1", title: "Letter Sounds & Blending", from: 1, to: 5 },
    { code: "Stage 2", title: "Blends & Digraphs", from: 6, to: 9 },
    { code: "Stage 3", title: "Long Vowels & Vowel Teams", from: 10, to: 13 },
    { code: "Stage 4", title: "r-Controlled & Diphthongs", from: 14, to: 17 },
    { code: "Stage 5", title: "Advanced Code & Fluency", from: 18, to: 20 },
  ],
  "customer-service": [
    { code: "Module 1", title: "Customer Care Foundations", from: 1, to: 5 },
    { code: "Module 2", title: "Communication Channels & Solutions", from: 6, to: 10 },
    { code: "Module 3", title: "Operations, Quality & Inclusion", from: 11, to: 15 },
    { code: "Module 4", title: "Professional Growth & Capstone", from: 16, to: 20 },
  ],
  "hospitality": [
    { code: "A2.1", title: "Guest Service Foundations", from: 1, to: 5 },
    { code: "A2.2", title: "Rooms, Dining & Directions", from: 6, to: 10 },
    { code: "B1.1", title: "Events, Safety & Guest Care", from: 11, to: 15 },
    { code: "B1.2", title: "Reviews, Sales & Guest Journeys", from: 16, to: 20 },
  ],
  "healthcare": [
    { code: "B1.1", title: "Patient Communication", from: 1, to: 5 },
    { code: "B1.2", title: "Care, Medication & Follow-up", from: 6, to: 10 },
    { code: "B2.1", title: "Clinical Team Communication", from: 11, to: 15 },
    { code: "B2.2", title: "Safety, Ethics & Patient Journey", from: 16, to: 20 },
  ],
  "it-english": [
    { code: "B1.1", title: "Support & Product Foundations", from: 1, to: 5 },
    { code: "B1.2", title: "Documentation, Security & Data", from: 6, to: 10 },
    { code: "B2.1", title: "Engineering Collaboration", from: 11, to: 15 },
    { code: "C1.1", title: "Technical Leadership & Delivery", from: 16, to: 20 },
  ],
  "a1": [
    { code: "A1.1", title: "Getting Started", from: 1, to: 7 },
    { code: "A1.2", title: "Everyday Life", from: 8, to: 14 },
    { code: "A1.3", title: "Living and Interacting", from: 15, to: 20 },
  ],
  "it-a1": [
    { code: "A1.1", title: "Primi Passi", from: 1, to: 7 },
    { code: "A1.2", title: "Vita Quotidiana", from: 8, to: 14 },
    { code: "A1.3", title: "Vivere e Viaggiare", from: 15, to: 20 },
  ],
  "de-a1": [
    { code: "A1.1", title: "Erste Schritte", from: 1, to: 7 },
    { code: "A1.2", title: "Alltag", from: 8, to: 14 },
    { code: "A1.3", title: "Leben und Reisen", from: 15, to: 20 },
  ],
  "de-a2": [
    { code: "A2.1", title: "Persönliche Erfahrungen", from: 1, to: 7 },
    { code: "A2.2", title: "Gesellschaft und Dienstleistungen", from: 8, to: 14 },
    { code: "A2.3", title: "Lebensereignisse", from: 15, to: 20 },
  ],
  "de-b1": [
    { code: "B1.1", title: "Kommunikation", from: 1, to: 5 },
    { code: "B1.2", title: "Lebensstil", from: 6, to: 10 },
    { code: "B1.3", title: "Kultur und Gesellschaft", from: 11, to: 15 },
    { code: "B1.4", title: "Meinungen und Diskussionen", from: 16, to: 20 },
  ],
  "de-b2": [
    { code: "B2.1", title: "Moderne Gesellschaft", from: 1, to: 5 },
    { code: "B2.2", title: "Berufliches Deutsch", from: 6, to: 10 },
    { code: "B2.3", title: "Kritisches Denken", from: 11, to: 15 },
    { code: "B2.4", title: "Akademisches und Kulturelles Deutsch", from: 16, to: 20 },
  ],
  "de-c1": [
    { code: "C1.1", title: "Fortgeschrittene Kommunikation", from: 1, to: 4 },
    { code: "C1.2", title: "Akademische Sprache", from: 5, to: 7 },
    { code: "C1.3", title: "Business und Führung", from: 8, to: 11 },
    { code: "C1.4", title: "Literatur und Kunst", from: 12, to: 14 },
    { code: "C1.5", title: "Globale Themen", from: 15, to: 17 },
    { code: "C1.6", title: "Goethe C1 Prüfungsvorbereitung", from: 18, to: 20 },
  ],
  "it-a2": [
    { code: "A2.1", title: "Esperienze Personali", from: 1, to: 7 },
    { code: "A2.2", title: "Società e Servizi", from: 8, to: 14 },
    { code: "A2.3", title: "Eventi della Vita", from: 15, to: 20 },
  ],
  "it-b1": [
    { code: "B1.1", title: "Comunicazione", from: 1, to: 5 },
    { code: "B1.2", title: "Stile di Vita", from: 6, to: 10 },
    { code: "B1.3", title: "Cultura e Società", from: 11, to: 15 },
    { code: "B1.4", title: "Opinioni e Discussioni", from: 16, to: 20 },
  ],
  "it-b2": [
    { code: "B2.1", title: "Società Moderna", from: 1, to: 5 },
    { code: "B2.2", title: "Italiano Professionale", from: 6, to: 10 },
    { code: "B2.3", title: "Pensiero Critico", from: 11, to: 15 },
    { code: "B2.4", title: "Italiano Accademico e Culturale", from: 16, to: 20 },
  ],
  "it-c1": [
    { code: "C1.1", title: "Comunicazione Avanzata", from: 1, to: 4 },
    { code: "C1.2", title: "Linguaggio Accademico", from: 5, to: 7 },
    { code: "C1.3", title: "Business e Leadership", from: 8, to: 11 },
    { code: "C1.4", title: "Letteratura e Arti", from: 12, to: 14 },
    { code: "C1.5", title: "Questioni Globali", from: 15, to: 17 },
    { code: "C1.6", title: "Preparazione CILS C1", from: 18, to: 20 },
  ],
  "es-a1": [
    { code: "A1.1", title: "Getting Started", from: 1, to: 7 },
    { code: "A1.2", title: "Everyday Life", from: 8, to: 14 },
    { code: "A1.3", title: "Living and Traveling", from: 15, to: 20 },
  ],
  "es-a2": [
    { code: "A2.1", title: "Personal Experiences", from: 1, to: 7 },
    { code: "A2.2", title: "Society and Services", from: 8, to: 14 },
    { code: "A2.3", title: "Life Events", from: 15, to: 20 },
  ],
  "es-b1": [
    { code: "B1.1", title: "Communication", from: 1, to: 5 },
    { code: "B1.2", title: "Lifestyle", from: 6, to: 10 },
    { code: "B1.3", title: "Culture and Society", from: 11, to: 15 },
    { code: "B1.4", title: "Opinions and Discussions", from: 16, to: 20 },
  ],
  "es-b2": [
    { code: "B2.1", title: "Modern Society", from: 1, to: 5 },
    { code: "B2.2", title: "Professional Spanish", from: 6, to: 10 },
    { code: "B2.3", title: "Critical Thinking", from: 11, to: 15 },
    { code: "B2.4", title: "Academic and Cultural Spanish", from: 16, to: 20 },
  ],
  "es-c1": [
    { code: "C1.1", title: "Advanced Communication", from: 1, to: 4 },
    { code: "C1.2", title: "Academic and Professional Language", from: 5, to: 7 },
    { code: "C1.3", title: "Business and Leadership", from: 8, to: 11 },
    { code: "C1.4", title: "Literature and Arts", from: 12, to: 14 },
    { code: "C1.5", title: "Global Issues", from: 15, to: 17 },
    { code: "C1.6", title: "DELE C1 Preparation", from: 18, to: 20 },
  ],
};

function ExamCard({ part, levelId, levelLabel, result, locked, studentName }: { part: ReturnType<typeof getExamParts>[number]; levelId: string; levelLabel: string; result?: ExamResult; locked: boolean; studentName: string }) {
  const status = stageStatus(result, part.stage);
  const isFinal = part.stage === 3;
  const pct = result ? Math.round((result.score / result.total_questions) * 100) : null;
  const statusText = {
    "not-taken": isFinal ? "Part 1 on the website, part 2 with your teacher. 60% needed in both." : `Covers lessons ${part.from}–${part.to}. Pass with 60% to open the next part.`,
    failed: `Your score: ${pct}%. You need 60% — review and try again.`,
    passed: isFinal ? `Website ${pct}% · Teacher ${result?.teacher_score}% — level complete!` : `Passed with ${pct}%. Next part unlocked.`,
    "awaiting-teacher": `Website part passed (${pct}%). Now finish part 2 with your teacher — they will enter your grade.`,
    "teacher-failed": `Website ${pct}% · Teacher ${result?.teacher_score}%. You need 60% in the teacher part — speak to your teacher.`,
  }[status];
  const done = status === "passed";
  return (
    <div className={`mt-3 border-l-4 p-4 sm:p-5 ${done ? "border-l-emerald-600 bg-emerald-50/60 dark:bg-emerald-950/20" : "border-l-destructive bg-muted/40"} border`}>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-background text-primary border">
            {done ? <CheckCircle2 className="h-5 w-5 text-emerald-600" /> : locked ? <Lock className="h-4 w-4" /> : <GraduationCap className="h-5 w-5" />}
          </div>
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-destructive">{isFinal ? "Final exam · certificate" : `End of month ${part.stage}`}</p>
            <h3 className="font-serif text-base font-bold">{part.title}</h3>
            <p className="mt-0.5 text-xs text-muted-foreground">{locked ? `Pass the Month ${part.stage - 1} exam first.` : statusText}</p>
            {result?.teacher_note && <p className="mt-1 text-xs italic text-muted-foreground">Teacher: “{result.teacher_note}”</p>}
          </div>
        </div>
        {!locked && (done && isFinal ? (
          <Button asChild className="shrink-0 gap-2"><Link to={`/courses/${levelId}/level-certificate`}><Download className="h-4 w-4" /> View certificate</Link>
          </Button>
        ) : (status === "not-taken" || status === "failed") ? (
          <Button asChild className="shrink-0 gap-2">
            <Link to={`/courses/${levelId}/exam/${part.stage}`}>{status === "failed" ? "Retake exam" : isFinal ? "Start part 1" : "Start exam"} <ArrowRight className="h-4 w-4" /></Link>
          </Button>
        ) : null)}
      </div>
    </div>
  );
}

function LevelLessons({ levelId, levelLabel }: { levelId: string; levelLabel: string }) {
  const navigate = useNavigate();
  const lessonKeys = Object.keys(lessons).filter((k) => k.startsWith(`${levelId}-`)).sort((a, b) => {
    const aNum = parseInt(a.split("-").pop() || "0");
    const bNum = parseInt(b.split("-").pop() || "0");
    return aNum - bNum;
  });
  const slideProgressMap = useSlideProgressMap(lessonKeys);

  // Fetch completed lessons for prerequisite locking & certificate
  const { user, role } = useAuth();
  const [completedLessons, setCompletedLessons] = useState<Set<number>>(new Set());
  const examParts = useMemo(() => getExamParts(levelId), [levelId]);
  const [examResults, setExamResults] = useState<Record<string, ExamResult>>({});
  const isStaff = role === "admin" || role === "teacher" || role === "secretary";
  useEffect(() => {
    if (!user || examParts.length === 0) return;
    supabase
      .from("level_assessment_results")
      .select("level_id, score, total_questions, passed, teacher_score, teacher_note")
      .eq("user_id", user.id)
      .in("level_id", examParts.map((p) => p.examId))
      .then(({ data }) => {
        const map: Record<string, ExamResult> = {};
        (data || []).forEach((r) => { map[r.level_id] = r as ExamResult; });
        setExamResults(map);
      });
  }, [user, examParts]);
  const stagePassed = (stage: number) => {
    const part = examParts.find((p) => p.stage === stage);
    return part ? stageStatus(examResults[part.examId], part.stage) === "passed" : true;
  };
  const schoolTrack = egyptianSchoolTracks.find((track) => track.levelId === levelId);
  const [selectedMinistryStage, setSelectedMinistryStage] = useState("");
  const selectedMinistryBook = schoolTrack?.ministryBooks.find((book) => book.stage === selectedMinistryStage) ?? schoolTrack?.ministryBooks[0];
  const selectedPublicStageDetails = levelId === "egyptian-public" && selectedMinistryBook
    ? publicStageCurriculum[selectedMinistryBook.stage as keyof typeof publicStageCurriculum]
    : undefined;

  useEffect(() => {
    if (!user) return;
    supabase
      .from("lesson_progress")
      .select("lesson_number")
      .eq("user_id", user.id)
      .eq("level_id", levelId)
      .eq("completed", true)
      .then(({ data }) => {
        if (data) setCompletedLessons(new Set(data.map((r) => r.lesson_number)));
      });
  }, [user, levelId]);

  useEffect(() => {
    setSelectedMinistryStage(schoolTrack?.ministryBooks[0]?.stage ?? "");
  }, [schoolTrack?.levelId]);

  // Notify admins the first time a signed-in student opens a course this session
  useEffect(() => {
    if (!user || !levelId) return;
    const key = `admin_notified_course_once_${user.id}_${levelId}`;
    const last = Number(localStorage.getItem(key) || 0);
    if (last) return;
    localStorage.setItem(key, String(Date.now()));
    const name = (user.user_metadata?.full_name as string) || user.email || "A student";
    notifyAdmins({
      title: "Course started 📚",
      message: `${name} started the ${levelLabel} course.`,
      type: "lesson",
      link: `/courses/${levelId}`,
    });
  }, [user, levelId, levelLabel]);

  const allCompleted = lessonKeys.length > 0 && completedLessons.size >= lessonKeys.length;
  const isIndustryCourse = ["customer-service", "hospitality", "healthcare", "it-english"].includes(levelId);

  const handleDownloadCertificate = async () => {
    const { generateCourseCertificate } = await import("@/lib/generate-course-certificate");
    const profile = user ? (await supabase.from("profiles").select("full_name").eq("id", user.id).maybeSingle()).data : null;
    generateCourseCertificate({
      courseName: levelLabel,
      studentName: profile?.full_name || "Student",
      lessonsCompleted: lessonKeys.length,
      totalLessons: lessonKeys.length,
      date: new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" }),
    });
  };

  const handleDownloadMinistryPlan = async () => {
    if (!schoolTrack || !selectedMinistryBook) return;
    const { generateMinistryWorkbookPlan } = await import("@/lib/generate-ministry-workbook-plan");
    generateMinistryWorkbookPlan({
      schoolSystem: schoolTrack.title,
      courseName: levelLabel,
      stage: selectedMinistryBook.stage,
      grades: selectedMinistryBook.grades,
      bookSeries: selectedMinistryBook.books,
      lessons: lessonKeys.map((key) => {
        const lesson = lessons[key];
        return {
          lessonNumber: lesson.lessonNumber,
          title: lesson.title,
          description: lesson.description,
        };
      }),
    });
  };

  return (
    <div className="container mx-auto max-w-3xl px-4 py-8 md:py-10">
      <Link to="/courses" className="mb-6 inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary transition-colors font-medium group">
        <ChevronLeft className="h-4 w-4 group-hover:-translate-x-0.5 transition-transform" /> Back to Courses
      </Link>
      <FadeInUp>
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-3 flex-wrap">
            <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1.5 text-xs font-semibold text-primary">
              <BookOpen className="h-3.5 w-3.5" />
              {lessonKeys.length} Lessons
            </div>
            {allCompleted && !isIndustryCourse && (
              <Button size="sm" variant="outline" onClick={handleDownloadCertificate} className="rounded-full gap-1.5 text-xs h-7 hover:bg-emerald-50 hover:border-emerald-300 hover:text-emerald-700 dark:hover:bg-emerald-950/20 dark:hover:border-emerald-700">
                <Download className="h-3 w-3" /> Download Certificate
              </Button>
            )}
            {isIndustryCourse && (
              <Button asChild size="sm" variant={allCompleted ? "default" : "outline"} className="rounded-full gap-1.5 text-xs h-7">
                <Link to={`/courses/${levelId}/certificate`}>
                  <Award className="h-3 w-3" /> {allCompleted ? "Open Certificate" : "Capstone Certificate"}
                </Link>
              </Button>
            )}
          </div>
          <h1 className="text-2xl md:text-3xl font-bold font-display">{levelLabel}</h1>
          {lessonKeys.length > 0 && (() => {
            const firstIncomplete = lessonKeys
              .map((k) => lessons[k].lessonNumber)
              .sort((a, b) => a - b)
              .find((n) => !completedLessons.has(n)) ?? 1;
            const isResume = completedLessons.size > 0 && !allCompleted;
            const progressPercent = Math.round((completedLessons.size / lessonKeys.length) * 100);
            return (
              <div className="mt-4 space-y-3">
                <div className="flex flex-wrap items-center gap-3">
                  <Link to={`/courses/${levelId}/${firstIncomplete}/slides`}>
                    <Button size="lg" className="rounded-full font-semibold gap-2 px-6 shadow-md">
                      <BookOpen className="h-4 w-4" />
                      {isResume ? `Resume — Lesson ${firstIncomplete}` : "Start Lesson 1"}
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </Link>
                  {completedLessons.size > 0 && (
                    <span className="text-xs text-muted-foreground">
                      {completedLessons.size} / {lessonKeys.length} completed
                    </span>
                  )}
                </div>
                {user && (
                  <div className="w-full max-w-md">
                    <div className="mb-1.5 flex items-center justify-between text-xs">
                      <span className="font-medium text-foreground">Course progress</span>
                      <span className="font-semibold text-primary">{progressPercent}%</span>
                    </div>
                    <Progress value={progressPercent} className="h-2.5" />
                  </div>
                )}
              </div>
            );
          })()}
          {levelId === "customer-service" && (
            <div className="mt-5 rounded-2xl border border-primary/20 bg-primary/5 p-4 sm:p-5">
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <BriefcaseBusiness className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-primary">A practical path to work</p>
                  <h2 className="mt-1 text-base font-bold text-foreground">Study, practise, then use it at work</h2>
                  <p className="mt-1 max-w-2xl text-sm leading-relaxed text-muted-foreground">Every lesson combines customer-service English, a realistic role-play and a written workplace task. Finish all 27 lessons to unlock your course certificate.</p>
                </div>
              </div>
              <div className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-5">
                {customerServiceModules.map((module) => {
                  const moduleDone = Array.from({ length: module.to - module.from + 1 }, (_, index) => module.from + index).filter((number) => completedLessons.has(number)).length;
                  return (
                    <div key={module.code} className="rounded-xl border border-border/70 bg-card p-3">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-primary">{module.code}</span>
                        <span className="text-[10px] tabular-nums text-muted-foreground">{moduleDone}/{module.to - module.from + 1}</span>
                      </div>
                      <p className="mt-1 text-xs font-semibold text-foreground">{module.title}</p>
                      <p className="mt-1 text-[11px] leading-relaxed text-muted-foreground">{module.outcome}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
          {schoolTrack && selectedMinistryBook && (
            <div className="mt-5 rounded-2xl border bg-card p-4 shadow-soft">
              <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-semibold uppercase tracking-wider text-primary">Ministry-style yearly plan</p>
                  <label htmlFor="ministry-stage" className="mt-2 block text-sm font-semibold text-foreground">
                    Select school stage
                  </label>
                  <select
                    id="ministry-stage"
                    value={selectedMinistryStage}
                    onChange={(event) => setSelectedMinistryStage(event.target.value)}
                    className="mt-2 h-10 w-full rounded-xl border border-input bg-background px-3 text-sm text-foreground outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-ring"
                  >
                    {schoolTrack.ministryBooks.map((book) => (
                      <option key={book.stage} value={book.stage}>
                        {book.stage} — {book.grades}
                      </option>
                    ))}
                  </select>
                  <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{selectedMinistryBook.books}</p>
                </div>
                <Button onClick={handleDownloadMinistryPlan} className="shrink-0 rounded-full font-semibold">
                  <Download className="h-4 w-4" /> Download PDF Plan
                </Button>
              </div>
            </div>
          )}
          {selectedPublicStageDetails && (
            <div className="mt-5 space-y-4">
              <div className="rounded-2xl border bg-muted/30 p-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-primary">Actual public-school curriculum match</p>
                <div className="mt-3 grid gap-3">
                  {selectedPublicStageDetails.map((detail) => (
                    <div key={detail} className="flex items-start gap-3 rounded-xl bg-card p-3 shadow-soft">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                      <p className="text-sm leading-relaxed text-muted-foreground">{detail}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="grid gap-3 md:grid-cols-2">
                {publicSchoolFeatureSets.map((feature) => {
                  const FeatureIcon = feature.icon;
                  return (
                    <div key={feature.title} className="rounded-2xl border bg-card p-4 shadow-soft">
                      <div className="flex items-start gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                          <FeatureIcon className="h-5 w-5" />
                        </div>
                        <div>
                          <h2 className="font-display text-base font-bold text-foreground">{feature.title}</h2>
                          <p className="text-xs text-muted-foreground">{feature.subtitle}</p>
                        </div>
                      </div>
                      <ul className="mt-4 space-y-2">
                        {feature.items.map((item) => (
                          <li key={item} className="flex items-start gap-2 text-xs leading-relaxed text-muted-foreground">
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
          {allCompleted && (
            <div className="mt-2 flex items-center gap-2 text-emerald-600 dark:text-emerald-400 text-sm font-semibold">
              <Award className="h-4 w-4" /> Course completed! 🎉
            </div>
          )}
        </div>
      </FadeInUp>
      {levelId === "phonics" && (
        <FadeInUp>
          <div className="mb-5 flex flex-col gap-3 rounded-2xl border border-primary/30 bg-gradient-to-br from-primary/10 to-accent/5 p-4 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-primary">Not sure where to start?</p>
              <p className="mt-1 text-sm text-muted-foreground">
                Take the 15-question phonics diagnostic and we'll place you in the right stage.
              </p>
            </div>
            <Button asChild className="shrink-0 rounded-full font-semibold">
              <Link to="/phonics-test">
                Take the diagnostic quiz <ArrowRight className="ml-1 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </FadeInUp>
      )}

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="show"
        className="grid gap-3"
      >
        {lessonKeys.map((key, index) => {
          const l = lessons[key];
          const subGroups = SUB_LEVEL_GROUPS[levelId];
          const subGroup = subGroups?.find((g) => l.lessonNumber >= g.from && l.lessonNumber <= g.to);
          const isSubGroupStart = subGroup && l.lessonNumber === subGroup.from;
          const difficulty = l.lessonNumber <= 7 ? "Easy" : l.lessonNumber <= 14 ? "Medium" : "Hard";
          const estTime = l.lessonNumber <= 7 ? "15 min" : l.lessonNumber <= 14 ? "20 min" : "25 min";
          const diffColor = l.lessonNumber <= 7 
            ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400" 
            : l.lessonNumber <= 14 
            ? "bg-amber-500/15 text-amber-700 dark:text-amber-400" 
            : "bg-red-500/15 text-red-700 dark:text-red-400";
          const isCompleted = completedLessons.has(l.lessonNumber);
          const lessonPart = examParts.find((p) => l.lessonNumber >= p.from && l.lessonNumber <= p.to);
          const isLocked = !isStaff && !!lessonPart && lessonPart.stage > 1 && !stagePassed(lessonPart.stage - 1);
          const partEndExam = examParts.find((p) => p.to === l.lessonNumber);
          const isMilestone = l.lessonNumber === 5 || l.lessonNumber === 10 || l.lessonNumber === 15;
          const slideProg = slideProgressMap[key];
          const slidePercent = slideProg && slideProg.total > 0
            ? Math.round(((slideProg.reached + 1) / slideProg.total) * 100)
            : 0;
          const showSlideBar = !isCompleted && slideProg && slideProg.total > 0 && slidePercent > 0 && slidePercent < 100;

          return (
            <motion.div key={key} variants={staggerItem}>
              {isSubGroupStart && (
                <div className="mt-6 mb-3 first:mt-0">
                  <div className="flex items-center gap-3">
                    <div className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-primary/15 to-accent/10 px-3 py-1 text-xs font-bold text-primary shadow-sm">
                      <span className="tabular-nums">{subGroup!.code}</span>
                      <span className="text-foreground/80 font-semibold">— {subGroup!.title}</span>
                    </div>
                    <div className="h-px flex-1 bg-gradient-to-r from-primary/30 to-transparent" />
                    <span className="text-[10px] font-medium text-muted-foreground tabular-nums">
                      Lessons {subGroup!.from}–{subGroup!.to}
                    </span>
                  </div>
                </div>
              )}
              {isMilestone && (
                <div className="flex items-center gap-2 mb-2 mt-4 px-1">
                  <div className="h-px flex-1 bg-primary/20" />
                  <span className="text-[10px] font-bold text-primary uppercase tracking-wider">Checkpoint — Lesson {l.lessonNumber}</span>
                  <div className="h-px flex-1 bg-primary/20" />
                </div>
              )}
              {isLocked ? (
                <div className="flex items-center justify-between rounded-xl border bg-muted/50 p-4 opacity-60 cursor-not-allowed">
                  <div className="flex items-center gap-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted text-sm font-bold text-muted-foreground shrink-0">
                      <Lock className="h-4 w-4" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="font-semibold text-sm text-muted-foreground">{l.title}</h3>
                        <span className={`rounded-full px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider ${diffColor}`}>
                          {difficulty}
                        </span>
                      </div>
                      <p className="text-xs text-muted-foreground mt-0.5">{lessonPart ? `Pass the Month ${lessonPart.stage - 1} exam (60%) to unlock` : "Complete previous lesson to unlock"}</p>
                    </div>
                  </div>
                  <Lock className="h-4 w-4 text-muted-foreground shrink-0" />
                </div>
              ) : (
                <Link
                  to={`/courses/${l.levelId}/${l.lessonNumber}?start=1`}
                  aria-label={`${showSlideBar ? "Start from the beginning" : isCompleted ? "Review" : "Start"} lesson ${l.lessonNumber}: ${l.title}`}
                  className={`group relative flex min-h-[72px] items-center gap-4 overflow-hidden rounded-xl border p-4 shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:shadow-card active:scale-[0.99] ${isCompleted ? 'bg-emerald-50/50 dark:bg-emerald-950/10 border-emerald-200 dark:border-emerald-900' : showSlideBar ? 'bg-card border-accent/40 ring-1 ring-accent/15' : 'bg-card hover:border-primary/25'}`}
                >
                  {showSlideBar && <span aria-hidden className="absolute inset-y-0 left-0 w-1 bg-accent" />}
                  <div className="relative h-12 w-12 shrink-0">
                    {showSlideBar && (
                      <svg viewBox="0 0 48 48" className="absolute inset-0 h-12 w-12 -rotate-90" aria-hidden>
                        <circle cx="24" cy="24" r="21" fill="none" strokeWidth="3" className="stroke-muted" />
                        <circle cx="24" cy="24" r="21" fill="none" strokeWidth="3" strokeLinecap="round" className="stroke-accent transition-all duration-700" strokeDasharray={`${(slidePercent / 100) * 131.9} 131.9`} />
                      </svg>
                    )}
                    <div className={`absolute flex items-center justify-center rounded-full font-serif text-base font-bold ${showSlideBar ? 'inset-[5px] bg-accent/10 text-accent' : isCompleted ? 'inset-0 bg-emerald-500 text-white' : 'inset-0 bg-primary/10 text-primary'}`}>
                      {isCompleted ? <CheckCircle2 className="h-5 w-5" /> : l.lessonNumber}
                    </div>
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="font-serif font-bold text-[15px] leading-snug text-foreground group-hover:text-primary transition-colors">{l.title}</h3>
                      <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${diffColor}`}>
                        {difficulty}
                      </span>
                      <span className="flex items-center gap-1 text-[11px] text-muted-foreground">
                        <Clock className="h-3 w-3" /> {estTime}
                      </span>
                      {isCompleted && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-bold text-emerald-700 dark:text-emerald-400">
                          <CheckCircle2 className="h-3 w-3" /> Done
                        </span>
                      )}
                    </div>
                    <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-muted-foreground">{l.description}</p>
                    {showSlideBar && (
                      <div className="mt-2.5 flex items-center gap-3">
                        <div className="h-1.5 max-w-xs flex-1 overflow-hidden rounded-full bg-muted">
                          <div
                            className="h-full rounded-full bg-accent transition-all duration-500"
                            style={{ width: `${slidePercent}%` }}
                          />
                        </div>
                        <span className="shrink-0 text-[11px] font-semibold tabular-nums text-muted-foreground">
                          {slidePercent}% · slide {slideProg!.reached + 1}/{slideProg!.total}
                        </span>
                      </div>
                    )}
                  </div>
                  {showSlideBar ? (
                    <button
                      type="button"
                      aria-label={`Resume lesson ${l.lessonNumber} from slide ${slideProg!.reached + 1}`}
                      onClick={(e) => { e.preventDefault(); e.stopPropagation(); navigate(`/courses/${l.levelId}/${l.lessonNumber}`); }}
                      className="relative z-10 inline-flex min-h-[44px] shrink-0 items-center gap-1 rounded-lg bg-accent px-3.5 text-xs font-bold text-accent-foreground shadow-sm transition-transform hover:translate-x-0.5 active:scale-95"
                    >
                      Resume <ChevronRight className="h-3.5 w-3.5" />
                    </button>
                  ) : (
                    <span className="hidden shrink-0 text-xs font-semibold text-muted-foreground group-hover:text-primary sm:inline">
                      {isCompleted ? "Review" : "Start"}
                    </span>
                  )}
                  <ChevronRight className={`h-4 w-4 shrink-0 text-muted-foreground transition-all group-hover:translate-x-0.5 group-hover:text-primary ${showSlideBar ? 'hidden' : ''}`} />
                </Link>
              )}
              {partEndExam && <ExamCard part={partEndExam} levelId={levelId} levelLabel={levelLabel} result={examResults[partEndExam.examId]} locked={!isStaff && partEndExam.stage > 1 && !stagePassed(partEndExam.stage - 1)} studentName={(user?.user_metadata?.full_name as string) || user?.email || "Student"} />}
            </motion.div>
          );
        })}
        </motion.div>
        {!hasLevelExams(levelId) && allCompleted && getLevelAssessment(levelId) && (
          <div className="mt-6 rounded-2xl border border-primary/20 bg-primary/5 p-4 sm:p-5">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <GraduationCap className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-primary">Next step</p>
                  <h2 className="mt-1 text-base font-bold">Take your {levelId.toUpperCase()} level test</h2>
                  <p className="mt-1 text-sm text-muted-foreground">Check your progress, then finish the level with your teacher.</p>
                </div>
              </div>
              <Button asChild className="shrink-0 gap-2 rounded-full">
                <Link to={`/courses/${levelId}/test`}>Start level test <ArrowRight className="h-4 w-4" /></Link>
              </Button>
            </div>
          </div>
        )}
      </div>
    );
}

export default function Courses() {
  const { levelId } = useParams();
  const { user } = useAuth();
  const reduceMotion = useReducedMotion();
  const [courseSearch, setCourseSearch] = useState("");
  const [showEgyptianSchoolTracks, setShowEgyptianSchoolTracks] = useState(false);
  const [audience, setAudience] = useState<"all" | "beginners" | "cefr" | "schools" | "specialized">("all");

  // Compute all level IDs and their lesson counts for progress tracking
  const allLevelIds = useMemo(() => {
    const ids = [introductory.id, phonicsLevel.id, kidsLevel.id, ...cefrLevels.map(l => l.id), ...egyptianSchoolTracks.map((track) => track.levelId)];
    return ids;
  }, []);

  const lessonCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    allLevelIds.forEach(id => {
      counts[id] = Object.keys(lessons).filter(k => k.startsWith(`${id}-`)).length;
    });
    return counts;
  }, [allLevelIds]);

  const { progress } = useCourseProgress(allLevelIds, lessonCounts);

  const normalizedSearch = courseSearch.trim().toLowerCase();
  const matchesSearch = (parts: Array<string | string[] | undefined>) => {
    if (!normalizedSearch) return true;
    return parts
      .flatMap((part) => Array.isArray(part) ? part : [part])
      .filter(Boolean)
      .join(" ")
      .toLowerCase()
      .includes(normalizedSearch);
  };

  const filteredCefrLevels = useMemo(
    () => cefrLevels.filter((lvl) => matchesSearch([lvl.label, lvl.sublabel, lvl.description, `${lvl.lessons} lessons`, "CEFR Cambridge level grammar vocabulary speaking writing"])),
    [normalizedSearch]
  );

  const filteredCategories = useMemo(
    () => categories.filter((cat) => matchesSearch([
      cat.title,
      cat.description,
      cat.courses.map((course) => `${course.name} ${course.description} ${(course.topics ?? []).join(" ")}`),
    ])),
    [normalizedSearch]
  );

  const filteredEgyptianSchoolTracks = useMemo(
    () => egyptianSchoolTracks.filter((track) => matchesSearch([
      "Egyptian schools English public school national school international school interactive books ministry curriculum",
      track.title,
      track.audience,
      track.description,
      track.books,
      track.ministryBooks.map((book) => `${book.stage} ${book.grades} ${book.books}`),
      track.skills,
    ])),
    [normalizedSearch]
  );

  const showReadingCourse = matchesSearch([introductory.label, introductory.sublabel, introductory.description, "alphabet phonics reading beginner"]);
  const showPhonicsCourse = matchesSearch([phonicsLevel.label, phonicsLevel.sublabel, phonicsLevel.description, "phonics sounds decoding blending digraphs vowel teams pronunciation"]);
  const showKidsCourse = matchesSearch([kidsLevel.label, kidsLevel.sublabel, kidsLevel.description, "children games young learners"]);
  const resultCount = (showReadingCourse ? 1 : 0) + (showPhonicsCourse ? 1 : 0) + (showKidsCourse ? 1 : 0) + filteredEgyptianSchoolTracks.length + filteredCefrLevels.length + filteredCategories.reduce((total, cat) => total + cat.courses.length, 0);

  // If a level is selected, show its lessons
  if (levelId && !window.location.pathname.match(/\/courses\/[^/]+\/\d+/)) {
    const allLevels = [introductory, phonicsLevel, kidsLevel, ...cefrLevels];
    const level = allLevels.find((l) => l.id === levelId);
    if (level) return <LevelLessons levelId={level.id} levelLabel={`${level.label} — ${level.sublabel || ""}`} />;
    const specializedLevelLabels: Record<string, string> = {
      speaking: "Speaking & Conversation",
      listening: "Listening Skills",
      pronunciation: "Pronunciation & Accent",
      fluency: "Fluency Development",
      writing: "Writing Skills",
      "grammar-course": "Grammar & Structure",
      "exam-prep": "Exam Preparation",
      professional: "Professional English",
      business: "Business English",
      "academic-writing": "Academic Writing",
      music: "English through Music",
      recorder: "The Perfect Recorder Method",
      news: "English through News",
      legal: "Legal English",
      hospitality: "Hospitality English — A2–B1",
      "customer-service": "Customer Service English — A2–B1",
      conversation: "Conversation Practice",
      "social-media": "English for Social Media",
      healthcare: "English for Healthcare — B1–B2",
      finance: "English for Finance",
      aviation: "English for Aviation",
      "reading-comp": "Reading Comprehension",
      "vocab-build": "Vocabulary Building",
      idioms: "Idioms & Expressions",
      phrasal: "Phrasal Verbs Course",
      "real-life": "Real-life Conversation Practice",
      slang: "Slang & Everyday English",
      travel: "English for Travel",
      teens: "English for Teenagers",
      medical: "Medical English",
      engineering: "Engineering English",
      safety: "Safety English — Minimum B1",
      "it-english": "IT English — B1–C1",
      "web-development": "Web Development English — Minimum B1",
      phonics: "English Phonics Course",
      "egyptian-public": "Egyptian Public School English",
      "egyptian-national": "Egyptian National School English",
      "egyptian-international": "Egyptian International School English",
      "es-a1": "Español A1 — Acceso",
      "es-a2": "Español A2 — Plataforma",
      "es-b1": "Español B1 — Umbral",
      "es-b2": "Español B2 — Avanzado",
      "es-c1": "Español C1 — Dominio operativo",
      "es-c2": "Español C2 — Maestría",
      "de-a1": "Deutsch A1 — Goethe-Zertifikat",
      "de-a2": "Deutsch A2 — Goethe-Zertifikat",
      "de-b1": "Deutsch B1 — Goethe-Zertifikat",
      "de-b2": "Deutsch B2 — Goethe-Zertifikat",
      "de-c1": "Deutsch C1 — Goethe-Zertifikat",
      "de-c2": "Deutsch C2 — Großes Deutsches Sprachdiplom",
      "it-a1": "Italiano A1 — CILS/CELI",
      "it-a2": "Italiano A2 — CILS/CELI",
      "it-b1": "Italiano B1 — CILS/CELI",
      "it-b2": "Italiano B2 — CILS/CELI",
      "it-c1": "Italiano C1 — CILS/CELI",
      "it-c2": "Italiano C2 — CILS/CELI",
      "ar-th-1": "التخاطب — المستوى الأول: الانتباه والتواصل",
      "ar-th-2": "التخاطب — المستوى الثاني: اللغة الاستقبالية",
      "ar-th-3": "التخاطب — المستوى الثالث: اللغة التعبيرية",
      "ar-th-4": "التخاطب — المستوى الرابع: المفاهيم الأساسية",
      "ar-th-5": "التخاطب — المستوى الخامس: النطق",
      "ar-th-6": "التخاطب — المستوى السادس: القواعد اللغوية",
      "ar-th-7": "التخاطب — المستوى السابع: المهارات الاجتماعية",
      "ar-th-8": "التخاطب — المستوى الثامن: الاستعداد الأكاديمي",
      "ar-sp-1": "علاج التخاطب — كتاب 1: اضطرابات التواصل",
      "ar-sp-2": "علاج التخاطب — كتاب 2: الاضطرابات الصوتية",
      "ar-sp-3": "علاج التخاطب — كتاب 3: اللجلجة والتلعثم",
      "ar-sp-4": "علاج التخاطب — كتاب 4: اضطرابات النطق",
      "ar-sp-5": "علاج التخاطب — كتاب 5: التواصل اللغوي",
      "ar-sp-6": "علاج التخاطب — كتاب 6: الدماغ واللغة",
      "ar-sp-7": "علاج التخاطب — كتاب 7: مهارات الاتصال",
      "ar-sp-8": "علاج التخاطب — كتاب 8: علم اللغة",
      "ar-sp-9": "علاج التخاطب — كتاب 9: الفونولوجيا",
      "ar-sp-10": "علاج التخاطب — كتاب 10: قبل المدرسة",
      "ar-draw-1": "الرسم — المرحلة الأولى: أساسيات الرسم",
      "ar-draw-2": "الرسم — المرحلة الثانية: الأشياء البسيطة",
      "ar-draw-3": "الرسم — المرحلة الثالثة: الشخصيات والوجوه",
      "ar-draw-4": "الرسم — المرحلة الرابعة: الطبيعة والمناظر",
      "ar-draw-5": "الرسم — المرحلة الخامسة: الظل والإضاءة",
      "ar-draw-6": "الرسم — المرحلة السادسة: الإبداع والمشاريع",
      "ar-mus-1": "الموسيقى — المستوى الأول: الأساسيات",
      "ar-mus-2": "الموسيقى — المستوى الثاني: الإيقاع",
      "ar-mus-3": "الموسيقى — المستوى الثالث: الغناء",
      "ar-mus-4": "الموسيقى — المستوى الرابع: العزف الأساسي",
      "ar-mus-5": "الموسيقى — المستوى الخامس: القراءة الموسيقية",
      "ar-mus-6": "الموسيقى — المستوى السادس: الهارموني والتأليف",
    };
    if (specializedLevelLabels[levelId]) {
      return <LevelLessons levelId={levelId} levelLabel={specializedLevelLabels[levelId]} />;
    }
  }

  return (
    <div className="overflow-x-hidden">
      {/* Catalogue introduction */}
      <section className="relative overflow-hidden border-b border-border py-7 md:py-10">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between"
          >
            <div className="min-w-0">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-primary">
                <BookOpen className="h-4 w-4" />
                The English Club · Learning pathways
              </div>
              <h1 className="mt-3 font-display text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
                Course <span className="text-primary">Catalogue</span>
              </h1>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                From your first words to your next qualification. Explore language levels,
                school support and English for work.
              </p>
              {!user && (
                <p className="mt-4 max-w-xl rounded-xl border border-primary/20 bg-primary/5 px-4 py-3 text-sm text-muted-foreground">
                  You can explore courses and lesson outlines without signing in. To access lessons and save your progress, <Link to="/signup" className="font-semibold text-primary underline underline-offset-4">create an account</Link>. Some courses require membership approval.
                </p>
              )}
            </div>

            <dl className="grid grid-cols-3 divide-x divide-border border-y border-border py-3 lg:w-80 lg:shrink-0 lg:border-y-0">
              {[
                { value: "A1–C2", label: "CEFR levels" },
                { value: "20", label: "Lessons per level" },
                { value: "40+", label: "Courses" },
              ].map((s) => (
                <div key={s.label} className="px-2 text-center sm:px-3">
                  <dd className="font-display text-xl font-bold">{s.value}</dd>
                  <dt className="mt-1 text-xs text-muted-foreground">
                    {s.label}
                  </dt>
                </div>
              ))}
            </dl>
          </motion.div>

          {/* Search */}
          <div className="mt-6">
            <div className="relative">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-primary" />
              <Input
                value={courseSearch}
                onChange={(event) => setCourseSearch(event.target.value)}
                placeholder="Search a course, skill or level…"
                className="h-14 rounded-md border-border bg-card pl-12 pr-14 text-base shadow-sm focus-visible:ring-primary/30"
                aria-label="Search courses"
              />
              {courseSearch && (
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  onClick={() => setCourseSearch("")}
                  className="absolute right-1.5 top-1/2 -translate-y-1/2 text-muted-foreground"
                  aria-label="Clear course search"
                >
                  <X className="h-4 w-4" />
                </Button>
              )}
            </div>
            <div className="mt-2 flex flex-wrap items-center gap-x-1 gap-y-0 text-xs text-muted-foreground">
              <span className="mr-2 text-xs font-medium" role="status" aria-live="polite">
                {courseSearch ? `${resultCount} results` : "Popular:"}
              </span>
              {["IELTS", "Speaking", "Kids", "Business", "Grammar", "Egyptian Schools"].map((term) => (
                <Button
                  key={term}
                  type="button"
                  variant="ghost"
                  aria-pressed={courseSearch === term}
                  onClick={() => setCourseSearch(term)}
                  className={`px-2.5 text-xs ${courseSearch === term ? "bg-primary/10 text-primary" : "text-muted-foreground hover:bg-muted/50 hover:text-foreground"}`}
                >
                  {term}
                </Button>
              ))}
            </div>
          </div>

          {/* Quick Level Jump */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mt-4 flex flex-col gap-4 border-t border-border pt-4 lg:flex-row lg:items-center lg:justify-between"
          >
            <div className="min-w-0">
            <p className="mb-2 text-xs font-semibold text-muted-foreground">Choose your English level</p>
            <div className="grid grid-cols-6 gap-1.5 sm:gap-2">
            {cefrLevels.map((lvl) => (
              <Button
                key={lvl.id}
                asChild
                variant="outline"
                className="h-auto min-h-14 min-w-0 bg-card px-1 py-2 sm:px-3 hover:border-primary"
              >
                <Link to={`/courses/${lvl.id}`} aria-label={`${lvl.label} — ${lvl.sublabel}`} className="flex-col gap-0.5">
                  <span className="font-display text-sm font-bold">{lvl.label}</span>
                  <span className="hidden text-[10px] font-normal text-muted-foreground sm:block">{lvl.sublabel}</span>
                </Link>
              </Button>
            ))}
            </div>
            </div>
            <Button asChild variant="secondary" className="h-12 w-full shrink-0 gap-2 sm:w-auto lg:self-end">
              <Link to="/placement-test"><Target className="h-4 w-4" /> Find my level <ArrowRight className="h-4 w-4" /></Link>
            </Button>
          </motion.div>
        </div>
      </section>


      {/* Continue where you left off */}
      {!normalizedSearch && <ContinueLearning />}

      {/* Sticky filter tabs — filter + scroll in one bar */}
      <div className="sticky top-14 md:top-16 z-30 border-y bg-background/85 backdrop-blur supports-[backdrop-filter]:bg-background/70">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-1.5 overflow-x-auto py-2.5 scrollbar-hide -mx-1 px-1">
            <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground pr-2 shrink-0 hidden sm:inline">Filter</span>
            {([
              { id: "all", label: "All Courses", anchor: null },
              { id: "beginners", label: "For Beginners & Kids", anchor: "beginners" },
              { id: "cefr", label: "CEFR Levels", anchor: "levels" },
              { id: "schools", label: "Egyptian Schools", anchor: "schools" },
              { id: "specialized", label: "Specialized", anchor: "categories" },
            ] as const).map((s) => {
              const active = audience === s.id;
              return (
                <Button
                  key={s.id}
                  type="button"
                  variant="outline"
                  aria-pressed={active}
                  onClick={() => {
                    setAudience(s.id);
                    if (s.anchor) {
                      requestAnimationFrame(() => {
                        const el = s.anchor ? document.getElementById(s.anchor) : null;
                        if (el) {
                          const y = el.getBoundingClientRect().top + window.scrollY - 120;
                          window.scrollTo({ top: y, behavior: reduceMotion ? "auto" : "smooth" });
                        }
                      });
                    } else {
                      window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
                    }
                  }}
                  className={`min-h-11 shrink-0 border px-3.5 py-2 text-xs font-semibold transition-colors ${
                    active
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-card text-foreground/75 hover:border-primary/50 hover:text-primary"
                  }`}

                >
                  {s.label}
                </Button>
              );
            })}
            {courseSearch && (
              <button
                type="button"
                onClick={() => setCourseSearch("")}
                className="ml-auto shrink-0 inline-flex items-center gap-1 rounded-full bg-muted px-3 py-1.5 text-[11px] font-semibold text-muted-foreground hover:bg-primary/10 hover:text-primary transition-colors"
              >
                <X className="h-3 w-3" /> Clear "{courseSearch}"
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Global empty state when a search returns nothing */}
      {normalizedSearch && resultCount === 0 && (
        <section className="container mx-auto px-4 py-16">
          <div className="mx-auto max-w-lg border border-border bg-card p-8 text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center bg-primary/10 text-primary">
              <Search className="h-6 w-6" />
            </div>
            <h2 className="font-display text-xl font-bold">No courses match "{courseSearch}"</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Try a shorter phrase, a level (A1, B2, C1), a skill (speaking, writing), or an exam name (IELTS, TOEFL).
            </p>
            <div className="mt-5 flex flex-wrap justify-center gap-2">
              {["IELTS", "Speaking", "Kids", "Business", "Grammar"].map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setCourseSearch(t)}
                  className="rounded-full border bg-muted/40 px-3 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:border-primary/30 hover:text-primary"
                >
                  {t}
                </button>
              ))}
              <button
                type="button"
                onClick={() => setCourseSearch("")}
                className="rounded-full bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground shadow-sm hover:bg-primary/90"
              >
                Show all courses
              </button>
            </div>
          </div>
        </section>
      )}

      {/* ═══ EGYPTIAN SCHOOL ENGLISH ═══ */}
      {filteredEgyptianSchoolTracks.length > 0 && (audience === "all" || audience === "schools") && (
        <section id="schools" className="py-8 md:py-12 scroll-mt-32">
          <div className="container mx-auto px-4">
            <FadeInUp>
              <button
                type="button"
                onClick={() => setShowEgyptianSchoolTracks((current) => !current)}
                className="group mb-6 block w-full overflow-hidden rounded-2xl border bg-card text-left shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-card"
              >
                <div className="relative h-56 md:h-72">
                  <img
                    src={schoolEnglishImg}
                    alt="Egyptian school students learning English with interactive books"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/30 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-5 md:p-7">
                    <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-background/90 px-3 py-1.5 text-xs font-semibold text-primary shadow-sm backdrop-blur">
                      <School className="h-3.5 w-3.5" />
                      Egyptian Schools English
                    </div>
                    <h2 className="max-w-3xl font-display text-2xl font-bold text-background md:text-4xl">
                      Interactive Books for Public, National, and International Schools
                    </h2>
                    <p className="mt-2 max-w-2xl text-sm text-background/85 md:text-base">
                      School-by-school English lessons with book practice, revision, and exam support.
                    </p>
                    <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2 text-sm font-bold text-primary-foreground shadow-sm">
                      {showEgyptianSchoolTracks ? "Hide school systems" : "Choose your school system"}
                      <ArrowRight className={`h-4 w-4 transition-transform ${showEgyptianSchoolTracks ? "rotate-90" : "group-hover:translate-x-1"}`} />
                    </div>
                  </div>
                </div>
              </button>
            </FadeInUp>

            {showEgyptianSchoolTracks && (
              <motion.div
                variants={staggerContainer}
                initial="hidden"
                animate="show"
                className="grid gap-5 lg:grid-cols-3"
              >
                {filteredEgyptianSchoolTracks.map((track) => (
                  <motion.div key={track.title} variants={staggerItem}>
                    <Link
                      to={`/courses/${track.levelId}`}
                      className="group block h-full rounded-2xl border bg-card p-5 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-card"
                    >
                      <div className="mb-4 flex items-start justify-between gap-3">
                        <div>
                          <h3 className="font-display text-lg font-bold group-hover:text-primary transition-colors">{track.title}</h3>
                          <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-primary">{track.audience}</p>
                        </div>
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                          <BookMarked className="h-5 w-5" />
                        </div>
                      </div>
                      <p className="text-sm leading-relaxed text-muted-foreground">{track.description}</p>
                      <div className="mt-5 space-y-3">
                        {track.ministryBooks.map((book) => (
                          <div key={`${track.levelId}-${book.stage}`} className="rounded-xl border bg-muted/40 p-3">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="rounded-full bg-primary/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-primary">
                                {book.stage}
                              </span>
                              <span className="text-xs font-semibold text-foreground">{book.grades}</span>
                            </div>
                            <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{book.books}</p>
                          </div>
                        ))}
                      </div>
                      <div className="mt-5 flex items-center justify-between rounded-xl bg-primary px-4 py-3 text-sm font-bold text-primary-foreground shadow-sm">
                        Open full {lessonCounts[track.levelId] || 12}-lesson course
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </div>
                    </Link>
                  </motion.div>
                ))}
              </motion.div>
            )}
          </div>
        </section>
      )}

      {/* ═══ FOR BEGINNERS & KIDS ═══ */}
      {(showReadingCourse || showPhonicsCourse || showKidsCourse) && (audience === "all" || audience === "beginners") && (
        <section id="beginners" className="py-10 md:py-14 scroll-mt-32">
          <div className="container mx-auto px-4">
            <FadeInUp>
              <div className="flex items-center justify-center gap-2 mb-2">
                <Sparkles className="h-4 w-4 text-primary" />
                <p className="text-xs font-semibold uppercase tracking-widest text-primary">Start Here</p>
              </div>
              <h2 className="text-center text-2xl md:text-3xl font-bold font-display mb-3">
                For Beginners & Kids
              </h2>
              <p className="text-center text-muted-foreground max-w-lg mx-auto mb-8">
                Pick a foundation course if you're new to English or learning with a young child.
              </p>
            </FadeInUp>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {showReadingCourse && (
                <Link
                  to="/courses/reading"
                  className="group block rounded-2xl border overflow-hidden bg-card shadow-soft hover:shadow-card hover:border-primary/30 hover:-translate-y-1 transition-all duration-300 h-full"
                >
                  <div className="relative h-44 overflow-hidden">
                    <img src={introductory.image} alt={introductory.label} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                    <span className="absolute top-3 left-3 rounded-full bg-primary px-3 py-1 text-[10px] font-bold text-primary-foreground uppercase tracking-wider">
                      Start Here
                    </span>
                  </div>
                  <div className="p-5">
                    <h3 className="font-bold font-display text-lg group-hover:text-primary transition-colors">{introductory.label}</h3>
                    <p className="text-sm text-muted-foreground mt-1 line-clamp-2">{introductory.sublabel}</p>
                    <div className="mt-3 flex items-center gap-3">
                      <span className="rounded-full bg-primary/10 px-2.5 py-0.5 text-[10px] font-semibold text-primary">{introductory.lessons} lessons</span>
                      <span className="text-xs font-semibold text-primary flex items-center gap-1">Begin <ArrowRight className="h-3 w-3" /></span>
                    </div>
                    {progress[introductory.id] && progress[introductory.id].total > 0 && (
                      <CardProgress p={progress[introductory.id]} />
                    )}
                  </div>
                </Link>
              )}
              {showPhonicsCourse && (
                <div className="flex h-full flex-col gap-2">
                <Link
                  to="/courses/phonics"
                  className="group block rounded-2xl border overflow-hidden bg-card shadow-soft hover:shadow-card hover:border-primary/30 hover:-translate-y-1 transition-all duration-300 flex-1"
                >

                  <div className="relative h-44 overflow-hidden">
                    <img src={phonicsLevel.image} alt={phonicsLevel.label} loading="lazy" decoding="async" width={1024} height={640} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                    <span className="absolute top-3 left-3 rounded-full bg-sky-600 px-3 py-1 text-[10px] font-bold text-white uppercase tracking-wider">
                      Sound by Sound
                    </span>
                  </div>
                  <div className="p-5">
                    <h3 className="font-bold font-display text-lg group-hover:text-primary transition-colors">{phonicsLevel.label}</h3>
                    <p className="text-sm text-muted-foreground mt-1 line-clamp-2">{phonicsLevel.sublabel}</p>
                    <div className="mt-3 flex items-center gap-3">
                      <span className="rounded-full bg-sky-500/10 px-2.5 py-0.5 text-[10px] font-semibold text-sky-700 dark:text-sky-400">{phonicsLevel.lessons} lessons</span>
                      <span className="text-xs font-semibold text-primary flex items-center gap-1">Begin <ArrowRight className="h-3 w-3" /></span>
                    </div>
                    {progress[phonicsLevel.id] && progress[phonicsLevel.id].total > 0 && (
                      <CardProgress p={progress[phonicsLevel.id]} />
                    )}
                  </div>
                </Link>
                <Link
                  to="/phonics-test"
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-primary/30 bg-primary/5 px-3 py-2 text-xs font-semibold text-primary transition-colors hover:bg-primary/10"
                >
                  <Target className="h-3.5 w-3.5" /> Take the placement quiz
                </Link>
                </div>
              )}

              {showKidsCourse && (
                <Link
                  to="/courses/kids"
                  className="group block rounded-2xl border overflow-hidden bg-card shadow-soft hover:shadow-card hover:border-primary/30 hover:-translate-y-1 transition-all duration-300 h-full"
                >
                  <div className="relative h-44 overflow-hidden">
                    <img src={kidsLevel.image} alt={kidsLevel.label} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                    <span className="absolute top-3 left-3 rounded-full bg-amber-500 px-3 py-1 text-[10px] font-bold text-white uppercase tracking-wider">
                      For Kids
                    </span>
                  </div>
                  <div className="p-5">
                    <h3 className="font-bold font-display text-lg group-hover:text-primary transition-colors">{kidsLevel.label}</h3>
                    <p className="text-sm text-muted-foreground mt-1 line-clamp-2">{kidsLevel.sublabel}</p>
                    <div className="mt-3 flex items-center gap-3">
                      <span className="rounded-full bg-amber-500/10 px-2.5 py-0.5 text-[10px] font-semibold text-amber-600">{kidsLevel.lessons} lessons</span>
                      <span className="text-xs font-semibold text-primary flex items-center gap-1">Begin <ArrowRight className="h-3 w-3" /></span>
                    </div>
                    {progress[kidsLevel.id] && progress[kidsLevel.id].total > 0 && (
                      <CardProgress p={progress[kidsLevel.id]} accent="amber" />
                    )}
                  </div>
                </Link>
              )}
            </div>
          </div>
        </section>
      )}

      {/* ═══ MAIN CEFR LEVELS ═══ */}
      {filteredCefrLevels.length > 0 && (audience === "all" || audience === "cefr") && (
      <section id="levels" className="py-12 md:py-16 scroll-mt-32">
        <div className="container mx-auto px-4">
          <FadeInUp>
            <div className="flex items-center justify-center gap-2 mb-2">
              <BookOpen className="h-4 w-4 text-primary" />
              <p className="text-xs font-semibold uppercase tracking-widest text-primary">English Course · Cambridge-Aligned Curriculum</p>
            </div>
            <h2 className="text-center text-2xl md:text-3xl font-bold font-display mb-3">
              English Course — Choose Your Level
            </h2>
            <p className="text-center text-muted-foreground max-w-lg mx-auto mb-10">
              English A1 to C2 — each level has 20 interactive lessons aligned with CEFR standards.
            </p>
          </FadeInUp>

          {/* CEFR Level Cards */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.05 }}
            className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
          >
            {filteredCefrLevels.map((lvl) => (
              <motion.div key={lvl.id} variants={staggerItem} className="h-full">
                <article
                  className="group relative flex h-full flex-col overflow-hidden rounded-lg border border-border bg-card transition-all duration-300 hover:border-primary/50 hover:shadow-elevated"
                >
                  {/* Image */}
                  <Link to={`/courses/${lvl.id}`} aria-label={`Explore ${lvl.label} ${lvl.sublabel}`} className="relative block aspect-[16/9] overflow-hidden bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring">
                    <img src={lvl.image} alt={`${lvl.label} ${lvl.sublabel}`} loading="lazy" decoding="async" className="h-full w-full object-cover transition-transform duration-700 motion-safe:group-hover:scale-105" />
                    <span className="absolute left-4 top-4 flex h-12 w-12 items-center justify-center rounded-md border border-border bg-card font-display text-xl font-bold text-card-foreground shadow-sm">
                      {lvl.label}
                    </span>
                  </Link>
                  {/* Content */}
                  <div className="flex flex-1 flex-col border-t border-border p-5 sm:p-6">
                    <div className="mb-3 flex items-center gap-2 text-xs font-medium text-muted-foreground">
                      <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{lvl.lessons} lessons</span>
                      <span className="ml-auto text-secondary">CEFR {lvl.label}</span>
                    </div>
                    <h3 className="mb-3 font-display text-xl font-bold leading-snug">
                      <Link to={`/courses/${lvl.id}`} className="rounded-sm transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">{lvl.sublabel}</Link>
                    </h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {lvl.description}
                    </p>
                    <div className="mt-auto pt-5">
                    {progress[lvl.id] && progress[lvl.id].total > 0 && progress[lvl.id].completed > 0 ? (
                      <CardProgress p={progress[lvl.id]} />
                    ) : null}
                    <Button asChild variant={progress[lvl.id]?.completed > 0 ? "default" : "secondary"} className="mt-4 min-h-11 w-full justify-between gap-2">
                      <Link to={`/courses/${lvl.id}`} aria-label={`Open ${lvl.label} ${lvl.sublabel}`}>
                        {progress[lvl.id]?.percentage === 100 ? "Review lessons" : progress[lvl.id]?.completed > 0 ? "Continue learning" : "Start learning"}
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </Button>
                    </div>
                  </div>
                </article>
              </motion.div>
            ))}

          </motion.div>
        </div>
      </section>
      )}

      {/* ═══ COURSE CATEGORIES ═══ */}
      {(audience === "all" || audience === "specialized") && (
      <section id="categories" className="border-t bg-muted/30 py-12 md:py-16 scroll-mt-32">
        <div className="container mx-auto px-4">
          <FadeInUp>
            <div className="flex items-center justify-center gap-2 mb-2">
              <GraduationCap className="h-4 w-4 text-primary" />
              <p className="text-xs font-semibold uppercase tracking-widest text-primary">Browse by Category</p>
            </div>
            <h2 className="text-center text-2xl md:text-3xl font-bold font-display mb-3">
              Specialized Courses
            </h2>
            <p className="text-center text-muted-foreground max-w-lg mx-auto mb-10">
              Beyond the core curriculum — explore courses for specific skills, exams, and goals.
            </p>
          </FadeInUp>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.05 }}
            className="grid gap-5 md:grid-cols-2 lg:grid-cols-3"
          >
            {filteredCategories.map((cat) => (
              <motion.div key={cat.title} variants={staggerItem}>
                <Link
                  to={`/courses/category/${cat.slug}`}
                  className="group relative flex h-full flex-col overflow-hidden border border-border bg-card transition-all duration-300 hover:border-primary/50 hover:shadow-elevated"
                >
                  {/* Image */}
                  <div className="relative h-40 overflow-hidden">
                    <img
                      src={cat.image}
                      alt={cat.title}
                      loading="lazy" decoding="async"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-foreground/75 via-foreground/20 to-transparent" />
                    <div className="absolute bottom-3 left-4 flex items-center gap-2">
                      <div className="flex h-9 w-9 items-center justify-center bg-primary text-primary-foreground">
                        <cat.icon className="h-4 w-4" />
                      </div>
                      <span className="font-display text-base font-bold text-background">{cat.title}</span>
                    </div>
                    <span className="absolute right-3 top-3 border border-background/40 bg-background/90 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-foreground">
                      {cat.courses.length} {cat.courses.length === 1 ? "course" : "courses"}
                    </span>
                  </div>
                  {/* Content */}
                  <div className="flex flex-1 flex-col border-t border-border p-5">
                    <p className="text-xs text-muted-foreground leading-relaxed mb-3 line-clamp-2">{cat.description}</p>
                    <ul className="mb-4 space-y-1.5">
                      {cat.courses.slice(0, 3).map((course) => (
                        <li key={course.name} className="flex items-center gap-2 text-xs text-muted-foreground group-hover:text-foreground/80 transition-colors">
                          <CheckCircle2 className="h-3 w-3 text-primary/60 shrink-0" />
                          {course.name}
                        </li>
                      ))}
                      {cat.courses.length > 3 && (
                        <li className="text-[11px] text-primary font-semibold">+{cat.courses.length - 3} more</li>
                      )}
                    </ul>
                    <div className="mt-auto flex items-center gap-1.5 border-l-2 border-primary pl-2.5 text-[11px] font-bold uppercase tracking-[0.14em] text-primary">
                      Explore courses <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-1" />
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>

          {/* Phone CTA */}
          <FadeInUp delay={0.2}>
            <div className="mt-12 text-center">
              <p className="text-sm text-muted-foreground mb-4">Interested in any course? Contact us to get started!</p>
              <a href="tel:+201554901390" className="inline-flex min-h-11 items-center gap-2 border-l-4 border-primary bg-foreground px-8 py-2.5 font-display font-semibold text-background transition-colors hover:bg-foreground/90">
                <Phone className="h-4 w-4" />
                +20 155 490 1390
              </a>
            </div>
          </FadeInUp>

          {courseSearch && resultCount === 0 && (
            <div className="mx-auto mt-8 max-w-md rounded-2xl border bg-card p-6 text-center shadow-soft">
              <Search className="mx-auto mb-3 h-8 w-8 text-muted-foreground" />
              <h3 className="font-semibold font-display">No courses found</h3>
              <p className="mt-1 text-sm text-muted-foreground">Try a broader search like speaking, writing, exam, kids, B1, or business.</p>
              <Button variant="secondary" className="mt-4 rounded-full" onClick={() => setCourseSearch("")}>Show all courses</Button>
            </div>
          )}

        </div>
      </section>
      )}

      {/* ═══ LEARNING TOOLS ═══ */}
      {audience === "all" && (
      <section id="tools" className="border-t py-10 md:py-14 scroll-mt-32">
        <div className="container mx-auto px-4">
          <FadeInUp>
            <div className="flex items-center justify-center gap-2 mb-2">
              <Sparkles className="h-4 w-4 text-primary" />
              <p className="text-xs font-semibold uppercase tracking-widest text-primary">Practice & Review</p>
            </div>
            <h2 className="text-center text-2xl md:text-3xl font-bold font-display mb-3">
              Learning Tools
            </h2>
            <p className="text-center text-muted-foreground max-w-lg mx-auto mb-8">
              Supercharge your learning with AI tutoring, vocabulary drills, quizzes, and more.
            </p>
          </FadeInUp>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.05 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-border border border-border"
          >
            {[
              { icon: Brain, label: "AI Tutor", to: "/ai-tutor", desc: "Practise real conversations with instant corrections." },
              { icon: BookMarked, label: "Dictionary", to: "/dictionary", desc: "Look up meanings, examples and pronunciation." },
              { icon: Target, label: "Vocab Quiz", to: "/vocab-quiz", desc: "Quick tests that check the words you have learned." },
              { icon: BookOpen, label: "Flashcards", to: "/flashcards", desc: "Review words with spaced repetition cards." },
              { icon: Mic2, label: "Speaking", to: "/practice", desc: "Talk with other students in short voice calls." },
              { icon: PenLine, label: "Idioms", to: "/idioms", desc: "Learn natural expressions used by native speakers." },
            ].map((tool, i) => (
              <motion.div key={tool.to} variants={staggerItem} className="bg-card">
                <Link
                  to={tool.to}
                  className="group relative flex h-full flex-col gap-3 bg-card p-5 sm:p-6 transition-colors duration-300 hover:bg-primary/5"
                >
                  <span className="absolute left-0 top-0 h-full w-[3px] bg-primary opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                  <div className="flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center border border-border bg-background text-primary transition-colors group-hover:border-primary/50">
                      <tool.icon className="h-5 w-5" />
                    </div>
                    <span className="font-display text-xs tabular-nums text-muted-foreground/70">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-display text-base font-bold leading-tight">{tool.label}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{tool.desc}</p>
                  </div>
                  <span className="mt-auto inline-flex items-center gap-1.5 pt-2 text-xs font-semibold uppercase tracking-wider text-primary">
                    Open
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </Link>
              </motion.div>
            ))}
          </motion.div>

        </div>
      </section>
      )}
    </div>
  );
}
