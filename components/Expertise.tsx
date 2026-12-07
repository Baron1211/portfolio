"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { expertise } from "@/data/site";
import Split from "./Split";

export default function Expertise() {
  const [active, setActive] = useState<number | null>(null);
  return (
    <section id="expertise" className="relative z-30 bg-ink px-5 py-28 md:px-10 md:py-44">
      <div className="mono mb-10 flex items-center gap-4 text-steel"><span className="text-violet">02</span><span className="h-px w-12 bg-white/20" />Expertise</div>
      <Split text="WHAT I DO" as="h2" className="display mb-16 text-[clamp(2.2rem,7vw,7rem)] md:mb-24" />

      <ul onMouseLeave={() => setActive(null)} className="border-t hairline">
        {expertise.map((e, i) => {
          const on = active === i, dim = active !== null && !on;
          return (
            <li key={e.n} onMouseEnter={() => setActive(i)} onFocus={() => setActive(i)} data-cursor="EXPLORE" className="group relative border-b hairline">
              <motion.span aria-hidden className="absolute inset-0 origin-left bg-gradient-to-r from-violet/25 via-violet/5 to-transparent" initial={false} animate={{ scaleX: on ? 1 : 0 }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }} />
              <div className="relative grid grid-cols-[repeat(12,minmax(0,1fr))] items-center gap-4 py-7 md:py-10">
                <span className={`mono col-span-12 transition-colors duration-500 md:col-span-1 ${on ? "text-violet" : "text-steel"}`}>{e.n}</span>
                <motion.h3 animate={{ x: on ? 28 : 0, opacity: dim ? 0.28 : 1 }} transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }} className="display col-span-12 text-[4.9vw] md:text-[clamp(1.5rem,3.4vw,3.8rem)] md:col-span-7">{e.title}</motion.h3>
                <motion.p animate={{ opacity: dim ? 0.2 : 1 }} className="col-span-12 text-[15px] leading-snug text-silver/70 md:col-span-4 md:col-start-9 md:text-base">{e.text}</motion.p>
                <ArrowUpRight aria-hidden className={`absolute right-0 top-1/2 hidden -translate-y-1/2 text-white transition-all duration-500 md:block ${on ? "translate-x-0 opacity-100" : "-translate-x-3 opacity-0"}`} />
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
