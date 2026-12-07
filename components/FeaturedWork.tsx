"use client";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { featuredProjects } from "@/data/projects";
import { Device } from "./ProjectVisual";
import { gsap, prefersReducedMotion } from "@/lib/gsap";
import { useTilt } from "@/lib/useTilt";
import Split from "./Split";

function Panel({ p, i, total }: { p: ReturnType<typeof featuredProjects>[number]; i: number; total: number }) {
  const { ref, bind } = useTilt<HTMLDivElement>(5);
  const flip = i % 2 === 1;
  const phone = p.device === "phone";
  return (
    <article data-panel className="relative min-h-[100svh] bg-ink md:sticky md:top-0 md:h-[100svh]">
      <div data-inner className="relative flex h-full min-h-[100svh] flex-col justify-center overflow-hidden px-5 py-24 will-change-transform md:px-10">
        <div aria-hidden className="display outline pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap text-[28vw] opacity-[.06]">{String(i + 1).padStart(2, "0")}</div>
        <div className={`relative grid items-center gap-10 md:grid-cols-12 md:gap-6 ${flip ? "" : ""}`}>
          <div className={`md:col-span-5 ${flip ? "md:order-2 md:col-start-8" : "md:order-1"}`}>
            <p className="mono mb-5 flex items-center gap-3 text-steel"><span className="text-violet">{String(i + 1).padStart(2, "0")}/{String(total).padStart(2, "0")}</span><span className="h-px w-10 bg-white/20" />{p.categories[0]}</p>
            <h3 className="display text-[clamp(2rem,4vw,4.6rem)] chrome">{p.name}</h3>
            <p className="mt-6 max-w-md text-lg text-silver/80">{p.summary}</p>
            <dl className="mono mt-8 grid max-w-md grid-cols-2 gap-6 border-t hairline pt-6">
              <div><dt className="text-steel">Solution</dt><dd className="mt-2 normal-case tracking-normal text-white text-sm">{p.solution}</dd></div>
              <div><dt className="text-steel">Stack</dt><dd className="mt-2 normal-case tracking-normal text-sm text-white">{p.tech?.length ? p.tech.join(", ") : <span className="text-steel">To be added</span>}</dd></div>
            </dl>
            <Link href={`/work/${p.slug}`} data-cursor="OPEN" className="group mono mt-9 inline-flex items-center gap-3 rounded-full border border-white/25 py-3 pl-6 pr-3 transition-colors hover:border-violet hover:bg-violet">
              Case study <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-black transition-transform group-hover:rotate-45"><ArrowUpRight size={15} /></span>
            </Link>
          </div>
          <Link href={`/work/${p.slug}`} data-cursor="VIEW" className={`md:col-span-7 ${flip ? "md:order-1 md:col-start-1" : "md:order-2"} [perspective:1200px]`}>
            <div ref={ref} {...bind} className={`relative mx-auto will-change-transform ${phone ? "h-[min(62vh,640px)]" : "w-full"}`}>
              <div data-depth="0.5" className="h-full"><Device project={p} /></div>
              <div aria-hidden className="pointer-events-none absolute -inset-10 -z-10 rounded-full bg-violet/15 blur-[100px]" />
            </div>
          </Link>
        </div>
      </div>
    </article>
  );
}

export default function FeaturedWork() {
  const list = featuredProjects();
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    if (prefersReducedMotion() || !root.current) return;
    const mm = gsap.matchMedia();
    mm.add("(min-width: 768px)", () => {
      const panels = gsap.utils.toArray<HTMLElement>("[data-panel]");
      panels.forEach((panel, i) => {
        const next = panels[i + 1]; if (!next) return;
        gsap.to(panel.querySelector("[data-inner]"), { scale: 0.88, opacity: 0.25, filter: "blur(6px)", ease: "none", scrollTrigger: { trigger: next, start: "top bottom", end: "top top", scrub: true } });
      });
    });
    return () => mm.revert();
  }, []);
  return (
    <section ref={root} id="work" className="relative z-30 bg-ink">
      <div className="px-5 pb-20 pt-28 md:px-10 md:pb-28 md:pt-44">
        <div className="mono mb-10 flex items-center gap-4 text-steel"><span className="text-violet">03</span><span className="h-px w-12 bg-white/20" />Selected work</div>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Split text="THINGS I'VE BUILT" as="h2" className="display max-w-5xl text-[clamp(2.2rem,6.6vw,7rem)]" />
          <p className="max-w-xs text-silver/70">A curated selection from {"20+"} projects across industries. Scroll — each one takes the stage.</p>
        </div>
      </div>
      {list.map((p, i) => <Panel key={p.slug} p={p} i={i} total={list.length} />)}
    </section>
  );
}
