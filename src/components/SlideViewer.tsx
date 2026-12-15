import { useState, useCallback, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronLeft, ChevronRight, BookOpen, MessageSquare, PenLine,
  CheckCircle2, XCircle, Volume2, RotateCcw, GraduationCap, Eye, EyeOff
} from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Slide, SlideContent } from "@/data/slide-types";
import type { VocabWord, MCQItem } from "@/data/lessons";
import { useTTS } from "@/hooks/useTTS";
import { setSlideProgress, getSlideProgress, hydrateSlideProgressFromCloud } from "@/hooks/useSlideProgress";

/* ═══════════ MAIN VIEWER ═══════════ */
interface SlideViewerProps {
  slides: Slide[];
  onBack?: () => void;
  /**
   * Optional `${levelId}-${lessonNumber}` key used to persist how far
   * the student progressed inside this lesson (per-slide / per-exercise
   * tracking, visible in the course lesson list).
   */
  lessonKey?: string;
}

export default function SlideViewer({ slides, onBack, lessonKey }: SlideViewerProps) {
  const [current, setCurrent] = useState(() => {
    if (!lessonKey || slides.length === 0) return 0;
    const prior = getSlideProgress(lessonKey);
    if (!prior) return 0;
    return Math.min(prior.reached, slides.length - 1);
  });
  const [direction, setDirection] = useState(0);
  const [showKbdHint, setShowKbdHint] = useState(false);
  const [resumeHydrated, setResumeHydrated] = useState(false);

  // Pull latest slide-progress from the cloud, then jump to the highest
  // slide the student ever reached (across devices) — but only once per
  // mount and only if it's ahead of where we are now.
  useEffect(() => {
    if (!lessonKey || slides.length === 0 || resumeHydrated) return;
    let cancelled = false;
    hydrateSlideProgressFromCloud().then(() => {
      if (cancelled) return;
      const prior = getSlideProgress(lessonKey);
      if (prior && prior.reached > current) {
        setCurrent(Math.min(prior.reached, slides.length - 1));
      }
      setResumeHydrated(true);
    });
    return () => { cancelled = true; };
  }, [lessonKey, slides.length, resumeHydrated, current]);

  // Clamp current if slides array shrank (e.g. after a template change).
  useEffect(() => {
    if (current > slides.length - 1) setCurrent(Math.max(0, slides.length - 1));
  }, [slides.length, current]);

  // Persist per-slide progress so the lesson list can show
  // "3 / 12 slides · 25%" for lessons in progress.
  useEffect(() => {
    if (!lessonKey || slides.length === 0) return;
    setSlideProgress(lessonKey, current, slides.length);
  }, [lessonKey, current, slides.length]);

  const slide = slides[current] ?? slides[0];

  const go = useCallback(
    (dir: number) => {
      const next = current + dir;
      if (next < 0 || next >= slides.length) return;
      setDirection(dir);
      setCurrent(next);
    },
    [current, slides.length]
  );

  const progress = ((current + 1) / slides.length) * 100;
  const percent = Math.round(progress);

  // Keyboard navigation: ←/→ page, Home/End jump, Esc go back, ? toggles hint
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const tag = target?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || target?.isContentEditable) return;
      if (e.key === "ArrowRight" || e.key === "PageDown") { e.preventDefault(); go(1); }
      else if (e.key === "ArrowLeft" || e.key === "PageUp") { e.preventDefault(); go(-1); }
      else if (e.key === "Home") { e.preventDefault(); setDirection(-1); setCurrent(0); }
      else if (e.key === "End") { e.preventDefault(); setDirection(1); setCurrent(slides.length - 1); }
      else if (e.key === "Escape" && onBack) { e.preventDefault(); onBack(); }
      else if (e.key === "?" || (e.shiftKey && e.key === "/")) { e.preventDefault(); setShowKbdHint((v) => !v); }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [go, slides.length, onBack]);

  // Auto-dismiss the shortcuts pill after a few seconds on first mount
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(hover: none)").matches) return; // touch — skip
    const seen = window.localStorage.getItem("slide-kbd-hint-seen");
    if (seen) return;
    setShowKbdHint(true);
    const t = setTimeout(() => {
      setShowKbdHint(false);
      window.localStorage.setItem("slide-kbd-hint-seen", "1");
    }, 4500);
    return () => clearTimeout(t);
  }, []);

  if (!slide) return null;

  return (
    <div className="flex flex-col h-[calc(100vh-4rem)] bg-background">
      {/* Top bar */}
      <div className="flex shrink-0 items-center justify-between gap-3 border-b bg-card px-4 py-3">
        <div className="flex min-w-0 items-center gap-3">
          {onBack && (
            <Button
              variant="ghost"
              onClick={onBack}
              className="min-h-11 shrink-0 gap-1.5 px-3"
            >
              <ChevronLeft className="h-4 w-4" /> Back
            </Button>
          )}
          <div className="flex shrink-0 items-center gap-1 text-sm tabular-nums text-muted-foreground">
            <span className="font-medium text-foreground">{current + 1}</span>
            <span>/</span>
            <span>{slides.length}</span>
          </div>
          <span className="hidden shrink-0 text-sm tabular-nums text-muted-foreground sm:inline">
            · {percent}%
          </span>
        </div>
        <div className="mx-2 min-w-0 max-w-md flex-1">
          <div className="h-1.5 overflow-hidden rounded-full bg-muted">
            <motion.div
              className="h-full rounded-full bg-primary"
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.4, ease: "easeOut" }}
            />
          </div>
        </div>
        <div className="flex items-center gap-2 min-w-0 justify-end">
          {slide.emoji && <span className="shrink-0 text-lg">{slide.emoji}</span>}
          <span className="max-w-[140px] truncate text-sm font-medium text-foreground sm:max-w-[220px]">{slide.title}</span>
        </div>
      </div>

      {/* Slide area */}
      <div className="flex-1 relative overflow-hidden">
        {/* Keyboard shortcut hint (desktop only, dismissible) */}
        <AnimatePresence>
          {showKbdHint && (
            <motion.div
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              className="absolute end-4 top-4 z-20 hidden items-center gap-2 rounded-lg border bg-card px-3 py-1.5 text-xs text-muted-foreground shadow-sm md:flex"
            >
              <span>Use</span>
              <kbd className="rounded border bg-muted px-1.5 py-0.5 text-xs font-medium text-foreground">←</kbd>
              <kbd className="rounded border bg-muted px-1.5 py-0.5 text-xs font-medium text-foreground">→</kbd>
              <span>to navigate ·</span>
              <kbd className="rounded border bg-muted px-1.5 py-0.5 text-xs font-medium text-foreground">Esc</kbd>
              <span>exit</span>
            </motion.div>
          )}
        </AnimatePresence>
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={slide.id}
            custom={direction}
            initial={{ opacity: 0, x: direction > 0 ? 100 : -100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: direction > 0 ? -100 : 100 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="absolute inset-0 overflow-y-auto"
          >
            <SlideRenderer slide={slide} />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom nav */}
      <div className="flex shrink-0 items-center justify-between gap-2 border-t bg-card px-4 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))]">
        <div className="flex items-center gap-2">
          {onBack && (
            <Button
              variant="ghost"
              onClick={onBack}
              className="hidden min-h-11 gap-1.5 px-3 sm:inline-flex"
            >
              <ChevronLeft className="h-4 w-4" /> Back
            </Button>
          )}
          <Button
            variant="outline"
            onClick={() => go(-1)}
            disabled={current === 0}
            className="min-h-11 gap-1.5 px-3 sm:px-5"
          >
            <ChevronLeft className="h-4 w-4" /> Previous
          </Button>
        </div>

        {/* Slide dots (show max 12) */}
        <div className="hidden sm:flex items-center gap-1.5">
          {slides.slice(0, 12).map((s, i) => (
            <button
              key={s.id}
              onClick={() => { setDirection(i > current ? 1 : -1); setCurrent(i); }}
              className={`rounded-full transition-all duration-300 ${
                i === current 
                  ? "h-2 w-6 bg-primary" 
                  : i < current 
                    ? "h-2 w-2 bg-primary/40 hover:bg-primary/60" 
                    : "h-2 w-2 bg-muted-foreground/25 hover:bg-muted-foreground/40"
              }`}
            />
          ))}
          {slides.length > 12 && <span className="ms-1 text-xs text-muted-foreground">+{slides.length - 12}</span>}
        </div>

        <Button
          size="sm"
          onClick={() => {
            if (current === slides.length - 1) {
              onBack?.();
            } else {
              go(1);
            }
          }}
          className="min-h-11 gap-1.5 px-4 sm:px-6"
        >
          {current === slides.length - 1 ? "Finish" : "Next"} <ChevronRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}

/* ═══════════ SLIDE RENDERER ═══════════ */
function SlideRenderer({ slide }: { slide: Slide }) {
  const { content } = slide;
  const isTherapyKidsSlide = slide.id.startsWith("th-slide-");
  // Detect Arabic content and switch to RTL for correct layout.
  const hasArabic = /[\u0600-\u06FF]/.test(
    `${slide.title} ${slide.subtitle ?? ""}`
  );
  const dir = hasArabic ? "rtl" : "ltr";

  if (isTherapyKidsSlide) {
    return <TherapyKidsSlideRenderer slide={slide} dir={dir} />;
  }

  return (
    <div dir={dir} className="min-h-full p-4 md:p-8">
      <div className="mx-auto max-w-3xl">
        {/* Slide header */}
        <div className="mb-6 flex items-start gap-4">
          {slide.emoji && (
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-muted text-2xl">
              {slide.emoji}
            </div>
          )}
          <div className="min-w-0 flex-1 pt-0.5">
            <h2 className="text-xl font-semibold leading-tight md:text-2xl">{slide.title}</h2>
            {slide.subtitle && <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{slide.subtitle}</p>}
          </div>
        </div>

        {slide.image && (
          <div className="mb-6 overflow-hidden rounded-2xl border">
            <img
              src={slide.image}
              alt={slide.title}
              loading="lazy"
              className="w-full h-auto object-cover max-h-[320px] md:max-h-[360px]"
            />
          </div>
        )}

        {/* Content by type */}
        {content.kind === "title" && <TitleSlide content={content} />}
        {content.kind === "vocab" && <VocabSlide words={content.words} />}
        {content.kind === "dialogue" && <DialogueSlide lines={content.lines} />}
        {content.kind === "grammar" && <GrammarSlide rule={content.rule} />}
        {content.kind === "exercise" && <ExerciseSlide label={content.label} questions={content.questions} />}
        {content.kind === "summary" && <SummarySlide points={content.points} />}
        {content.kind === "info" && <InfoSlide paragraphs={content.paragraphs} />}
        {content.kind === "story-text" && <StoryTextSlide text={content.text} moral={content.moral} />}
        {content.kind === "video" && <VideoSlide youtubeId={content.youtubeId} sceneContext={content.sceneContext} culturalNote={content.culturalNote} movieTitle={content.movieTitle} />}
        {content.kind === "expressions" && <ExpressionsSlide items={content.items} />}
        {content.kind === "discussion" && <DiscussionSlide questions={content.questions} />}
        {content.kind === "transcript" && <TranscriptSlide lines={content.lines} vocabWords={content.vocabWords} />}
        {content.kind === "song-reward" && <SongRewardSlide youtubeId={content.youtubeId} title={content.title} artist={content.artist} message={content.message} />}
        {content.kind === "listening" && <ListeningSlide audioContext={content.audioContext} tip={content.tip} questions={content.questions} />}
      </div>
    </div>
  );
}

/* ═══════════ KID-FRIENDLY THERAPY RENDERER ═══════════ */
function TherapyKidsSlideRenderer({ slide, dir }: { slide: Slide; dir: "rtl" | "ltr" }) {
  const { content } = slide;

  return (
    <div dir={dir} className="min-h-full p-3 md:p-6">
      <div className="mx-auto max-w-4xl">
        <div className="overflow-hidden rounded-2xl border bg-card p-4 shadow-sm md:p-6">
          <div>
            <div className="mb-5 flex flex-col items-center gap-2 text-center">
              <motion.div
                initial={{ scale: 0.7, rotate: -8 }}
                animate={{ scale: 1, rotate: [0, -3, 3, 0] }}
                transition={{ duration: 0.55, ease: "easeOut" }}
                className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-4xl md:h-20 md:w-20 md:text-5xl"
              >
                {slide.emoji || "🌟"}
              </motion.div>
              <div className="inline-flex rounded-full bg-primary/10 px-4 py-1 text-sm font-semibold text-primary">
                {slide.subtitle || "مغامرة ممتعة"}
              </div>
              <h2 className="max-w-2xl text-2xl font-bold leading-tight md:text-4xl">{slide.title}</h2>
            </div>

            {content.kind === "title" && <TherapyTitleSlide content={content} />}
            {content.kind === "vocab" && <TherapyVocabSlide words={content.words} />}
            {content.kind === "dialogue" && <TherapyDialogueSlide lines={content.lines} />}
            {content.kind === "exercise" && <TherapyExerciseSlide questions={content.questions} />}
            {content.kind === "summary" && <TherapySummarySlide points={content.points} />}
            {content.kind === "info" && <TherapyInfoSlide paragraphs={content.paragraphs} />}
          </div>
        </div>
      </div>
    </div>
  );
}

function TherapyTitleSlide({ content }: { content: { heading: string; description: string; level: string; lessonNumber: number } }) {
  return (
    <div className="py-4 text-center md:py-8">
      <div className="mx-auto mb-5 grid max-w-md grid-cols-3 gap-3 text-center">
        {["اسمع", "قلّد", "العب"].map((label, i) => (
          <motion.div
            key={label}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.12 }}
            className="rounded-xl border bg-background p-3"
          >
            <div className="text-3xl">{["👂", "🎤", "🎮"][i]}</div>
            <p className="mt-1 text-sm font-semibold text-primary">{label}</p>
          </motion.div>
        ))}
      </div>
      <h1 className="text-3xl font-bold leading-tight md:text-5xl">{content.heading}</h1>
      <p className="mx-auto mt-4 max-w-xl text-base font-medium text-muted-foreground md:text-lg">{content.description}</p>
      <div className="mx-auto mt-6 flex max-w-md flex-wrap justify-center gap-2 text-sm font-semibold">
        <span className="rounded-full bg-highlight px-4 py-2 text-highlight-foreground">نجمة {content.lessonNumber}</span>
        <span className="rounded-full bg-muted px-4 py-2 text-foreground">{content.level}</span>
      </div>
    </div>
  );
}

function TherapyInfoSlide({ paragraphs }: { paragraphs: string[] }) {
  return (
    <div className="grid gap-3 md:grid-cols-2">
      {paragraphs.map((p, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.08 }}
          className="rounded-xl border bg-background p-4"
        >
          <div className="mb-2 text-3xl">{["🌟", "🗣️", "🎮", "🏆", "💡", "🎨"][i % 6]}</div>
          <p className="whitespace-pre-line text-base font-medium leading-relaxed text-foreground">{p}</p>
        </motion.div>
      ))}
    </div>
  );
}

function TherapyVocabSlide({ words }: { words: VocabWord[] }) {
  const { speak } = useTTS();

  return (
    <div className="grid gap-3 sm:grid-cols-3">
      {words.map((w, i) => (
        <motion.button
          key={`${w.word}-${i}`}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: i * 0.08 }}
          whileTap={{ scale: 0.96 }}
          onClick={() => speak(`${w.word}. ${w.example}`, "ar-EG", 0.85)}
          className="min-h-44 rounded-xl border bg-background p-4 text-center transition-colors hover:border-primary hover:bg-primary/5"
        >
          <div className="mx-auto mb-3 flex h-20 w-20 items-center justify-center rounded-full bg-muted text-5xl">
            {w.emoji || "⭐"}
          </div>
          <p className="text-xl font-bold leading-tight">{w.word}</p>
          <p className="mt-2 text-sm font-medium text-muted-foreground">{w.meaning}</p>
          <div className="mt-3 inline-flex items-center gap-1 rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
            <Volume2 className="h-3.5 w-3.5" /> اسمع
          </div>
        </motion.button>
      ))}
    </div>
  );
}

function TherapyDialogueSlide({ lines }: { lines: { speaker: string; text: string }[] }) {
  const { speak } = useTTS();

  return (
    <div className="mx-auto max-w-2xl space-y-3">
      {lines.map((line, i) => {
        const child = /طفل|طفلة|الطفل|الطفلة/.test(line.speaker);
        return (
          <motion.div
            key={`${line.speaker}-${i}`}
            initial={{ opacity: 0, x: child ? -18 : 18 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.08 }}
            className={`flex items-end gap-2 ${child ? "justify-start" : "justify-end"}`}
          >
            {child && <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary/10 text-2xl">🧒</div>}
            <button
              onClick={() => speak(line.text, "ar-EG", 0.85)}
              className={`max-w-[82%] rounded-2xl border p-4 text-start ${child ? "rounded-bl-md border-primary/20 bg-primary/10" : "rounded-br-md bg-background"}`}
            >
              <p className="mb-1 text-sm font-semibold text-primary">{line.speaker}</p>
              <p className="text-base font-medium leading-relaxed">{line.text}</p>
            </button>
            {!child && <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-muted text-2xl">👩‍🏫</div>}
          </motion.div>
        );
      })}
    </div>
  );
}

function TherapyExerciseSlide({ questions }: { questions: MCQItem[] }) {
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [showResults, setShowResults] = useState(false);
  const score = questions.reduce((acc, q, i) => acc + (answers[i] === q.correct ? 1 : 0), 0);
  const allAnswered = Object.keys(answers).length === questions.length;

  return (
    <div className="space-y-4">
      {questions.map((q, qi) => (
        <div key={qi} className="rounded-xl border bg-background p-4">
          <p className="mb-3 text-lg font-semibold leading-relaxed"><span className="text-2xl">🎯</span> {q.question}</p>
          <div className="grid gap-2 sm:grid-cols-2">
            {q.options.map((opt, oi) => {
              const selected = answers[qi] === oi;
              const correct = q.correct === oi;
              const resultClass = showResults && correct
                ? "border-success bg-success/10 text-foreground"
                : showResults && selected
                ? "border-destructive bg-destructive/10 text-foreground"
                : selected
                ? "border-primary bg-primary/10 text-foreground"
                : "border-border bg-card hover:border-primary hover:bg-primary/5";

              return (
                <button
                  key={`${opt}-${oi}`}
                  onClick={() => !showResults && setAnswers((prev) => ({ ...prev, [qi]: oi }))}
                  className={`min-h-11 rounded-lg border px-4 py-3 text-start text-base font-medium transition-colors ${resultClass}`}
                >
                  <span className="me-2 inline-flex h-7 w-7 items-center justify-center rounded-full bg-muted text-sm font-semibold">{String.fromCharCode(65 + oi)}</span>
                  {opt}
                </button>
              );
            })}
          </div>
        </div>
      ))}
      <div className="flex justify-center">
        {showResults ? (
          <div className="rounded-full bg-highlight px-6 py-3 text-lg font-semibold text-highlight-foreground">⭐ نتيجتك {score}/{questions.length}</div>
        ) : (
          <Button disabled={!allAnswered} onClick={() => setShowResults(true)} className="min-h-11 px-8">
            شوف النجوم ✨
          </Button>
        )}
      </div>
    </div>
  );
}

function TherapySummarySlide({ points }: { points: string[] }) {
  return (
    <div className="py-4 text-center">
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1, rotate: [0, -6, 6, 0] }}
        transition={{ type: "spring", stiffness: 180, damping: 12 }}
        className="mb-5 text-7xl"
      >
        🏆
      </motion.div>
      <div className="mx-auto grid max-w-2xl gap-3 sm:grid-cols-2">
        {points.map((p, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.12 }}
            className="rounded-xl border bg-background p-4 text-start"
          >
            <p className="text-base font-medium leading-relaxed"><span className="text-2xl">⭐</span> {p}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

/* ═══════════ TITLE SLIDE ═══════════ */
const levelEmojis: Record<string, string> = {
  "A1": "🌱", "A2": "🌿", "B1": "🌳", "B2": "🏔️", "C1": "🚀", "C2": "👑",
  "Reading Course": "📖", "Kids English": "🧒", "Speaking": "🗣️",
  "Listening": "👂", "Writing": "✍️", "Grammar": "📐", "Exam": "📝", "Professional": "💼",
};

function getLevelEmoji(level: string) {
  for (const [key, emoji] of Object.entries(levelEmojis)) {
    if (level.toLowerCase().includes(key.toLowerCase())) return emoji;
  }
  return "📘";
}

function TitleSlide({ content }: { content: { heading: string; description: string; level: string; lessonNumber: number } }) {
  return (
    <div className="flex flex-col items-center justify-center py-8 text-center md:py-14">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 200, damping: 15 }}
        className="mb-6"
      >
        <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-primary/10">
          <span className="text-5xl">{getLevelEmoji(content.level)}</span>
        </div>
      </motion.div>
      <div className="mb-4 inline-flex items-center gap-2 text-sm text-muted-foreground">
        <GraduationCap className="h-4 w-4" />
        {content.level} · Lesson {content.lessonNumber}
      </div>
      <h1 className="max-w-2xl text-3xl font-semibold leading-tight md:text-4xl lg:text-5xl">{content.heading}</h1>
      <p className="mt-4 max-w-lg text-base leading-relaxed text-muted-foreground">{content.description}</p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-2 text-sm text-muted-foreground">
        <span className="flex items-center gap-1.5 rounded-md bg-muted px-3 py-1.5">📚 Vocabulary</span>
        <span className="flex items-center gap-1.5 rounded-md bg-muted px-3 py-1.5">💬 Conversation</span>
        <span className="flex items-center gap-1.5 rounded-md bg-muted px-3 py-1.5">📐 Grammar</span>
        <span className="flex items-center gap-1.5 rounded-md bg-muted px-3 py-1.5">✏️ Exercises</span>
      </div>
    </div>
  );
}

/* ═══════════ VOCAB SLIDE ═══════════ */
function VocabSlide({ words }: { words: VocabWord[] }) {
  const [flipped, setFlipped] = useState<Set<number>>(new Set());
  const [showAll, setShowAll] = useState(false);
  const { speak, speaking } = useTTS();

  const toggle = (i: number) => {
    setFlipped((prev) => {
      const next = new Set(prev);
      next.has(i) ? next.delete(i) : next.add(i);
      return next;
    });
  };

  const revealAll = () => {
    if (showAll) {
      setFlipped(new Set());
      setShowAll(false);
    } else {
      setFlipped(new Set(words.map((_, i) => i)));
      setShowAll(true);
    }
  };

  return (
    <div className="space-y-4">
      {/* Controls */}
      <div className="flex items-center justify-end gap-2">
        <Button variant="outline" onClick={revealAll} className="min-h-10 gap-1.5">
          {showAll ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          {showAll ? "Hide All" : "Reveal All"}
        </Button>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {words.map((w, i) => {
          const isOpen = flipped.has(i);
          return (
            <motion.div
              key={w.word}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              onClick={() => toggle(i)}
              whileTap={{ scale: 0.98 }}
              className="group cursor-pointer overflow-hidden rounded-xl border bg-card shadow-sm transition-colors duration-200 hover:border-primary/40"
            >
              {/* Picture area */}
              <div className="relative flex items-center justify-center overflow-hidden bg-muted/60 py-6">
                <motion.span
                  className="z-10 select-none text-6xl"
                  animate={{ scale: isOpen ? 1.15 : 1, rotate: isOpen ? [0, -5, 5, 0] : 0 }}
                  transition={{ duration: 0.4 }}
                >
                  {w.emoji}
                </motion.span>
                {/* Arabic badge */}
                <span className="absolute end-2 top-2 rounded-md bg-background px-2 py-0.5 text-xs font-medium text-muted-foreground">
                  {w.arabic}
                </span>
                {/* Listen button */}
                <button
                  onClick={(e) => { e.stopPropagation(); speak(`${w.word}. ${w.meaning}. ${w.example}`); }}
                  className="absolute bottom-2 end-2 flex h-10 w-10 items-center justify-center rounded-full bg-background transition-colors hover:bg-primary/10"
                >
                  <Volume2 className="h-4 w-4 text-primary" />
                </button>
              </div>
              {/* Text content */}
              <div className="p-4">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-lg font-semibold">{w.word}</p>
                  <span className="text-xs text-muted-foreground">
                    {isOpen ? "tap to hide" : "tap to reveal"}
                  </span>
                </div>
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="overflow-hidden"
                    >
                      <p className="mt-1.5 text-base text-foreground">
                        {w.meaning}
                      </p>
                      <div className="mt-2 rounded-lg bg-muted/50 px-3 py-2">
                        <p className="text-sm italic text-muted-foreground">"{w.example}"</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

/* ═══════════ DIALOGUE SLIDE ═══════════ */
// Female names
const femaleNames = new Set([
  "Sara", "Emma", "Nour", "Nora", "Lina", "Mona", "Hana", "Dana", "Layla", "Leila",
  "Fatima", "Aisha", "Yasmin", "Jasmine", "Salma", "Rania", "Dina", "Rana", "Maya",
  "Sophia", "Olivia", "Ava", "Mia", "Isabella", "Charlotte", "Amelia", "Emily",
  "Ella", "Grace", "Lily", "Chloe", "Zoe", "Hannah", "Lucy", "Anna", "Sarah",
  "Maria", "Julia", "Sophie", "Alice", "Rose", "Mary", "Jane", "Lisa", "Amy",
  "Rachel", "Laura", "Helen", "Kate", "Katie", "Nancy", "Susan", "Linda", "Karen",
  "Jessica", "Jennifer", "Nicole", "Samantha", "Tina", "Diana", "Reem", "Noura",
  "Mariam", "Huda", "Amira", "Farida", "Malak", "Yara", "Lama", "Dalal", "Abeer",
  "Mom", "Mother", "Mum", "Wife", "Sister", "Daughter", "Grandma", "Grandmother", "Aunt",
  "Ms. Smith", "Ms. Johnson", "Mrs. Smith", "Mrs. Johnson", "Miss", "Lady",
]);

// Kid names / roles
const kidNames = new Set([
  "Tommy", "Timmy", "Bobby", "Billy", "Jimmy", "Danny", "Johnny", "Sammy",
  "Annie", "Molly", "Sally", "Lily", "Rosie", "Daisy", "Penny", "Ruby",
  "Child", "Kid", "Boy", "Girl", "Son", "Daughter", "Baby", "Toddler",
  "Little Ali", "Little Sara", "Student 1", "Student 2",
]);

const speakerAvatars: Record<string, string> = {
  // Education
  Teacher: "👩‍🏫", Coach: "🧑‍💼", Tutor: "👨‍🏫", Professor: "👨‍🎓", Instructor: "👩‍🏫",
  Student: "🧑‍🎓", Learner: "📖", Candidate: "💼", Pupil: "🧑‍🎓", Trainee: "📝",
  // Social
  Friend: "🤝", You: "🙋", Neighbor: "🏡", Colleague: "🤝", Partner: "💑",
  Stranger: "❓", Roommate: "🏠", Classmate: "🎒", "Pen Pal": "✉️",
  // Food & Hospitality
  Waiter: "🍽️", Waitress: "🍽️", Customer: "🛒", Cashier: "💳",
  Chef: "👨‍🍳", Cook: "🍳", Baker: "🧁", Barista: "☕", Bartender: "🍸",
  Server: "🍽️", "Head Chef": "👨‍🍳", "Sous Chef": "🍳",
  // Medical
  Doctor: "👨‍⚕️", Nurse: "👩‍⚕️", Patient: "🤒", Dentist: "🦷",
  Surgeon: "🏥", Therapist: "🧠", Pharmacist: "💊", Paramedic: "🚑",
  Psychologist: "🧠", Veterinarian: "🐾", Vet: "🐾", Optician: "👓",
  // Business & Office
  Interviewer: "📋", Manager: "💼", Receptionist: "🏨", Boss: "👔",
  Client: "🤵", Advisor: "💡", Director: "🎬", Consultant: "📊",
  Analyst: "📈", Editor: "✏️", Writer: "📝", Secretary: "📋",
  CEO: "🏢", CFO: "💹", CTO: "💻", HR: "👥", "HR Manager": "👥",
  Accountant: "🧮", Lawyer: "⚖️", Attorney: "⚖️", Banker: "🏦",
  Investor: "📈", Entrepreneur: "🚀", Freelancer: "💻", Intern: "🎓",
  "Sales Manager": "💰", "Team Member": "👥", "Team Leader": "🏅",
  "Project Manager": "📋", Supervisor: "👔", Coordinator: "📊",
  // Media & Arts
  Anchor: "🎙️", Reporter: "🎤", Journalist: "📰", Photographer: "📷",
  Artist: "🎨", Musician: "🎵", Singer: "🎤", Actor: "🎭", Actress: "🎭",
  Dancer: "💃", Designer: "🎨", Architect: "📐", Filmmaker: "🎥",
  Host: "🎤", Guest: "🪪", Narrator: "📖", Speaker: "🎙️",
  DJ: "🎧", Presenter: "📺", Blogger: "💻", Vlogger: "📹",
  // Law & Authority
  Examiner: "📝", Judge: "⚖️", Officer: "👮", Police: "👮",
  Detective: "🕵️", Inspector: "🔍", Agent: "🕶️", Guard: "💂",
  Soldier: "🎖️", Captain: "⚓", Commander: "🎖️",
  // Transport & Travel
  Pilot: "👨‍✈️", Driver: "🚗", "Taxi Driver": "🚕", "Bus Driver": "🚌",
  "Flight Attendant": "✈️", Navigator: "🧭", Guide: "🗺️", "Tour Guide": "🗺️",
  "Travel Agent": "✈️",
  // Trades & Services
  Engineer: "👷", Mechanic: "🔧", Electrician: "⚡", Plumber: "🔧",
  Carpenter: "🪚", Painter: "🖌️", Gardener: "🌱", Farmer: "👨‍🌾",
  Fisherman: "🎣", Firefighter: "🧑‍🚒", Cleaner: "🧹",
  Librarian: "📚", Shopkeeper: "🏪", Vendor: "🏪", Tailor: "🧵",
  // Tech
  Programmer: "👨‍💻", Developer: "👩‍💻", "IT Support": "🖥️", Technician: "🔌",
  Scientist: "🔬", Researcher: "🔬",
  // Sports
  Referee: "🏁", Athlete: "🏃", Trainer: "🏋️", Player: "⚽",
  // Family
  Dad: "👨", Father: "👨", Husband: "👨", Brother: "👦",
  Grandpa: "👴", Grandfather: "👴", Uncle: "👨",
  Mom: "👩", Mother: "👩", Wife: "👩", Sister: "👧",
  Grandma: "👵", Grandmother: "👵", Aunt: "👩",
  Child: "🧒", Kid: "🧒", Boy: "👦", Girl: "👧", Baby: "👶",
  // Misc
  Chair: "🪑", Volunteer: "🤲", Mentor: "🌟", Assistant: "📎",
  Moderator: "🛡️", Panelist: "🎤", Audience: "👥", Listener: "👂",
};

function getAvatar(speaker: string) {
  if (speakerAvatars[speaker]) return speakerAvatars[speaker];
  if (kidNames.has(speaker)) return speaker.includes("Girl") || ["Annie","Molly","Sally","Lily","Rosie","Daisy","Penny","Ruby","Little Sara"].includes(speaker) ? "👧" : "👦";
  if (femaleNames.has(speaker)) return "👩";
  const maleNames = new Set(["Ali","Ahmed","Mark","Alex","Sam","John","James","Tom","David","Michael","Adam","Omar","Hassan","Mohamed","Youssef","Khalid","Tariq","Ziad","Fadi","Sami","Nabil","Karim","Rami","Bob","Jack","Leo","Ben","Max","Luke","Ryan","Chris","Dan","Steve","Peter","Paul","George","Henry","Kevin","Brian","Eric","Nick","Tony","Joe","Mike","Jake","Ethan","Noah","Liam","Mason","Logan","Mr. Smith","Mr. Johnson","Sir","Carlos","Pedro","Marco","Luis","Diego","Ivan","Raj","Arjun","Wei","Ken","Hiroshi","Yuki","Hans","Franz","Pierre","Jean","Andre","Viktor","Nikolai","Abdul","Hamza","Ibrahim","Bilal","Samir","Amir","Hadi","Walid","Bassam","Majid","Mansour","Faisal","Sultan","Nawaf","Bader","Fahad","Saeed","Rashid","Hamdan"]);
  if (maleNames.has(speaker)) return "👨";
  // Fallback: check for title prefixes
  if (speaker.startsWith("Mr.") || speaker.startsWith("Dr.") || speaker.startsWith("Prof.")) return "👨";
  if (speaker.startsWith("Ms.") || speaker.startsWith("Mrs.") || speaker.startsWith("Miss")) return "👩";
  return "🗣️";
}

function DialogueSlide({ lines }: { lines: { speaker: string; text: string }[] }) {
  const { speak } = useTTS();
  const speakers = [...new Set(lines.map(l => l.speaker))];

  const playAll = () => {
    const fullText = lines.map(l => `${l.speaker} says: ${l.text}`).join(". ");
    speak(fullText);
  };

  return (
    <div className="mx-auto max-w-2xl space-y-3">
      {/* Scene header with characters */}
      <div className="mb-4 flex items-center justify-between gap-3 border-b border-border pb-3">
        <div className="flex flex-wrap items-center gap-3">
          {speakers.map((speaker) => (
            <div key={speaker} className="flex flex-col items-center gap-1">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-muted text-xl">
                {getAvatar(speaker)}
              </div>
              <span className="text-xs text-muted-foreground">{speaker}</span>
            </div>
          ))}
        </div>
        <Button variant="outline" onClick={playAll} className="min-h-10 gap-1.5">
          <Volume2 className="h-4 w-4" /> Listen
        </Button>
      </div>
      {lines.map((line, i) => {
        const isLeft = i % 2 === 0;
        return (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: isLeft ? -20 : 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1 }}
            className={`flex items-end gap-2 ${isLeft ? "justify-start" : "justify-end"} group`}
          >
            {isLeft && (
              <div className="mb-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-muted text-sm">
                {getAvatar(line.speaker)}
              </div>
            )}
            <div
              className={`relative max-w-[80%] rounded-2xl px-4 py-3 ${
                isLeft
                  ? "rounded-bl-sm border bg-card"
                  : "rounded-br-sm bg-primary/10 text-foreground"
              }`}
            >
              <p className="mb-1 text-xs font-semibold text-primary">
                {line.speaker}
              </p>
              <p className="text-base leading-relaxed">{line.text}</p>
              {/* Per-line listen */}
              <button
                onClick={() => speak(line.text)}
                className={`absolute -bottom-2 ${isLeft ? "-right-2" : "-left-2"} flex h-8 w-8 items-center justify-center rounded-full border bg-background opacity-70 transition-opacity group-hover:opacity-100`}
              >
                <Volume2 className="h-3.5 w-3.5 text-primary" />
              </button>
            </div>
            {!isLeft && (
              <div className="mb-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm">
                {getAvatar(line.speaker)}
              </div>
            )}
          </motion.div>
        );
      })}
    </div>
  );
}

/* ═══════════ GRAMMAR SLIDE ═══════════ */
function GrammarSlide({ rule }: { rule: { title: string; explanation: string; examples: { sentence: string; note: string }[] } }) {
  const { speak } = useTTS();
  const grammarEmojis = ["📐", "🔤", "✨", "📏"];

  return (
    <div className="space-y-4">
      {/* Rule card with visual header */}
      {rule.explanation && (
        <div className="overflow-hidden rounded-xl border bg-card shadow-sm">
          <div className="flex items-center gap-3 border-b p-4">
            <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary/10 text-2xl">
              📐
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Grammar rule</p>
              <h3 className="text-lg font-semibold">{rule.title}</h3>
            </div>
          </div>
          <div className="p-4">
            <p className="text-base leading-relaxed text-muted-foreground">{rule.explanation}</p>
          </div>
        </div>
      )}

      {rule.examples.length > 0 && (
        <div className="space-y-2">
          <p className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
            Examples
          </p>
          {rule.examples.map((ex, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              className="group flex items-start gap-3 rounded-lg border bg-card p-3 transition-colors hover:border-primary/40"
            >
              <span className="mt-0.5 text-xl">{grammarEmojis[i % grammarEmojis.length]}</span>
              <div className="min-w-0 flex-1">
                <p className="text-base font-medium">{ex.sentence}</p>
                <p className="mt-0.5 text-sm text-muted-foreground">{ex.note}</p>
              </div>
              <button
                onClick={() => speak(ex.sentence)}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 transition-colors hover:bg-primary/15"
              >
                <Volume2 className="h-4 w-4 text-primary" />
              </button>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}

/* ═══════════ EXERCISE SLIDE ═══════════ */
function getQuestionEmoji(question: string): string {
  const q = question.toLowerCase();

  // Grammar & Language Structure
  if (q.includes("tense") || q.includes("past ") || q.includes("present ") || q.includes("future ")) return "⏳";
  if (q.includes("verb") || q.includes("conjugat")) return "🔤";
  if (q.includes("noun") || q.includes("plural") || q.includes("singular")) return "📝";
  if (q.includes("adjective") || q.includes("describ")) return "🏷️";
  if (q.includes("adverb")) return "💨";
  if (q.includes("preposition") || q.includes("in front") || q.includes("behind") || q.includes("between")) return "📍";
  if (q.includes("pronoun") || q.includes("he ") || q.includes("she ") || q.includes("they ")) return "👤";
  if (q.includes("sentence") || q.includes("clause") || q.includes("phrase")) return "✏️";
  if (q.includes("grammar") || q.includes("correct form") || q.includes("fill in")) return "📐";
  if (q.includes("punctuat") || q.includes("comma") || q.includes("period")) return "❗";
  if (q.includes("passive") || q.includes("active voice")) return "🔄";
  if (q.includes("conditional") || q.includes("if ")) return "🔀";
  if (q.includes("modal") || q.includes("can ") || q.includes("should ") || q.includes("must ")) return "⚙️";
  if (q.includes("article") || q.includes(" a ") || q.includes(" the ")) return "📎";

  // Reading & Comprehension
  if (q.includes("passage") || q.includes("paragraph") || q.includes("text")) return "📄";
  if (q.includes("main idea") || q.includes("theme") || q.includes("summary")) return "🎯";
  if (q.includes("author") || q.includes("writer") || q.includes("narrator")) return "🖊️";
  if (q.includes("meaning") || q.includes("synonym") || q.includes("antonym") || q.includes("definition")) return "🔍";
  if (q.includes("vocabulary") || q.includes("word") || q.includes("term")) return "📚";
  if (q.includes("infer") || q.includes("imply") || q.includes("suggest")) return "🧩";

  // Business & Professional
  if (q.includes("meeting") || q.includes("agenda") || q.includes("conference")) return "📊";
  if (q.includes("email") || q.includes("letter") || q.includes("correspondence")) return "📧";
  if (q.includes("presentation") || q.includes("slide") || q.includes("pitch")) return "📽️";
  if (q.includes("negotiate") || q.includes("deal") || q.includes("contract")) return "🤝";
  if (q.includes("resume") || q.includes("cv") || q.includes("interview") || q.includes("hire")) return "📋";
  if (q.includes("market") || q.includes("brand") || q.includes("advertis")) return "📈";
  if (q.includes("finance") || q.includes("invest") || q.includes("stock") || q.includes("bank")) return "💰";
  if (q.includes("law") || q.includes("legal") || q.includes("court") || q.includes("rights")) return "⚖️";

  // Healthcare & Medical
  if (q.includes("patient") || q.includes("symptom") || q.includes("diagnos")) return "🩺";
  if (q.includes("medicine") || q.includes("drug") || q.includes("prescription")) return "💊";

  // IT & Technology
  if (q.includes("software") || q.includes("program") || q.includes("code") || q.includes("developer")) return "💻";
  if (q.includes("internet") || q.includes("website") || q.includes("online")) return "🌐";
  if (q.includes("data") || q.includes("database") || q.includes("server")) return "🗄️";

  // Aviation
  if (q.includes("flight") || q.includes("pilot") || q.includes("aircraft") || q.includes("aviation")) return "✈️";
  if (q.includes("runway") || q.includes("takeoff") || q.includes("landing") || q.includes("tower")) return "🛫";

  // Hospitality & Tourism
  if (q.includes("hotel") || q.includes("guest") || q.includes("reserv") || q.includes("check-in")) return "🏨";
  if (q.includes("restaurant") || q.includes("menu") || q.includes("order") || q.includes("waiter")) return "🍽️";

  // Communication & Speaking
  if (q.includes("speak") || q.includes("talk") || q.includes("conversation") || q.includes("discuss")) return "🗣️";
  if (q.includes("listen") || q.includes("hear") || q.includes("audio") || q.includes("sound")) return "👂";
  if (q.includes("pronunciat") || q.includes("accent") || q.includes("stress") || q.includes("intonation")) return "🎤";
  if (q.includes("debate") || q.includes("argument") || q.includes("opinion")) return "💬";

  // Writing
  if (q.includes("essay") || q.includes("writing") || q.includes("compose") || q.includes("draft")) return "✍️";
  if (q.includes("report") || q.includes("academic") || q.includes("research")) return "🎓";

  // Social Media & News
  if (q.includes("social media") || q.includes("post") || q.includes("instagram") || q.includes("twitter")) return "📲";
  if (q.includes("news") || q.includes("headline") || q.includes("journal")) return "📰";

  // Kids & Fun Topics
  if (q.includes("color") || q.includes("colour")) return "🎨";
  if (q.includes("animal") || q.includes("dog") || q.includes("cat") || q.includes("bird")) return "🐾";
  if (q.includes("food") || q.includes("eat") || q.includes("fruit") || q.includes("vegetable")) return "🍎";
  if (q.includes("family") || q.includes("mother") || q.includes("father") || q.includes("sister") || q.includes("brother")) return "👨‍👩‍👧‍👦";
  if (q.includes("school") || q.includes("class") || q.includes("teacher") || q.includes("student")) return "🏫";
  if (q.includes("weather") || q.includes("rain") || q.includes("sun") || q.includes("snow")) return "🌤️";
  if (q.includes("time") || q.includes("clock") || q.includes("hour") || q.includes("morning")) return "⏰";
  if (q.includes("number") || q.includes("count") || q.includes("how many")) return "🔢";
  if (q.includes("house") || q.includes("room") || q.includes("home") || q.includes("kitchen")) return "🏠";
  if (q.includes("travel") || q.includes("trip") || q.includes("country") || q.includes("city")) return "🌍";
  if (q.includes("sport") || q.includes("play") || q.includes("game") || q.includes("ball")) return "⚽";
  if (q.includes("music") || q.includes("song") || q.includes("sing")) return "🎵";
  if (q.includes("book") || q.includes("read") || q.includes("story")) return "📖";
  if (q.includes("water") || q.includes("sea") || q.includes("swim") || q.includes("ocean")) return "🌊";
  if (q.includes("tree") || q.includes("flower") || q.includes("garden") || q.includes("nature")) return "🌿";
  if (q.includes("shop") || q.includes("buy") || q.includes("store") || q.includes("money")) return "🛒";
  if (q.includes("job") || q.includes("work") || q.includes("office")) return "💼";
  if (q.includes("doctor") || q.includes("health") || q.includes("hospital")) return "🏥";
  if (q.includes("car") || q.includes("bus") || q.includes("drive") || q.includes("transport")) return "🚗";
  if (q.includes("phone") || q.includes("call") || q.includes("computer")) return "📱";
  if (q.includes("friend") || q.includes("people") || q.includes("meet")) return "🤝";
  if (q.includes("happy") || q.includes("sad") || q.includes("feel") || q.includes("emotion")) return "😊";
  if (q.includes("cloth") || q.includes("wear") || q.includes("dress") || q.includes("shirt")) return "👕";
  if (q.includes("sky") || q.includes("star") || q.includes("moon") || q.includes("night")) return "🌙";

  // Fallback patterns
  if (q.includes("choose") || q.includes("select") || q.includes("pick")) return "👆";
  if (q.includes("true") || q.includes("false") || q.includes("correct")) return "✅";
  if (q.includes("match") || q.includes("pair") || q.includes("connect")) return "🔗";
  if (q.includes("complete") || q.includes("blank") || q.includes("missing")) return "📝";
  if (q.includes("translate") || q.includes("arabic") || q.includes("english")) return "🌐";
  if (q.includes("example") || q.includes("explain")) return "💡";
  if (q.includes("is") || q.includes("are") || q.includes("was") || q.includes("were")) return "💡";
  return "🤔";
}

function ExerciseSlide({ label, questions }: { label: string; questions: MCQItem[] }) {
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [showResults, setShowResults] = useState(false);

  const selectAnswer = (qi: number, oi: number) => {
    if (showResults) return;
    setAnswers((prev) => ({ ...prev, [qi]: oi }));
  };

  const score = questions.reduce(
    (acc, q, i) => acc + (answers[i] === q.correct ? 1 : 0),
    0
  );
  const allAnswered = Object.keys(answers).length === questions.length;

  const reset = () => {
    setAnswers({});
    setShowResults(false);
  };

  return (
    <div className="space-y-4">
      {questions.map((q, qi) => (
        <div key={qi} className="rounded-xl border bg-card p-4 shadow-sm sm:p-5">
          <p className="mb-3 text-base font-semibold sm:text-lg">
            <span className="me-1.5">{getQuestionEmoji(q.question)}</span>
            <span className="me-1.5 text-muted-foreground">{qi + 1}.</span>
            {q.question}
          </p>
          <div className="grid gap-2 sm:grid-cols-2">
            {q.options.map((opt, oi) => {
              const selected = answers[qi] === oi;
              const isCorrect = q.correct === oi;
              let style = "border-border bg-card hover:border-primary hover:bg-primary/5";
              if (showResults && isCorrect) style = "border-success bg-success/10 text-foreground";
              else if (showResults && selected && !isCorrect) style = "border-destructive bg-destructive/10 text-foreground";
              else if (selected) style = "border-primary bg-primary/10 text-foreground";

              return (
                <button
                  key={oi}
                  onClick={() => selectAnswer(qi, oi)}
                  className={`min-h-11 rounded-lg border px-4 py-3 text-start text-base transition-colors ${style}`}
                >
                  <span className="text-muted-foreground">{String.fromCharCode(65 + oi)}.</span> {opt}
                  {showResults && isCorrect && <CheckCircle2 className="ms-1 inline h-4 w-4 text-success" />}
                  {showResults && selected && !isCorrect && <XCircle className="ms-1 inline h-4 w-4 text-destructive" />}
                </button>
              );
            })}
          </div>
        </div>
      ))}

      <div className="flex items-center justify-between pt-2">
        {showResults ? (
          <>
            <p className={`rounded-lg px-3 py-1.5 text-sm font-semibold ${score === questions.length ? "bg-highlight text-highlight-foreground" : ""}`}>
              Score: <span className="tabular-nums">{score}/{questions.length}</span>
              {score === questions.length && " 🎉 Perfect!"}
            </p>
            <Button variant="outline" onClick={reset} className="min-h-11 gap-1.5">
              <RotateCcw className="h-4 w-4" /> Try Again
            </Button>
          </>
        ) : (
          <Button
            onClick={() => setShowResults(true)}
            disabled={!allAnswered}
            className="ms-auto min-h-11"
          >
            Check Answers
          </Button>
        )}
      </div>
    </div>
  );
}

/* ═══════════ SUMMARY SLIDE ═══════════ */
function SummarySlide({ points }: { points: string[] }) {
  return (
    <div className="flex flex-col items-center justify-center text-center py-12">
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 200, damping: 15 }}
        className="mb-4 text-5xl"
      >
        🎉
      </motion.div>
      <h3 className="mb-6 text-2xl font-semibold">Great Job!</h3>
      <div className="max-w-sm space-y-3 text-start">
        {points.map((p, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.15 }}
            className="flex items-center gap-3"
          >
            <CheckCircle2 className="h-5 w-5 shrink-0 text-success" />
            <p className="text-base text-foreground">{p}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

/* ═══════════ INFO SLIDE ═══════════ */
function InfoSlide({ paragraphs }: { paragraphs: string[] }) {
  return (
    <div className="space-y-4">
      {paragraphs.map((p, i) => (
        <p key={i} className="text-base leading-relaxed text-foreground">{p}</p>
      ))}
    </div>
  );
}

/* ═══════════ STORY TEXT SLIDE ═══════════ */
function StoryTextSlide({ text, moral }: { text: string; moral?: string }) {
  const { speak, speaking } = useTTS();
  const plainText = text.replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE00}-\u{FE0F}\u{200D}\u{20E3}\u{E0020}-\u{E007F}]/gu, "");

  return (
    <div className="space-y-4">
      <div className="flex justify-end">
        <Button
          variant="outline"
          className="min-h-10 gap-1.5"
          onClick={() => speak(plainText, "en-US", 0.85)}
          disabled={speaking}
        >
          <Volume2 className="h-4 w-4" />
          {speaking ? "Reading..." : "Listen 🔊"}
        </Button>
      </div>
      <div className="rounded-xl border bg-card p-5 text-lg leading-relaxed sm:p-6">
        {text}
      </div>
      {moral && (
        <div className="rounded-lg bg-primary/5 p-3 text-center text-sm font-medium">
          💡 <strong>Moral:</strong> {moral}
        </div>
      )}
    </div>
  );
}

/* ═══════════ VIDEO SLIDE ═══════════ */
function VideoSlide({ youtubeId, sceneContext, culturalNote, movieTitle }: { youtubeId: string; sceneContext: string; culturalNote?: string; movieTitle: string }) {
  return (
    <div className="space-y-4">
      <div className="relative rounded-xl overflow-hidden border bg-black aspect-video">
        <iframe
          src={`https://www.youtube.com/embed/${youtubeId}`}
          title={movieTitle}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="absolute inset-0 w-full h-full"
        />
      </div>
      <div className="rounded-lg bg-muted/50 p-3 text-sm">
        📝 <strong>Scene Context:</strong> {sceneContext}
      </div>
      {culturalNote && (
        <div className="rounded-lg bg-primary/5 p-3 text-sm">
          🎬 <strong>Did you know?</strong> {culturalNote}
        </div>
      )}
    </div>
  );
}

/* ═══════════ EXPRESSIONS SLIDE ═══════════ */
function ExpressionsSlide({ items }: { items: { phrase: string; meaning: string; arabic: string; emoji: string }[] }) {
  const { speak } = useTTS();

  return (
    <div className="grid gap-3">
      {items.map((e) => (
        <div
          key={e.phrase}
          className="cursor-pointer rounded-xl border bg-card p-4 transition-colors hover:border-primary/40 hover:bg-primary/5"
          onClick={() => speak(e.phrase)}
        >
          <div className="flex items-start gap-3">
            <span className="text-2xl">{e.emoji}</span>
            <div className="flex-1">
              <p className="text-base font-semibold">"{e.phrase}"</p>
              <p className="mt-1 text-sm text-muted-foreground">{e.meaning}</p>
              <p className="mt-0.5 text-sm text-muted-foreground">({e.arabic})</p>
            </div>
            <Volume2 className="mt-1 h-4 w-4 shrink-0 text-primary" />
          </div>
        </div>
      ))}
    </div>
  );
}

/* ═══════════ TRANSCRIPT SLIDE (Tap-to-Translate) ═══════════ */
function TranscriptSlide({ lines, vocabWords }: { lines: { time: string; text: string; translation: string }[]; vocabWords?: string[] }) {
  const [revealed, setRevealed] = useState<Set<number>>(new Set());
  const [showAll, setShowAll] = useState(false);
  const { speak } = useTTS();

  const toggle = (i: number) => {
    setRevealed((prev) => {
      const next = new Set(prev);
      next.has(i) ? next.delete(i) : next.add(i);
      return next;
    });
  };

  const revealAll = () => {
    if (showAll) {
      setRevealed(new Set());
      setShowAll(false);
    } else {
      setRevealed(new Set(lines.map((_, i) => i)));
      setShowAll(true);
    }
  };

  const highlightVocab = (text: string) => {
    if (!vocabWords || vocabWords.length === 0) return <>{text}</>;
    const regex = new RegExp(`\\b(${vocabWords.map(w => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})\\b`, 'gi');
    const parts = text.split(regex);
    return (
      <>
        {parts.map((part, i) => {
          const isVocab = vocabWords.some(w => w.toLowerCase() === part.toLowerCase());
          return isVocab ? (
            <span key={i} className="font-semibold text-primary underline decoration-primary/30 decoration-2 underline-offset-2 cursor-help" title={`Vocabulary word: ${part}`}>
              {part}
            </span>
          ) : (
            <span key={i}>{part}</span>
          );
        })}
      </>
    );
  };

  return (
    <div className="space-y-3">
      {/* Controls */}
      <div className="flex items-center justify-between">
        <p className="flex items-center gap-1.5 text-sm text-muted-foreground">
          👆 Tap each line to reveal Arabic translation
        </p>
        <div className="flex items-center gap-2">
          <Button variant="ghost" onClick={revealAll} className="min-h-10 gap-1.5">
            {showAll ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            {showAll ? "Hide All" : "Show All"}
          </Button>
          <Button
            variant="outline"
            className="min-h-10 gap-1.5"
            onClick={() => {
              const fullText = lines.map(l => l.text).join('. ');
              speak(fullText, "en-US", 0.85);
            }}
          >
            <Volume2 className="h-4 w-4" /> Listen All
          </Button>
        </div>
      </div>

      {/* Transcript lines */}
      <div className="space-y-2">
        {lines.map((line, i) => {
          const isRevealed = revealed.has(i);
          return (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              onClick={() => toggle(i)}
              className={`group cursor-pointer overflow-hidden rounded-xl border transition-colors duration-200 ${
                isRevealed
                  ? "border-primary/30 bg-primary/5"
                  : "bg-card hover:border-primary/30 hover:bg-muted/40"
              }`}
            >
              <div className="flex items-start gap-3 p-3.5">
                {/* Timestamp */}
                <div className="shrink-0 flex flex-col items-center gap-1">
                  <span className="rounded-md bg-muted px-2 py-0.5 font-mono text-xs text-muted-foreground">
                    {line.time}
                  </span>
                  <button
                    onClick={(e) => { e.stopPropagation(); speak(line.text); }}
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 transition-colors hover:bg-primary/15"
                  >
                    <Volume2 className="h-4 w-4 text-primary" />
                  </button>
                </div>

                {/* Text content */}
                <div className="flex-1 min-w-0">
                  <p className="text-base leading-relaxed">
                    🇬🇧 {highlightVocab(line.text)}
                  </p>

                  <AnimatePresence>
                    {isRevealed && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden"
                      >
                        <p className="mt-2 border-t pt-2 text-base text-muted-foreground" dir="rtl">
                          🇸🇦 {line.translation}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Reveal indicator */}
                <div className="shrink-0 mt-1">
                  {isRevealed ? (
                    <EyeOff className="h-4 w-4 text-primary" />
                  ) : (
                    <Eye className="h-4 w-4 text-muted-foreground transition-colors group-hover:text-foreground" />
                  )}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Legend */}
      {vocabWords && vocabWords.length > 0 && (
        <div className="flex items-center gap-2 pt-2 text-xs text-muted-foreground">
          <span className="font-semibold text-primary underline decoration-primary/30 decoration-2 underline-offset-2">Highlighted words</span>
          <span>= vocabulary from this lesson</span>
        </div>
      )}
    </div>
  );
}

/* ═══════════ DISCUSSION SLIDE ═══════════ */
function DiscussionSlide({ questions }: { questions: { question: string; modelAnswer: string; emoji: string }[] }) {
  const [revealed, setRevealed] = useState<Set<number>>(new Set());

  const toggle = (i: number) => {
    setRevealed((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });
  };

  return (
    <div className="grid gap-3">
      {questions.map((q, i) => (
        <div key={i} className="space-y-2 rounded-xl border bg-card p-4 shadow-sm">
          <div className="flex items-start gap-3">
            <span className="shrink-0 text-2xl">{q.emoji}</span>
            <p className="text-base font-semibold leading-relaxed sm:text-lg">{q.question}</p>
          </div>

          <button
            onClick={() => toggle(i)}
            className="ms-11 flex min-h-10 items-center gap-2 text-sm font-medium text-primary transition-colors hover:text-primary/80"
          >
            {revealed.has(i) ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            {revealed.has(i) ? "Hide Model Answer" : "Show Model Answer"}
          </button>

          {revealed.has(i) && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              className="ms-11 rounded-lg bg-muted/60 p-3"
            >
              <p className="text-sm text-muted-foreground leading-relaxed">
                <span className="font-semibold text-foreground">💡 Model Answer: </span>
                {q.modelAnswer}
              </p>
            </motion.div>
          )}
        </div>
      ))}
    </div>
  );
}

/* ═══════════ SONG REWARD SLIDE ═══════════ */
function SongRewardSlide({ youtubeId, title, artist, message }: { youtubeId: string; title: string; artist: string; message: string }) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const colors = [
      'hsl(var(--primary))', 'hsl(var(--accent))', '#ec4899', '#a855f7', '#3b82f6', '#22c55e', '#f59e0b', '#ef4444'
    ];
    const shapes = ['circle', 'square', 'triangle'];
    const pieces: HTMLDivElement[] = [];

    for (let i = 0; i < 60; i++) {
      const piece = document.createElement('div');
      const color = colors[Math.floor(Math.random() * colors.length)];
      const shape = shapes[Math.floor(Math.random() * shapes.length)];
      const size = Math.random() * 8 + 4;
      const left = Math.random() * 100;
      const delay = Math.random() * 1.5;
      const duration = Math.random() * 2 + 2;
      const rotation = Math.random() * 720 - 360;
      const drift = Math.random() * 80 - 40;

      piece.style.cssText = `
        position: absolute; top: -12px; left: ${left}%;
        width: ${size}px; height: ${size}px;
        background: ${color}; opacity: 0;
        border-radius: ${shape === 'circle' ? '50%' : shape === 'square' ? '2px' : '0'};
        ${shape === 'triangle' ? `background: transparent; width: 0; height: 0; border-left: ${size/2}px solid transparent; border-right: ${size/2}px solid transparent; border-bottom: ${size}px solid ${color};` : ''}
        pointer-events: none; z-index: 50;
        animation: confetti-fall ${duration}s ease-in ${delay}s forwards;
        --drift: ${drift}px; --rotation: ${rotation}deg;
      `;
      container.appendChild(piece);
      pieces.push(piece);
    }

    return () => { pieces.forEach(p => p.remove()); };
  }, []);

  return (
    <div ref={containerRef} className="space-y-4 text-center relative overflow-hidden">
      <style>{`
        @keyframes confetti-fall {
          0% { opacity: 1; transform: translateY(0) translateX(0) rotate(0deg); }
          100% { opacity: 0; transform: translateY(420px) translateX(var(--drift)) rotate(var(--rotation)); }
        }
      `}</style>
      <div className="inline-flex items-center gap-2 rounded-full bg-highlight px-4 py-1.5 text-highlight-foreground animate-scale-in">
        <span className="text-lg">🎵</span>
        <span className="text-sm font-semibold">
          Song Reward
        </span>
      </div>
      <p className="text-sm text-muted-foreground max-w-md mx-auto">{message}</p>
      <div className="relative mx-auto aspect-video max-w-lg overflow-hidden rounded-2xl border bg-black">
        <iframe
          src={`https://www.youtube.com/embed/${youtubeId}?autoplay=0`}
          title={`${title} - ${artist}`}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="absolute inset-0 w-full h-full"
        />
      </div>
      <div className="space-y-1">
        <p className="text-lg font-semibold">{title}</p>
        <p className="text-sm text-muted-foreground">{artist}</p>
      </div>
      <p className="text-sm text-muted-foreground">🎧 Enjoy the music — you earned it!</p>
    </div>
  );
}

/* ═══════════ LISTENING SLIDE ═══════════ */
function ListeningSlide({ audioContext, tip, questions }: { audioContext: string; tip: string; questions: { question: string; options: string[]; correct: number }[] }) {
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [showResults, setShowResults] = useState(false);

  const handleSelect = (qi: number, oi: number) => {
    if (showResults) return;
    setAnswers(prev => ({ ...prev, [qi]: oi }));
  };

  const score = questions.reduce((s, q, i) => s + (answers[i] === q.correct ? 1 : 0), 0);
  const allAnswered = Object.keys(answers).length === questions.length;

  return (
    <div className="mx-auto max-w-2xl space-y-4">
      <div className="rounded-xl bg-primary/5 p-4 text-center">
        <span className="mb-2 block text-3xl">🎧</span>
        <p className="text-base font-medium">{audioContext}</p>
        <p className="mt-1 text-sm text-muted-foreground">💡 {tip}</p>
      </div>

      {questions.map((q, qi) => {
        const selected = answers[qi];
        return (
          <div key={qi} className="rounded-xl border bg-card p-4 shadow-sm sm:p-5">
            <p className="mb-3 text-base font-semibold sm:text-lg">{qi + 1}. {q.question}</p>
            <div className="space-y-2">
              {q.options.map((opt, oi) => {
                let cls = "min-h-11 rounded-lg border px-4 py-3 text-base cursor-pointer transition-colors hover:border-primary hover:bg-primary/5";
                if (showResults) {
                  if (oi === q.correct) cls += " border-success bg-success/10 text-foreground";
                  else if (selected === oi) cls += " border-destructive bg-destructive/10 text-foreground";
                } else if (selected === oi) {
                  cls += " border-primary bg-primary/10 text-foreground";
                }
                return (
                  <button key={oi} onClick={() => handleSelect(qi, oi)} className={`w-full text-start ${cls}`}>
                    {opt}
                  </button>
                );
              })}
            </div>
          </div>
        );
      })}

      {allAnswered && !showResults && (
        <button
          onClick={() => setShowResults(true)}
          className="min-h-11 w-full rounded-lg bg-primary text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
        >
          Check Answers
        </button>
      )}

      {showResults && (
        <div className={`rounded-xl p-4 text-center ${score === questions.length ? "bg-highlight/25" : "bg-muted/50"}`}>
          <p className="text-lg font-semibold tabular-nums">
            {score}/{questions.length} correct
          </p>
          <p className="mt-1 text-sm text-muted-foreground">
            {score === questions.length ? "🎉 Perfect!" : score >= questions.length / 2 ? "👏 Good job!" : "Keep practicing!"}
          </p>
        </div>
      )}
    </div>
  );
}
