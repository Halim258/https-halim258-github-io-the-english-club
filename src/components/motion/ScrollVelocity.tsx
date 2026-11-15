import { useEffect, useRef, type ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { prefersReducedMotion } from "./useReducedMotion";

gsap.registerPlugin(ScrollTrigger);

/** React Bits-style scroll-velocity marquee: drifts by itself and speeds up while scrolling. */
export default function ScrollVelocity({ children, speed = 40 }: { children: ReactNode; speed?: number }) {
  const track = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = track.current;
    if (!el || prefersReducedMotion()) return;
    const half = () => el.scrollWidth / 2;
    let x = 0;
    let boost = 0;
    const st = ScrollTrigger.create({ onUpdate: (self) => { boost = Math.min(Math.abs(self.getVelocity()) / 150, 12) * Math.sign(self.getVelocity() || 1); } });
    const tick = (_t: number, dt: number) => {
      boost *= 0.92;
      x -= ((speed * (1 + Math.abs(boost))) * dt) / 1000;
      const w = half();
      if (w > 0 && -x >= w) x += w;
      gsap.set(el, { x });
    };
    gsap.ticker.add(tick);
    return () => { gsap.ticker.remove(tick); st.kill(); };
  }, [speed]);
  return (
    <div className="relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)]">
      <div ref={track} className="flex w-max gap-4 md:gap-6">
        <div className="flex shrink-0 gap-4 md:gap-6">{children}</div>
        <div className="flex shrink-0 gap-4 md:gap-6" aria-hidden="true">{children}</div>
      </div>
    </div>
  );
}
