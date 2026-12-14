import { useEffect, useMemo, useState } from "react";
import classroomAerial from "@/assets/classroom-aerial.jpg";
import heroStudents from "@/assets/hero-students.jpg";
import studentsLearning from "@/assets/students-learning.jpg";
import pccPresentation from "@/assets/pcc-presentation.jpg";
import pccAwards from "@/assets/pcc-awards.jpg";

/** Bundled club photos, used when hosted photos are missing or fail to load. */
const FALLBACK = [classroomAerial, heroStudents, studentsLearning, pccPresentation, pccAwards];

const modules = import.meta.glob<{ default: { url: string } }>("@/assets/hero-slides/*.asset.json", { eager: true });
const SLIDES = Object.keys(modules)
  .sort((a, b) => (parseInt(a.match(/(\d+)\.jpg/)?.[1] ?? "0") - parseInt(b.match(/(\d+)\.jpg/)?.[1] ?? "0")))
  .map((k) => modules[k].default.url);

/** Crossfading photo slideshow; add photos by dropping new pointers into assets/hero-slides. */
export default function HeroSlideshow({ interval = 4500 }: { interval?: number }) {
  const [index, setIndex] = useState(0);
  const [failed, setFailed] = useState<Set<string>>(() => new Set());
  const slides = useMemo(() => {
    const ok = SLIDES.filter((u) => !failed.has(u));
    const list = ok.length ? ok : FALLBACK.filter((u) => !failed.has(u));
    return list.length ? list : [FALLBACK[0]];
  }, [failed]);
  const markFailed = (u: string) => setFailed((prev) => (prev.has(u) ? prev : new Set(prev).add(u)));
  const current = index % slides.length;

  useEffect(() => {
    if (slides.length < 2) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % slides.length), interval);
    return () => window.clearInterval(id);
  }, [interval, slides.length]);

  return (
    <>
      {slides.map((src, i) => (
        <div
          key={src}
          className={`absolute inset-0 transition-opacity duration-[1200ms] ease-in-out ${i === current ? "opacity-100" : "opacity-0"}`}
          aria-hidden={i !== current}
        >
          {/* Blurred fill so every photo shows whole, whatever its shape */}
          <img src={src} alt="" className="absolute inset-0 h-full w-full scale-110 object-cover blur-2xl brightness-75" loading={i === 0 ? "eager" : "lazy"} />
          <img
            src={src}
            alt={`The English Club Alexandria photo ${i + 1}`}
            className={`absolute inset-0 h-full w-full object-contain [image-rendering:high-quality]`}
            decoding="async"
            onError={() => markFailed(src)}
            loading={i === 0 ? "eager" : "lazy"}
          />
        </div>
      ))}
      {slides.length > 1 && <div className="absolute bottom-28 left-1/2 z-10 flex -translate-x-1/2 gap-1.5 sm:bottom-44">
        {slides.map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => setIndex(i)}
            aria-label={`Show photo ${i + 1}`}
            className={`h-1.5 rounded-full transition-all ${i === current ? "w-6 bg-primary" : "w-1.5 bg-card/70"}`}
          />
        ))}
      </div>}
    </>
  );
}
