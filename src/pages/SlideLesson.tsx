import { useParams, useNavigate, Navigate } from "react-router-dom";
import { lessons } from "@/data/lessons";
import { generateSlides } from "@/data/slide-types";
import { generateArabicLessonSlides } from "@/data/arabic-lesson-slide-generator";
import { generateArabicDrawingSlides } from "@/data/arabic-drawing-slide-generator";
import { generateArabicTherapySlides } from "@/data/arabic-therapy-slide-generator";
import SlideViewer from "@/components/SlideViewer";
import DrawingSubmissionPanel from "@/components/DrawingSubmissionPanel";
import { useAuth } from "@/hooks/useAuth";
import { useStudyTimer } from "@/lib/study-time";

/**
 * Levels that intentionally use the slide-deck player.
 * Everything else (standard CEFR language courses) uses the tabbed LessonPage,
 * so the same lesson never renders in two different layouts.
 */
function usesSlidePlayer(levelId?: string) {
  if (typeof levelId !== "string") return false;
  return levelId.startsWith("ar-") || levelId === "kids";
}

export default function SlideLesson() {
  const { levelId, lessonId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  useStudyTimer(user?.id, levelId);

  const key = `${levelId}-${lessonId}`;
  const lesson = lessons[key];

  if (!usesSlidePlayer(levelId)) {
    return <Navigate to={`/courses/${levelId}/${lessonId}`} replace />;
  }

  if (!lesson) {
    return (
      <div className="flex h-[60vh] flex-col items-center justify-center px-4 text-center">
        <span className="mb-4 text-4xl">📭</span>
        <h1 className="mb-2 text-2xl font-semibold">Lesson Not Found</h1>
        <p className="mb-6 text-sm text-muted-foreground">
          The lesson "{key}" doesn't exist yet.
        </p>
        <button
          onClick={() => navigate(-1)}
          className="inline-flex min-h-11 items-center rounded-lg border border-border bg-card px-4 text-sm font-medium text-primary hover:bg-muted"
        >
          ← Go Back
        </button>
      </div>
    );
  }

  const isMusicCourse = typeof levelId === "string" && levelId.startsWith("ar-mus");
  const isDrawingCourse = typeof levelId === "string" && levelId.startsWith("ar-draw");
  const isTherapyCourse = typeof levelId === "string" && (levelId.startsWith("ar-th") || levelId.startsWith("ar-sp"));
  const slides = isDrawingCourse
    ? generateArabicDrawingSlides(lesson)
    : isTherapyCourse
    ? generateArabicTherapySlides(lesson)
    : isMusicCourse
    ? generateArabicLessonSlides(lesson)
    : generateSlides(lesson);

  return (
    <>
      <SlideViewer
        slides={slides}
        onBack={() => navigate(-1)}
        lessonKey={key}
      />
      {isDrawingCourse && (
        <DrawingSubmissionPanel
          levelId={levelId!}
          lessonNumber={lesson.lessonNumber}
          lessonTitle={lesson.title}
        />
      )}
    </>
  );
}
