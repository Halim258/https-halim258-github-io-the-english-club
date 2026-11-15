import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { prefersReducedMotion } from "./useReducedMotion";

/** React Bits-style split text: letters rise in one after another. */
export default function SplitText({ text, delay = 0, className = "" }: { text: string; delay?: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  useLayoutEffect(() => {
    if (!ref.current || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.from("[data-char]", { yPercent: 110, opacity: 0, rotate: 6, duration: 0.8, ease: "power4.out", stagger: 0.035, delay });
    }, ref);
    return () => ctx.revert();
  }, [delay]);
  return (
    <span ref={ref} className={`inline-block ${className}`} aria-label={text}>
      {text.split(" ").map((word, wi, arr) => (
        <span key={wi} className="inline-block overflow-hidden whitespace-nowrap pb-[0.08em] align-bottom" aria-hidden="true">
          {Array.from(word).map((c, ci) => (
            <span key={ci} data-char className="inline-block will-change-transform">{c}</span>
          ))}
          {wi < arr.length - 1 && <span className="inline-block">&nbsp;</span>}
        </span>
      ))}
    </span>
  );
}
