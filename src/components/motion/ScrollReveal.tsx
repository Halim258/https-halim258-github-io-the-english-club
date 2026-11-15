import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { prefersReducedMotion } from "./useReducedMotion";

gsap.registerPlugin(ScrollTrigger);

/** Section headings on public pages sharpen into view as you scroll (React Bits "Scroll Reveal" style). */
export default function ScrollReveal() {
  const { pathname } = useLocation();
  useEffect(() => {
    if (pathname.startsWith("/courses/") || prefersReducedMotion()) return;
    const id = window.setTimeout(() => {
      const heads = gsap.utils.toArray<HTMLElement>("main section h2, section h2.font-display").filter((h) => !h.dataset.revealed);
      heads.forEach((h) => {
        h.dataset.revealed = "1";
        gsap.from(h, {
          opacity: 0, y: 28, filter: "blur(8px)", duration: 0.9, ease: "power3.out",
          scrollTrigger: { trigger: h, start: "top 88%", once: true },
        });
      });
      ScrollTrigger.refresh();
    }, 400);
    return () => window.clearTimeout(id);
  }, [pathname]);
  return null;
}
