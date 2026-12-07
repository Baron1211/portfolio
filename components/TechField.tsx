"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { tech } from "@/data/tech";
import Split from "./Split";
import { isFinePointer, prefersReducedMotion } from "@/lib/gsap";

// deterministic scatter (percent coordinates) so SSR and client match
const spots = [[20, 22], [50, 10], [76, 22], [80, 44], [12, 44], [40, 36], [60, 58], [86, 74], [14, 66], [30, 56], [46, 74], [72, 84], [32, 92]];

export default function TechField() {
  const box = useRef<HTMLDivElement>(null);
  const refs = useRef<(HTMLDivElement | null)[]>([]);
  const [hover, setHover] = useState<number | null>(null);
  const [fine, setFine] = useState(false);
  useEffect(() => setFine(isFinePointer() && !prefersReducedMotion()), []);

  const edges = useMemo(() => {
    const out: [number, number][] = [];
    tech.forEach((_, i) => {
      const d = tech.map((__, j) => ({ j, d: Math.hypot(spots[i][0] - spots[j][0], (spots[i][1] - spots[j][1]) * 0.6) })).filter((x) => x.j > i).sort((a, b) => a.d - b.d).slice(0, 2);
      d.forEach((x) => out.push([i, x.j]));
    });
    return out;
  }, []);

  const move = (e: React.PointerEvent) => {
    if (!fine || !box.current) return;
    const r = box.current.getBoundingClientRect();
    const mx = e.clientX - r.left, my = e.clientY - r.top;
    refs.current.forEach((el, i) => {
      if (!el) return;
      const x = (spots[i][0] / 100) * r.width, y = (spots[i][1] / 100) * r.height;
      const dx = mx - x, dy = my - y, d = Math.hypot(dx, dy), f = Math.max(0, 1 - d / 260);
      el.style.transform = `translate(${-dx * f * 0.25}px, ${-dy * f * 0.25}px) scale(${1 + f * 0.35})`;
      el.style.opacity = String(0.5 + f * 0.5);
    });
  };
  const reset = () => { setHover(null); refs.current.forEach((el) => { if (el) { el.style.transform = ""; el.style.opacity = ""; } }); };

  return (
    <section id="technology" className="relative z-30 overflow-hidden bg-ink px-5 py-28 md:px-10 md:py-44">
      <div className="mono mb-10 flex items-center gap-4 text-steel"><span className="text-violet">05</span><span className="h-px w-12 bg-white/20" />Technology</div>
      <Split text="THE TOOLKIT" as="h2" className="display mb-6 text-[clamp(2.2rem,7vw,7rem)]" />
      <p className="mb-14 max-w-md text-silver/70">A constellation of the languages, frameworks and systems I work with. Move through it.</p>

      {/* desktop constellation */}
      <div ref={box} onPointerMove={move} onPointerLeave={reset} className="relative hidden h-[68vh] min-h-[520px] md:block">
        <svg className="absolute inset-0 h-full w-full" preserveAspectRatio="none" viewBox="0 0 100 100">
          {edges.map(([a, b], i) => {
            const lit = hover === a || hover === b;
            return <line key={i} x1={spots[a][0]} y1={spots[a][1]} x2={spots[b][0]} y2={spots[b][1]} vectorEffect="non-scaling-stroke" stroke={lit ? "#7c5cff" : "#ffffff"} strokeOpacity={lit ? 0.9 : 0.12} strokeWidth="1" className="transition-all duration-500" />;
          })}
        </svg>
        {tech.map((t, i) => (
          <div key={t.name} ref={(el) => { refs.current[i] = el; }} onPointerEnter={() => setHover(i)} onPointerLeave={() => setHover(null)} className="absolute -translate-x-1/2 -translate-y-1/2 opacity-[.5] transition-[transform,opacity] duration-300 ease-out" style={{ left: `${spots[i][0]}%`, top: `${spots[i][1]}%` }}>
            <div className="group relative flex flex-col items-center">
              <span className={`mb-2 h-1.5 w-1.5 rounded-full transition-all duration-500 ${hover === i ? "scale-[2.5] bg-violet shadow-[0_0_20px_6px_rgba(124,92,255,.8)]" : "bg-white"}`} />
              <span className={`display whitespace-nowrap text-[clamp(1.2rem,2.6vw,2.8rem)] transition-colors duration-500 ${hover === i ? "text-white" : "outline"}`}>{t.name}</span>
              <span className={`mono mt-2 text-violet transition-opacity duration-500 ${hover === i ? "opacity-100" : "opacity-0"}`}>{t.group}</span>
            </div>
          </div>
        ))}
      </div>

      {/* mobile: stacked marquee rows */}
      <div className="space-y-4 md:hidden">
        {[tech.slice(0, 7), tech.slice(7)].map((row, r) => (
          <div key={r} className="-mx-5 overflow-hidden">
            <div className="flex w-max gap-8 whitespace-nowrap" style={{ animation: `marquee ${26 + r * 6}s linear infinite${r ? " reverse" : ""}` }}>
              {[...row, ...row, ...row, ...row].map((t, i) => (<span key={i} className={`display text-4xl ${i % 2 ? "outline" : "chrome"}`}>{t.name}</span>))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
