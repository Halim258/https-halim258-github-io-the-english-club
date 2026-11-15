import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/** Thin brand-red reading-progress bar at the very top of scrolling pages. */
export default function ScrollProgress() {
  const ref = useRef<HTMLDivElement>(null);
  const { pathname } = useLocation();
  const hidden = pathname.startsWith("/courses/");
  useEffect(() => {
    if (hidden || !ref.current) return;
    const tween = gsap.fromTo(ref.current, { scaleX: 0 }, {
      scaleX: 1, ease: "none",
      scrollTrigger: { start: 0, end: "max", scrub: 0.3 },
    });
    return () => { tween.scrollTrigger?.kill(); tween.kill(); };
  }, [hidden, pathname]);
  if (hidden) return null;
  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 right-0 top-0 z-[100] h-[3px] origin-left scale-x-0 bg-primary"
      style={{ top: "env(safe-area-inset-top)" }}
    />
  );
}
