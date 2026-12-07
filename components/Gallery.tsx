"use client";
import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { categories, projects, type Project } from "@/data/projects";
import ProjectVisual from "./ProjectVisual";
import { useTilt } from "@/lib/useTilt";
import Split from "./Split";

function Card({ p, i }: { p: Project; i: number }) {
  const { ref, bind } = useTilt<HTMLDivElement>(7);
  const tall = false;
  return (
    <motion.div layout initial={{ opacity: 0, y: 40, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, scale: 0.94 }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: Math.min(i, 8) * 0.04 }} className="[perspective:1200px] lg:[&:nth-child(3n+2)]:mt-16">
      <Link href={`/work/${p.slug}`} data-cursor="VIEW" className="group block">
        <div ref={ref} {...bind} className="relative will-change-transform">
          <div className={`relative overflow-hidden rounded-[3px] border hairline bg-char ${tall ? "aspect-[4/5]" : "aspect-[4/3]"}`}>
            <div data-depth="0.6" className="absolute -inset-[6%] transition-transform duration-[1200ms] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.07]"><ProjectVisual project={p} compact={tall} /></div>
            <div aria-hidden className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100" style={{ background: "radial-gradient(420px circle at var(--mx,50%) var(--my,50%), rgba(255,255,255,.14), transparent 60%)" }} />
            <div className="absolute inset-x-0 bottom-0 flex translate-y-full items-center justify-between bg-gradient-to-t from-black/85 to-transparent p-4 transition-transform duration-500 ease-out group-hover:translate-y-0">
              <span className="mono text-white">{p.solution}</span>
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-black"><ArrowUpRight size={14} /></span>
            </div>
            {p.featured && <span className="mono absolute left-3 top-3 rounded-full border border-white/20 bg-black/40 px-2.5 py-1 !text-[8px] backdrop-blur">Featured</span>}
          </div>
          <div className="mt-4 flex flex-col gap-2">
            <div>
              <h3 className="display !leading-none text-[1.35rem] sm:text-[1.55rem] transition-colors duration-500 group-hover:text-violet">{p.name}</h3>
              <p className="mt-2 max-w-xs text-sm text-steel">{p.summary}</p>
            </div>
            <span className="mono order-first text-steel">{p.categories[0]}</span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

export default function Gallery() {
  const [cat, setCat] = useState<(typeof categories)[number]>("All Projects");
  const shown = projects.filter((p) => cat === "All Projects" || p.categories.includes(cat as never));
  const count = (c: string) => (c === "All Projects" ? projects.length : projects.filter((p) => p.categories.includes(c as never)).length);
  return (
    <section id="archive" className="relative z-30 bg-ink px-5 pb-32 pt-24 md:px-10 md:pb-48 md:pt-40">
      <div className="mono mb-8 flex items-center gap-4 text-steel"><span className="text-violet">03.1</span><span className="h-px w-12 bg-white/20" />The archive</div>
      <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
        <Split text="EVERY PROJECT." as="h2" className="display text-[clamp(2rem,6vw,6rem)]" />
        <p className="mono text-steel"><span className="text-white">{String(shown.length).padStart(2, "0")}</span> / {String(projects.length).padStart(2, "0")} projects</p>
      </div>

      <div role="tablist" aria-label="Filter projects" className="-mx-5 mb-14 flex gap-2 overflow-x-auto px-5 pb-2 [scrollbar-width:none] md:mx-0 md:flex-wrap md:overflow-visible md:px-0">
        {categories.map((c) => {
          const on = cat === c, n = count(c);
          if (n === 0 && c !== "All Projects") return null;
          return (
            <button key={c} role="tab" aria-selected={on} onClick={() => setCat(c)} className={`mono relative shrink-0 rounded-full border px-4 py-2.5 transition-colors ${on ? "border-transparent text-black" : "hairline text-silver/80 hover:border-white/40 hover:text-white"}`}>
              {on && <motion.span layoutId="chip" className="absolute inset-0 rounded-full bg-white" transition={{ type: "spring", stiffness: 380, damping: 34 }} />}
              <span className="relative">{c} <sup className={on ? "text-black/50" : "text-violet"}>{n}</sup></span>
            </button>
          );
        })}
      </div>

      <motion.div layout className="grid grid-cols-[minmax(0,1fr)] gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3 lg:items-start">
        <AnimatePresence mode="popLayout">{shown.map((p, i) => <Card key={p.slug} p={p} i={i} />)}</AnimatePresence>
      </motion.div>
      {shown.length === 0 && <p className="mono py-24 text-center text-steel">No projects in this category yet.</p>}
    </section>
  );
}
