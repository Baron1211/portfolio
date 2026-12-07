"use client";
import { useEffect, useRef } from "react";
import { gsap, prefersReducedMotion } from "@/lib/gsap";

const lines = ["I DON'T JUST", "BUILD", "SOFTWARE.", "I BUILD", "POSSIBILITIES."];

export default function Statement() {
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    if (prefersReducedMotion() || !root.current) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ scrollTrigger: { trigger: root.current, start: "top top", end: "+=140%", pin: true, scrub: 0.8 } });
      tl.fromTo("[data-l]", { yPercent: 110, opacity: 0.1 }, { yPercent: 0, opacity: 1, stagger: 0.5, ease: "power2.out", duration: 1 }, 0);
      tl.to("[data-ring]", { rotate: (i) => (i % 2 ? -180 : 180), scale: 1.25, ease: "none", duration: 4 }, 0);
      tl.fromTo("[data-orb]", { scale: 0.4, opacity: 0.2 }, { scale: 1.3, opacity: 0.9, ease: "none", duration: 4 }, 0);
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} className="relative z-30 flex h-[100svh] items-center overflow-hidden bg-ink px-5 md:px-10">
      <div aria-hidden className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <div data-orb className="absolute h-[60vmin] w-[60vmin] rounded-full bg-[radial-gradient(circle,rgba(124,92,255,.5),rgba(77,124,255,.12)_55%,transparent_70%)] blur-2xl" />
        {[34, 52, 72].map((s, i) => (<div key={s} data-ring className="absolute rounded-full border border-silver/25" style={{ width: `${s}vmax`, height: `${s * 0.42}vmax`, transform: `rotate(${i * 35}deg)` }} />))}
      </div>
      <h2 className="display relative w-full text-[7.2vw]" aria-label="I don't just build software. I build possibilities.">
        {lines.map((l, i) => (
          <span key={l} className="line-mask pb-[.1em]"><span data-l className={`block ${i > 2 ? "chrome md:pl-[8vw]" : ""} ${i === 4 ? "text-violet" : ""}`} style={i === 4 ? { WebkitTextFillColor: "initial" } : undefined}>{l}</span></span>
        ))}
      </h2>
    </section>
  );
}
