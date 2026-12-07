"use client";
import { useEffect, useRef } from "react";
import { journey } from "@/data/journey";
import { gsap, prefersReducedMotion } from "@/lib/gsap";
import Split from "./Split";

export default function Journey() {
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    if (prefersReducedMotion() || !root.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo("[data-line-fill]", { scaleY: 0 }, { scaleY: 1, ease: "none", scrollTrigger: { trigger: "[data-track]", start: "top 70%", end: "bottom 60%", scrub: 0.6 } });
      gsap.utils.toArray<HTMLElement>("[data-ms]").forEach((el, i) => {
        const side = i % 2 === 0 ? -50 : 50;
        gsap.from(el, { opacity: 0, x: window.innerWidth > 768 ? side : 0, y: 40, duration: 1.1, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 82%" } });
        gsap.from(el.querySelector("[data-node]"), { scale: 0, duration: 0.8, ease: "back.out(2)", scrollTrigger: { trigger: el, start: "top 80%" } });
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} id="journey" className="relative z-30 bg-ink px-5 py-28 md:px-10 md:py-44">
      <div className="mono mb-10 flex items-center gap-4 text-steel"><span className="text-violet">04</span><span className="h-px w-12 bg-white/20" />Journey</div>
      <Split text="THE PATH SO FAR" as="h2" className="display mb-20 text-[clamp(2.2rem,7vw,7rem)] md:mb-32" />
      <div data-track className="relative mx-auto max-w-6xl">
        <div className="absolute bottom-0 left-[11px] top-0 w-px bg-white/10 md:left-1/2" />
        <div data-line-fill className="absolute bottom-0 left-[11px] top-0 w-px origin-top bg-gradient-to-b from-violet via-electric to-violet md:left-1/2" />
        <ol className="space-y-16 md:space-y-28">
          {journey.map((m, i) => {
            const left = i % 2 === 0;
            return (
              <li key={m.title} data-ms className="relative grid pl-12 md:grid-cols-2 md:pl-0">
                <span data-node className="absolute left-0 top-1.5 flex h-6 w-6 items-center justify-center rounded-full border border-violet bg-ink md:left-1/2 md:-translate-x-1/2"><span className="h-2 w-2 rounded-full bg-violet shadow-[0_0_16px_4px_rgba(124,92,255,.7)]" /></span>
                <div className={`${left ? "md:pr-20 md:text-right" : "md:col-start-2 md:pl-20"}`}>
                  <p className="display chrome text-[clamp(2.4rem,5vw,4.6rem)]">{m.year}</p>
                  <h3 className="mt-4 text-xl font-semibold text-white md:text-2xl">{m.title}</h3>
                  <p className="mt-2 max-w-sm text-steel md:inline-block">{m.text}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
