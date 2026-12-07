"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { navLinks, site } from "@/data/site";
import { scrollToTarget } from "@/lib/scrollTo";

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const pathname = usePathname();
  const home = pathname === "/";

  useEffect(() => {
    let last = 0;
    const on = () => { const y = window.scrollY; setHidden(y > 160 && y > last + 4 ? true : y < last - 4 ? false : hidden); last = y; };
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, [hidden]);

  useEffect(() => { open ? window.__lenis?.stop() : window.__lenis?.start(); }, [open]);

  const go = (e: React.MouseEvent, href: string) => {
    if (!home) return; // normal link to "/#section"
    e.preventDefault();
    setOpen(false);
    setTimeout(() => scrollToTarget(href), open ? 450 : 0);
  };

  return (
    <>
      <motion.header initial={{ y: -40, opacity: 0 }} animate={{ y: hidden && !open ? -110 : 0, opacity: 1 }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="fixed inset-x-0 top-0 z-[60] flex items-center justify-between px-5 py-5 md:px-10 md:py-6">
        <Link href="/" onClick={() => setOpen(false)} className="display relative z-[70] text-[15px] leading-none tracking-[-0.02em]" data-cursor="HOME">
          JAIRO<span className="text-violet">·</span>VIKTOR
        </Link>

        <nav className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-1 rounded-full border hairline bg-black/30 px-2 py-1.5 backdrop-blur-xl md:flex">
          {navLinks.map((l) => (
            <a key={l.href} href={home ? l.href : `/${l.href}`} onClick={(e) => go(e, l.href)} className="mono rounded-full px-4 py-2 text-silver/80 transition-colors hover:bg-white/10 hover:text-white">{l.label}</a>
          ))}
        </nav>

        <div className="relative z-[70] flex items-center gap-5">
          <span className="mono hidden items-center gap-2 text-silver/70 lg:flex">
            <span className="relative flex h-1.5 w-1.5"><span className={`absolute inline-flex h-full w-full animate-ping rounded-full ${site.availability.open ? "bg-emerald-400" : "bg-steel"} opacity-60`} /><span className={`relative inline-flex h-1.5 w-1.5 rounded-full ${site.availability.open ? "bg-emerald-400" : "bg-steel"}`} /></span>
            {site.availability.label}
          </span>
          <button aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen((o) => !o)} className="group flex h-11 w-11 flex-col items-center justify-center gap-[6px] rounded-full border hairline bg-black/30 backdrop-blur-xl md:hidden">
            <span className={`h-px w-4 bg-white transition-transform duration-500 ${open ? "translate-y-[3.5px] rotate-45" : ""}`} />
            <span className={`h-px w-4 bg-white transition-transform duration-500 ${open ? "-translate-y-[3.5px] -rotate-45" : ""}`} />
          </button>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div key="menu" initial={{ clipPath: "circle(0% at calc(100% - 2.5rem) 2.75rem)" }} animate={{ clipPath: "circle(150% at calc(100% - 2.5rem) 2.75rem)" }} exit={{ clipPath: "circle(0% at calc(100% - 2.5rem) 2.75rem)" }} transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-[55] flex flex-col justify-between bg-[#08080c] px-6 pb-10 pt-28 md:hidden">
            <div className="pointer-events-none absolute -right-24 top-1/3 h-72 w-72 rounded-full bg-violet/25 blur-[90px]" />
            <ul className="relative flex flex-col gap-1">
              {navLinks.map((l, i) => (
                <li key={l.href} className="overflow-hidden">
                  <motion.a href={home ? l.href : `/${l.href}`} onClick={(e) => go(e, l.href)} initial={{ y: "110%" }} animate={{ y: 0 }} exit={{ y: "110%" }} transition={{ delay: 0.25 + i * 0.07, duration: 0.8, ease: [0.22, 1, 0.36, 1] }} className="display flex items-baseline gap-3 py-1.5 text-[8vw] sm:text-6xl">
                    <span className="mono !text-[10px] text-violet">0{i + 1}</span>{l.label}
                  </motion.a>
                </li>
              ))}
            </ul>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ delay: 0.7 }} className="relative flex items-end justify-between">
              <a href={`mailto:${site.contact.email}`} className="mono flex items-center gap-2 text-silver">{site.contact.email}<ArrowUpRight size={14} /></a>
              <span className="mono text-steel">{site.tagline}</span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
