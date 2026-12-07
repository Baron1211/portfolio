"use client";
import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { scrollState } from "@/lib/input";
import type { Quality } from "./three/DigitalCore";

const DigitalCore = dynamic(() => import("./three/DigitalCore"), { ssr: false });

/** CSS-only stand-in for devices that can't (or shouldn't) run WebGL. */
function CssCore() {
  return (
    <div className="absolute inset-0 flex items-center justify-center md:justify-end md:pr-[12vw]">
      <div className="relative h-[min(70vw,46vh)] w-[min(70vw,46vh)] md:h-[min(46vw,70vh)] md:w-[min(46vw,70vh)]">
        <div className="absolute inset-[22%] rounded-full bg-[radial-gradient(circle_at_32%_28%,#3b3b4d,#0a0a10_60%)] shadow-[0_0_80px_rgba(124,92,255,.35)]" />
        <div className="absolute inset-[38%] rounded-full bg-violet/60 blur-2xl" style={{ animation: "pulse-soft 4s ease-in-out infinite" }} />
        {[0, 1, 2].map((i) => (
          <div key={i} className="absolute rounded-full border border-silver/50" style={{ inset: `${6 + i * 7}%`, transform: `rotateX(${68 - i * 14}deg) rotateY(${i * 24}deg)`, animation: `spin-slow ${24 + i * 14}s linear infinite${i % 2 ? " reverse" : ""}` }} />
        ))}
      </div>
    </div>
  );
}

export default function HeroScene() {
  const [mode, setMode] = useState<"pending" | "css" | Quality>("pending");
  const [reduced, setReduced] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const rm = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(rm.matches);
    const c = document.createElement("canvas");
    const gl = c.getContext("webgl2") || c.getContext("webgl");
    const nav = navigator as Navigator & { deviceMemory?: number };
    const weak = (nav.deviceMemory ?? 8) <= 2 || (navigator.hardwareConcurrency ?? 8) <= 2;
    const small = window.matchMedia("(max-width: 820px), (pointer: coarse)").matches;
    if (!gl || weak) setMode("css");
    else setMode(small ? "low" : "high");
    // stop rendering once the hero is fully covered
    let raf = 0;
    const check = () => { setPaused(scrollState.progress > 1.08 || document.hidden); raf = window.setTimeout(check, 250); };
    check();
    return () => clearTimeout(raf);
  }, []);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-20">
      {/* ambient glow behind the object */}
      <div className="absolute right-[2vw] top-1/2 h-[60vh] w-[60vh] -translate-y-1/2 rounded-full bg-violet/[.12] blur-[120px]" />
      {mode === "css" && <CssCore />}
      {(mode === "high" || mode === "low") && <DigitalCore quality={mode} reduced={reduced} paused={paused} />}
    </div>
  );
}
