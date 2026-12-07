"use client";
import { useEffect, useRef, useState } from "react";
import { gsap, isFinePointer } from "@/lib/gsap";

/** Elements opt in with data-cursor="VIEW" | "EXPLORE" | "OPEN" … Links/buttons get a hover ring automatically. */
export default function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState("");
  const [mode, setMode] = useState<"idle" | "link" | "label">("idle");
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (!isFinePointer()) return;
    setEnabled(true);
    document.documentElement.classList.add("has-cursor");
    return () => document.documentElement.classList.remove("has-cursor");
  }, []);

  useEffect(() => {
    if (!enabled || !dot.current || !ring.current) return;
    gsap.set([dot.current, ring.current], { xPercent: -50, yPercent: -50 });
    const dx = gsap.quickTo(dot.current, "x", { duration: 0.1, ease: "power3" });
    const dy = gsap.quickTo(dot.current, "y", { duration: 0.1, ease: "power3" });
    const rx = gsap.quickTo(ring.current, "x", { duration: 0.55, ease: "power3" });
    const ry = gsap.quickTo(ring.current, "y", { duration: 0.55, ease: "power3" });
    const move = (e: PointerEvent) => { dx(e.clientX); dy(e.clientY); rx(e.clientX); ry(e.clientY); };
    const over = (e: PointerEvent) => {
      const t = e.target as HTMLElement | null;
      const tagged = t?.closest<HTMLElement>("[data-cursor]");
      if (tagged) { setLabel(tagged.dataset.cursor || ""); setMode("label"); return; }
      setLabel("");
      setMode(t?.closest("a,button,input,textarea,[role=button]") ? "link" : "idle");
    };
    const leave = () => gsap.to([dot.current, ring.current], { opacity: 0, duration: 0.2 });
    const enter = () => gsap.to([dot.current, ring.current], { opacity: 1, duration: 0.2 });
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerover", over, { passive: true });
    document.documentElement.addEventListener("mouseleave", leave);
    document.documentElement.addEventListener("mouseenter", enter);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerover", over);
      document.documentElement.removeEventListener("mouseleave", leave);
      document.documentElement.removeEventListener("mouseenter", enter);
    };
  }, [enabled]);

  if (!enabled) return null;
  const size = mode === "label" ? 104 : mode === "link" ? 56 : 34;
  return (
    <>
      <div ref={ring} aria-hidden className="pointer-events-none fixed left-0 top-0 z-[100] flex items-center justify-center rounded-full border text-[9px] font-medium tracking-[.2em] text-white transition-[width,height,background-color,border-color] duration-500 ease-out"
        style={{ width: size, height: size, borderColor: mode === "label" ? "rgba(124,92,255,.9)" : "rgba(255,255,255,.35)", backgroundColor: mode === "label" ? "rgba(124,92,255,.22)" : "transparent", backdropFilter: mode === "label" ? "blur(6px)" : undefined }}>
        <span className="mono !text-[9px] transition-opacity duration-300" style={{ opacity: mode === "label" ? 1 : 0 }}>{label}</span>
      </div>
      <div ref={dot} aria-hidden className="pointer-events-none fixed left-0 top-0 z-[100] h-1.5 w-1.5 rounded-full bg-white transition-opacity duration-300" style={{ opacity: mode === "label" ? 0 : 1 }} />
    </>
  );
}
