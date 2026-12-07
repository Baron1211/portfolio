"use client";
import { useRef } from "react";
import { gsap, isFinePointer } from "@/lib/gsap";

/** Perspective tilt + inner-layer parallax. Spread `bind` on the card; mark inner layers with data-depth="0.5". */
export function useTilt<T extends HTMLElement>(max = 8) {
  const ref = useRef<T>(null);
  const bind = {
    onPointerMove: (e: React.PointerEvent) => {
      const el = ref.current; if (!el || !isFinePointer()) return;
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5, py = (e.clientY - r.top) / r.height - 0.5;
      gsap.to(el, { rotateY: px * max, rotateX: -py * max, transformPerspective: 1100, duration: 0.6, ease: "power3.out" });
      el.querySelectorAll<HTMLElement>("[data-depth]").forEach((d) => {
        const k = parseFloat(d.dataset.depth || "0");
        gsap.to(d, { x: -px * 30 * k, y: -py * 30 * k, duration: 0.8, ease: "power3.out" });
      });
      el.style.setProperty("--mx", `${(px + 0.5) * 100}%`); el.style.setProperty("--my", `${(py + 0.5) * 100}%`);
    },
    onPointerLeave: () => {
      const el = ref.current; if (!el) return;
      gsap.to(el, { rotateY: 0, rotateX: 0, duration: 1, ease: "elastic.out(1,.5)" });
      gsap.to(el.querySelectorAll("[data-depth]"), { x: 0, y: 0, duration: 1, ease: "power3.out" });
    },
  };
  return { ref, bind };
}
