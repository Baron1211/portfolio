"use client";
import { useEffect, useRef, createElement } from "react";
import { gsap, ScrollTrigger, prefersReducedMotion } from "@/lib/gsap";

interface Props {
  text: string;
  as?: keyof React.JSX.IntrinsicElements;
  className?: string;
  by?: "char" | "word";
  on?: "load" | "scroll";
  delay?: number;
  stagger?: number;
  duration?: number;
}

/** Masked text reveal. Splits into words (default) or characters and slides each up from below its mask. */
export default function Split({ text, as = "div", className, by = "word", on = "scroll", delay = 0, stagger, duration = 1.1 }: Props) {
  const ref = useRef<HTMLElement>(null);
  const chrome = /\bchrome\b/.test(className ?? "");
  const cls = (className ?? "").replace(/\bchrome\b/, "").trim();
  const units = by === "char" ? Array.from(text) : text.split(" ");

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    const targets = el.querySelectorAll("[data-u]");
    const ctx = gsap.context(() => {
      gsap.set(targets, { yPercent: 115, rotate: 3 });
      const vars: gsap.TweenVars = { yPercent: 0, rotate: 0, duration, ease: "expo.out", stagger: stagger ?? (by === "char" ? 0.045 : 0.06), delay };
      if (on === "load") gsap.to(targets, vars);
      else ScrollTrigger.create({ trigger: el, start: "top 88%", once: true, onEnter: () => gsap.to(targets, vars) });
    }, el);
    return () => ctx.revert();
  }, [text, by, on, delay, stagger, duration]);

  return createElement(
    as,
    { ref, className: `${cls} ${by === "char" ? "whitespace-nowrap" : ""}`, "aria-label": text },
    units.map((u, i) => (
      <span key={i} aria-hidden className="inline-block overflow-hidden align-bottom pb-[.14em] -mb-[.14em]" style={{ marginRight: by === "word" && i < units.length - 1 ? "0.26em" : 0 }}>
        <span data-u className={`inline-block will-change-transform ${chrome ? "chrome" : ""}`}>{u === " " ? " " : u}</span>
      </span>
    ))
  );
}
