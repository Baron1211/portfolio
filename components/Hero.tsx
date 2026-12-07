"use client";
import { useEffect, useRef } from "react";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { site } from "@/data/site";
import Split from "./Split";
import Magnetic from "./Magnetic";
import { gsap, ScrollTrigger, prefersReducedMotion } from "@/lib/gsap";
import { scrollToTarget } from "@/lib/scrollTo";

export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const titleWrap = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion() || !root.current) return;
    const ctx = gsap.context(() => {
      gsap.from("[data-fade]", { opacity: 0, y: 24, duration: 1.2, ease: "power3.out", stagger: 0.12, delay: 1.1 });
      // hero text drifts apart as it transforms into the next section
      gsap.to("[data-line='1']", { xPercent: -8, scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true } });
      gsap.to("[data-line='2']", { xPercent: 8, scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true } });
      gsap.to(titleWrap.current, { opacity: 0.0, y: -80, scrollTrigger: { trigger: root.current, start: "20% top", end: "bottom 20%", scrub: true } });
    }, root);
    return () => ctx.revert();
  }, []);

  const jump = (e: React.MouseEvent, href: string) => { e.preventDefault(); scrollToTarget(href); };

  return (
    <section ref={root} id="top" className="relative z-10 flex min-h-[100svh] flex-col justify-between overflow-hidden px-5 pb-8 pt-28 md:px-10 md:pt-32">
      <div ref={titleWrap} className="relative">
        <div data-fade className="mono mb-6 flex flex-wrap gap-x-5 gap-y-1 text-silver/70 md:mb-8">
          {site.designation.map((d, i) => (<span key={d}>{d}{i < site.designation.length - 1 && <span className="ml-5 text-violet">·</span>}</span>))}
        </div>
        <h1 className="display select-none text-[clamp(2.8rem,12.2vw,21rem)]" aria-label={site.name}>
          <span data-line="1" className="block"><Split text="JAIRO" by="char" on="load" delay={0.25} className="chrome" stagger={0.07} duration={1.4} /></span>
          <span data-line="2" className="block pl-[8vw] md:pl-[10vw]"><Split text="VIKTOR" by="char" on="load" delay={0.5} className="outline" stagger={0.07} duration={1.4} /></span>
        </h1>
      </div>

      <div className="relative z-30 mt-10 grid items-end gap-8 md:grid-cols-12">
        <div className="md:col-span-5">
          <p data-fade className="mono mb-4 text-steel">{site.roles.join("  /  ")}</p>
          <p data-fade className="max-w-md text-lg leading-snug text-silver md:text-xl">{site.intro}</p>
          <div data-fade className="mt-7 flex flex-wrap items-center gap-3">
            <Magnetic><a href="#work" onClick={(e) => jump(e, "#work")} data-cursor="EXPLORE" className="group mono flex items-center gap-3 rounded-full bg-white px-6 py-4 text-black transition-colors hover:bg-violet hover:text-white">Explore my work <ArrowDownRight size={15} className="transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" /></a></Magnetic>
            <Magnetic><a href="#contact" onClick={(e) => jump(e, "#contact")} className="mono flex items-center gap-3 rounded-full border border-white/25 px-6 py-4 text-white backdrop-blur transition-colors hover:border-white hover:bg-white/10">Let&apos;s connect <ArrowUpRight size={15} /></a></Magnetic>
          </div>
        </div>
        <div data-fade className="hidden items-end justify-end gap-10 md:col-span-7 md:flex">
          <div className="text-right">
            <p className="display text-6xl chrome">{site.yearsExperience}</p>
            <p className="mono mt-2 text-steel">Years in technology</p>
          </div>
        </div>
      </div>

      <div data-fade className="mono pointer-events-none absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 text-steel md:flex">
        Scroll
        <span className="relative h-10 w-px overflow-hidden bg-white/15"><span className="absolute inset-x-0 top-0 h-1/2 bg-white" style={{ animation: "scrollLine 2.2s cubic-bezier(.7,0,.3,1) infinite" }} /></span>
      </div>
      <style>{`@keyframes scrollLine{0%{transform:translateY(-100%)}100%{transform:translateY(200%)}}`}</style>
    </section>
  );
}
