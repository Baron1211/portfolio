"use client";
import { useEffect, useRef } from "react";
import Split from "./Split";
import { site } from "@/data/site";
import { gsap, prefersReducedMotion } from "@/lib/gsap";

export default function About() {
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    if (prefersReducedMotion() || !root.current) return;
    const ctx = gsap.context(() => {
      gsap.to("[data-par='img']", { yPercent: -12, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true } });
      gsap.to("[data-par='word']", { xPercent: -18, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true } });
      gsap.from("[data-p]", { opacity: 0, y: 40, duration: 1.2, ease: "power3.out", stagger: 0.18, scrollTrigger: { trigger: "[data-body]", start: "top 80%" } });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} id="about" className="relative z-30 overflow-hidden bg-ink px-5 pb-32 pt-32 md:px-10 md:pb-48 md:pt-48">
      <div className="mono mb-10 flex items-center gap-4 text-steel"><span className="text-violet">01</span><span className="h-px w-12 bg-white/20" />About</div>

      <div aria-hidden data-par="word" className="display outline pointer-events-none absolute -right-10 top-24 whitespace-nowrap text-[26vw] opacity-[.05]">VIKTOR VIKTOR</div>

      <h2 className="display relative text-[clamp(2.2rem,8.4vw,10rem)]">
        <Split text="MORE THAN" className="block chrome" />
        <span className="block md:pl-[10vw]"><Split text="JUST CODE." className="block" delay={0.15} /></span>
      </h2>

      <div className="relative mt-20 grid gap-14 md:mt-28 md:grid-cols-12 md:gap-10">
        {/* portrait slot */}
        <div className="md:col-span-5">
          <div className="relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-[2px] border hairline bg-char md:mx-0">
            <div data-par="img" className="absolute inset-x-0 -top-[8%] h-[116%]">
              {site.portrait ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={site.portrait} alt={site.fullName} className="h-full w-full object-cover grayscale contrast-110" />
              ) : (
                <div className="relative h-full w-full bg-[radial-gradient(ellipse_at_50%_30%,#241c4a,#0a0a10_65%)]">
                  <svg viewBox="0 0 400 500" className="absolute inset-0 h-full w-full" fill="none" stroke="rgba(201,203,211,.25)">
                    {[60, 100, 140, 180, 220].map((r) => (<circle key={r} cx="200" cy="215" r={r} />))}
                    <path d="M120 470c0-80 36-120 80-120s80 40 80 120" /><circle cx="200" cy="210" r="48" />
                  </svg>
                  <span className="mono absolute bottom-5 left-5 text-steel">Portrait — coming soon</span>
                </div>
              )}
            </div>
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
            <div className="mono absolute bottom-4 left-4 right-4 flex justify-between text-white/80"><span>{site.fullName}</span><span>{site.name}</span></div>
          </div>
          {site.portraitAlt && (
            <div className="relative -mt-16 ml-auto w-1/2 overflow-hidden rounded-[2px] border hairline shadow-[0_30px_80px_-20px_rgba(0,0,0,.9)] md:-mr-10">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={site.portraitAlt} alt={`${site.name} portrait`} loading="lazy" className="aspect-[3/4] w-full object-cover object-top grayscale contrast-110" />
            </div>
          )}
        </div>

        <div data-body className="md:col-span-7 md:pl-10">
          <p data-p className="text-[clamp(1.4rem,2.5vw,2.3rem)] font-medium leading-[1.2] tracking-tight text-white">
            I&apos;m a technology entrepreneur, developer and creative technologist driven by the intersection of innovation, engineering and ideas.
          </p>
          <div className="mt-12 grid gap-6 text-base leading-relaxed text-silver/80 md:grid-cols-2 md:text-[17px]">
            <p data-p>I build digital products, solve complex problems and turn concepts into real-world technology. My work sits at the intersection of software engineering, innovation, business and cybersecurity.</p>
            <p data-p>I enjoy transforming complex ideas into functional products, creating technology that solves real problems and building systems designed for growth. I&apos;m constantly exploring new technologies, pushing creative boundaries and building what comes next.</p>
          </div>
          <div data-p className="mt-14 flex flex-wrap gap-x-12 gap-y-6 border-t hairline pt-8">
            <div><p className="display text-5xl chrome">{site.yearsExperience}</p><p className="mono mt-2 text-steel">Years in tech</p></div>
            <div><p className="display text-5xl chrome">20+</p><p className="mono mt-2 text-steel">Projects showcased</p></div>
          </div>
        </div>
      </div>
    </section>
  );
}
