"use client";
import { useState } from "react";
import { ArrowUpRight, Mail, MessageCircle } from "lucide-react";
import SocialIcons from "./SocialIcons";
import { site } from "@/data/site";
import Split from "./Split";
import Magnetic from "./Magnetic";

export default function Contact() {
  const c = site.contact;
  const [sent, setSent] = useState(false);
  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const body = `${f.get("message")}\n\n— ${f.get("name")} (${f.get("email")})`;
    // No backend yet: opens the visitor's mail client. Swap for an API route / form service when ready.
    window.location.href = `mailto:${c.email}?subject=${encodeURIComponent("Project enquiry — " + f.get("name"))}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };
  const links = [
    { icon: Mail, label: "Email", value: c.email, href: `mailto:${c.email}` },
    { icon: MessageCircle, label: "WhatsApp", value: c.whatsappLabel, href: c.whatsapp },
  ];
  const field = "w-full border-0 border-b border-white/15 bg-transparent py-4 text-lg text-white outline-none transition-colors placeholder:text-steel focus:border-violet";
  return (
    <section id="contact" className="relative z-30 overflow-hidden bg-ink px-5 pb-20 pt-28 md:px-10 md:pt-44">
      <div aria-hidden className="pointer-events-none absolute -bottom-40 left-1/2 h-[70vh] w-[90vw] -translate-x-1/2 rounded-full bg-violet/20 blur-[140px]" />
      <div className="mono mb-10 flex items-center gap-4 text-steel"><span className="text-violet">06</span><span className="h-px w-12 bg-white/20" />Contact</div>
      <h2 className="display relative text-[8.4vw] md:text-[clamp(2.5rem,8.2vw,9rem)]" aria-label="Have an idea? Let's build something.">
        <Split text="HAVE AN IDEA?" className="block chrome" />
        <span className="block md:pl-[8vw]"><Split text="LET'S BUILD" className="block" delay={0.15} /></span>
        <span className="block"><Split text="SOMETHING." className="outline block" delay={0.3} /></span>
      </h2>

      <div className="relative mt-20 grid gap-16 md:grid-cols-12">
        <div className="md:col-span-5">
          <Magnetic strength={0.25}>
            <a href={`mailto:${c.email}`} data-cursor="HELLO" className="group relative flex h-44 w-44 items-center justify-center rounded-full bg-white text-black transition-colors duration-500 hover:bg-violet hover:text-white md:h-56 md:w-56">
              <span className="display text-2xl !leading-none md:text-3xl">SAY<br />HELLO</span>
              <ArrowUpRight className="absolute right-7 top-7 transition-transform duration-500 group-hover:rotate-45" />
            </a>
          </Magnetic>
          <ul className="mt-14 divide-y divide-white/10 border-y hairline">
            {links.map((l) => (
              <li key={l.label}><a href={l.href} target={l.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" data-cursor="OPEN" className="group flex items-center justify-between gap-4 py-5">
                <span className="flex items-center gap-4"><l.icon size={16} className="text-violet" /><span className="mono text-steel">{l.label}</span></span>
                <span className="flex items-center gap-2 text-silver transition-colors group-hover:text-white">{l.value}<ArrowUpRight size={14} className="opacity-0 transition-opacity group-hover:opacity-100" /></span>
              </a></li>
            ))}
          </ul>
          <div className="mt-8"><p className="mono mb-4 text-steel">@JairoViktor</p><SocialIcons /></div>
        </div>

        <form onSubmit={submit} className="md:col-span-6 md:col-start-7">
          <div className="grid gap-x-8 gap-y-2 md:grid-cols-2">
            <label><span className="mono text-steel">01 — Name</span><input name="name" required placeholder="Your name" className={field} autoComplete="name" /></label>
            <label><span className="mono text-steel">02 — Email</span><input name="email" type="email" required placeholder="you@email.com" className={field} autoComplete="email" /></label>
          </div>
          <label className="mt-6 block"><span className="mono text-steel">03 — Your idea</span><textarea name="message" required rows={4} placeholder="Tell me about the project…" className={`${field} resize-none`} /></label>
          <button type="submit" className="group mono mt-10 inline-flex items-center gap-4 rounded-full bg-white py-3 pl-8 pr-3 text-black transition-colors hover:bg-violet hover:text-white">
            Send message <span className="flex h-11 w-11 items-center justify-center rounded-full bg-black text-white transition-transform group-hover:rotate-45"><ArrowUpRight size={16} /></span>
          </button>
          {sent && <p role="status" className="mono mt-5 text-violet">Opening your mail app…</p>}
        </form>
      </div>
    </section>
  );
}
