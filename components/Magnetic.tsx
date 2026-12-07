"use client";
import { useRef } from "react";
import { gsap, isFinePointer } from "@/lib/gsap";

/** Wrap any element: it gently leans toward the cursor. */
export default function Magnetic({ children, strength = 0.35, className }: { children: React.ReactNode; strength?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const xy = useRef<{ x: gsap.QuickToFunc; y: gsap.QuickToFunc } | null>(null);
  const get = () => {
    if (!xy.current && ref.current) xy.current = { x: gsap.quickTo(ref.current, "x", { duration: 0.9, ease: "elastic.out(1,.4)" }), y: gsap.quickTo(ref.current, "y", { duration: 0.9, ease: "elastic.out(1,.4)" }) };
    return xy.current;
  };
  return (
    <div ref={ref} className={`inline-block ${className ?? ""}`}
      onPointerMove={(e) => {
        if (!isFinePointer()) return;
        const r = ref.current!.getBoundingClientRect();
        get()?.x((e.clientX - (r.left + r.width / 2)) * strength);
        get()?.y((e.clientY - (r.top + r.height / 2)) * strength);
      }}
      onPointerLeave={() => { get()?.x(0); get()?.y(0); }}>
      {children}
    </div>
  );
}
