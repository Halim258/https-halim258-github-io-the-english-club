import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Capacitor } from "@capacitor/core";

gsap.registerPlugin(ScrollTrigger);

/** Site-wide Lenis smooth scroll synced with GSAP ScrollTrigger.
 *  Disabled on fullscreen course players, native apps and reduced-motion users. */
export default function SmoothScroll() {
  const { pathname } = useLocation();
  const disabled =
    pathname.startsWith("/courses/") ||
    Capacitor.isNativePlatform() ||
    (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  useEffect(() => {
    if (disabled) return;
    document.documentElement.style.scrollBehavior = "auto";
    const lenis = new Lenis({
      duration: 1.1,
      smoothWheel: true,
      anchors: { offset: -80 },
      // Let inner scroll boxes (chat lists, panels) scroll natively with the wheel.
      allowNestedScroll: true,
      // Never hijack the wheel inside pop-ups, menus or Radix scroll areas.
      prevent: (node: HTMLElement) =>
        !!node.closest?.(
          '[role="dialog"],[role="alertdialog"],[role="menu"],[role="listbox"],[data-radix-popper-content-wrapper],[data-radix-scroll-area-viewport],[data-lenis-prevent]',
        ),
    });
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (t: number) => lenis.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      document.documentElement.style.scrollBehavior = "";
    };
  }, [disabled]);

  useEffect(() => {
    ScrollTrigger.refresh();
  }, [pathname]);

  return null;
}
