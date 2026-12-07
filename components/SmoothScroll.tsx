"use client";
import { useEffect } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger, prefersReducedMotion } from "@/lib/gsap";
import { scrollState, pointer } from "@/lib/input";

declare global { interface Window { __lenis?: Lenis } }

export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const reduced = prefersReducedMotion();
    const lenis = new Lenis({ duration: reduced ? 0 : 1.25, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), smoothWheel: !reduced });
    window.__lenis = lenis;
    lenis.on("scroll", (l: Lenis) => {
      ScrollTrigger.update();
      scrollState.y = l.scroll;
      scrollState.velocity = l.velocity;
      scrollState.progress = Math.min(1.5, l.scroll / window.innerHeight);
    });
    const tick = (t: number) => lenis.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const onMove = (e: PointerEvent) => {
      pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    // handle in-page hash on first load (e.g. coming back from a case study)
    if (window.location.hash) {
      const el = document.querySelector(window.location.hash);
      if (el) setTimeout(() => lenis.scrollTo(el as HTMLElement, { immediate: true }), 50);
    }
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("load", refresh);
      gsap.ticker.remove(tick);
      lenis.destroy();
      delete window.__lenis;
    };
  }, []);
  return <>{children}</>;
}
