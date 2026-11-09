import { useEffect, useState } from "react";

const modules = import.meta.glob<{ default: { url: string } }>("@/assets/hero-slides/*.asset.json", { eager: true });
const SLIDES = Object.keys(modules)
  .sort((a, b) => (parseInt(a.match(/(\d+)\.jpg/)?.[1] ?? "0") - parseInt(b.match(/(\d+)\.jpg/)?.[1] ?? "0")))
  .map((k) => modules[k].default.url);

/** Crossfading photo slideshow; add photos by dropping new pointers into assets/hero-slides. */
export default function HeroSlideshow({ interval = 4500 }: { interval?: number }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (SLIDES.length < 2) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % SLIDES.length), interval);
    return () => window.clearInterval(id);
  }, [interval]);

  return (
    <>
      {SLIDES.map((src, i) => (
        <img
          key={src}
          src={src}
          alt={`The English Club Alexandria photo ${i + 1}`}
          className={`absolute inset-0 h-full w-full object-cover transition-all duration-[1500ms] ease-in-out ${
            i === index ? "opacity-100 scale-105" : "opacity-0 scale-100"
          }`}
          loading={i === 0 ? "eager" : "lazy"}
          aria-hidden={i !== index}
        />
      ))}
      <div className="absolute bottom-28 left-1/2 z-10 flex -translate-x-1/2 gap-1.5 sm:bottom-44">
        {SLIDES.map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => setIndex(i)}
            aria-label={`Show photo ${i + 1}`}
            className={`h-1.5 rounded-full transition-all ${i === index ? "w-6 bg-primary" : "w-1.5 bg-card/70"}`}
          />
        ))}
      </div>
    </>
  );
}
