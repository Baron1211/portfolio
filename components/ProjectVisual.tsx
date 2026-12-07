import { initials, type Project } from "@/data/projects";

function hash(s: string) { let h = 2166136261; for (const c of s) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; }
function rng(seed: number) { return () => { seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

const palettes = {
  violet: { a: "#7c5cff", b: "#2a1a6e", c: "#c4b5ff" },
  blue: { a: "#4d7cff", b: "#14286b", c: "#a9c2ff" },
  silver: { a: "#aeb1c0", b: "#2a2b35", c: "#ffffff" },
};

/** Designed placeholder: unique abstract composition per project, used until real screenshots exist. */
export function Placeholder({ project, compact }: { project: Project; compact?: boolean }) {
  const r = rng(hash(project.slug));
  const p = palettes[project.accent ?? "violet"];
  const id = project.slug;
  const rings = Array.from({ length: 4 }, (_, i) => ({ cx: 18 + r() * 64, cy: 20 + r() * 60, r: 14 + r() * 36 + i * 6 }));
  const bars = Array.from({ length: 9 }, () => ({ x: r() * 100, w: 0.15 + r() * 0.5, o: 0.05 + r() * 0.18 }));
  const blob = { cx: 25 + r() * 50, cy: 25 + r() * 50, rx: 22 + r() * 18, ry: 18 + r() * 18, rot: r() * 360 };
  return (
    <svg viewBox="0 0 100 62.5" preserveAspectRatio="xMidYMid slice" className="h-full w-full" role="img" aria-label={`${project.name} visual placeholder`}>
      <defs>
        <radialGradient id={`g-${id}`} cx="50%" cy="40%" r="75%"><stop offset="0" stopColor={p.a} stopOpacity=".55" /><stop offset=".55" stopColor={p.b} stopOpacity=".9" /><stop offset="1" stopColor="#050507" /></radialGradient>
        <linearGradient id={`m-${id}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" /><stop offset="1" stopColor={p.a} stopOpacity=".35" /></linearGradient>
        <filter id={`b-${id}`}><feGaussianBlur stdDeviation="5" /></filter>
      </defs>
      <rect width="100" height="62.5" fill="#07070b" />
      <rect width="100" height="62.5" fill={`url(#g-${id})`} />
      {bars.map((b, i) => (<rect key={i} x={b.x} y="0" width={b.w} height="62.5" fill="#fff" opacity={b.o} />))}
      <ellipse cx={blob.cx} cy={blob.cy} rx={blob.rx} ry={blob.ry} transform={`rotate(${blob.rot} ${blob.cx} ${blob.cy})`} fill={p.c} opacity=".28" filter={`url(#b-${id})`} />
      {rings.map((c, i) => (<circle key={i} cx={c.cx} cy={c.cy} r={c.r} fill="none" stroke={p.c} strokeOpacity={0.5 - i * 0.1} strokeWidth=".18" />))}
      <circle cx={rings[0].cx} cy={rings[0].cy} r="2.2" fill="#fff" opacity=".9" />
      <text x="50" y={compact ? 40 : 38} textAnchor="middle" fontFamily="var(--font-display)" fontWeight="800" fontSize={compact ? 24 : 26} letterSpacing="-1.5" fill={`url(#m-${id})`} opacity=".95">{initials(project.name)}</text>
      {!compact && <text x="50" y="52" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="2.1" letterSpacing=".6" fill="#fff" opacity=".45">SCREENSHOT COMING SOON</text>}
    </svg>
  );
}

/** Either the real cover image or the designed placeholder. */
export default function ProjectVisual({ project, index = 0, compact }: { project: Project; index?: number; compact?: boolean }) {
  const src = project.images?.[index];
  // eslint-disable-next-line @next/next/no-img-element
  if (src) return <img src={src} alt={`${project.name} — screenshot`} loading="lazy" className="h-full w-full object-cover object-top" />;
  return <Placeholder project={project} compact={compact} />;
}

/** Device mockups wrapping a visual. */
export function Device({ project, index = 0 }: { project: Project; index?: number }) {
  if (project.device === "phone") {
    return (
      <div className="relative mx-auto aspect-[9/19] h-full max-h-full overflow-hidden rounded-[2.2rem] border-[6px] border-[#1b1b22] bg-black shadow-[0_40px_120px_-20px_rgba(124,92,255,.45)]">
        <div className="absolute left-1/2 top-2 z-10 h-4 w-16 -translate-x-1/2 rounded-full bg-black" />
        <div className="h-full w-full [&_svg]:!h-full"><ProjectVisual project={project} index={index} compact /></div>
      </div>
    );
  }
  return (
    <div className="relative w-full overflow-hidden rounded-[10px] border border-white/10 bg-[#0b0b10] shadow-[0_50px_140px_-30px_rgba(124,92,255,.4)]">
      <div className="flex h-7 items-center gap-1.5 border-b border-white/10 bg-[#101016] px-3">
        <i className="h-2 w-2 rounded-full bg-white/15" /><i className="h-2 w-2 rounded-full bg-white/15" /><i className="h-2 w-2 rounded-full bg-white/15" />
        <span className="mono ml-3 truncate !text-[8px] !tracking-[.1em] text-steel normal-case">{project.link?.replace(/^https?:\/\//, "") ?? `${project.slug}.com`}</span>
      </div>
      <div className="aspect-[16/10] w-full"><ProjectVisual project={project} index={index} /></div>
    </div>
  );
}
