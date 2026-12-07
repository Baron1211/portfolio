import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowUpRight, ArrowLeft } from "lucide-react";
import { adjacentProjects, getProject, projects } from "@/data/projects";
import { Device } from "@/components/ProjectVisual";
import Footer from "@/components/Footer";
import Split from "@/components/Split";

export function generateStaticParams() { return projects.map((p) => ({ slug: p.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = getProject((await params).slug);
  return p ? { title: `${p.name} — Jairo Viktor`, description: p.summary } : {};
}

export default async function CaseStudy({ params }: { params: Promise<{ slug: string }> }) {
  const p = getProject((await params).slug);
  if (!p) notFound();
  const { prev, next } = adjacentProjects(p.slug);
  const meta = [
    ["Industry", p.categories.join(" · ")],
    ["Solution", p.solution],
    ["Technologies", p.tech?.length ? p.tech.join(", ") : "To be added"],
  ];
  const extra = Math.max(2, (p.images?.length ?? 1) - 1);
  return (
    <main className="relative z-30 bg-ink">
      <section className="relative overflow-hidden px-5 pb-16 pt-36 md:px-10 md:pt-44">
        <div aria-hidden className="pointer-events-none absolute right-0 top-0 h-[50vh] w-[50vh] rounded-full bg-violet/20 blur-[130px]" />
        <Link href="/#archive" data-cursor="BACK" className="mono mb-10 inline-flex items-center gap-2 text-steel transition-colors hover:text-white"><ArrowLeft size={14} /> All projects</Link>
        <Split text={p.name} as="h1" on="load" className="display chrome text-[7.6vw] md:text-[clamp(2.5rem,7.4vw,8.5rem)]" />
        <p className="mt-8 max-w-xl text-xl text-silver/80">{p.summary}</p>
        <dl className="mt-14 grid gap-8 border-t hairline pt-8 md:grid-cols-4">
          {meta.map(([k, v]) => (<div key={k}><dt className="mono text-steel">{k}</dt><dd className="mt-2 text-white">{v}</dd></div>))}
          <div><dt className="mono text-steel">Link</dt><dd className="mt-2">{p.link ? <a href={p.link} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-white underline decoration-violet underline-offset-4">Visit live <ArrowUpRight size={14} /></a> : <span className="text-steel">Link to be added</span>}</dd></div>
        </dl>
      </section>

      <section className="px-5 pb-20 md:px-10">
        <div className={`mx-auto ${p.device === "phone" ? "h-[80vh]" : "max-w-6xl"}`}><Device project={p} index={0} /></div>
      </section>

      <section className="grid gap-12 px-5 py-20 md:grid-cols-12 md:px-10 md:py-32">
        <h2 className="mono text-steel md:col-span-3"><span className="text-violet">—</span> Overview</h2>
        <div className="md:col-span-8">
          <p className="text-2xl leading-snug text-white md:text-4xl">{p.summary}</p>
          <p className="mt-8 max-w-2xl text-silver/70">Case study details — the brief, my role, the approach and the outcome — can be added to this project&apos;s entry in <code className="mono normal-case text-violet">data/projects.ts</code>.</p>
        </div>
      </section>

      <section className="grid gap-6 px-5 pb-28 md:grid-cols-2 md:px-10">
        {Array.from({ length: extra }, (_, i) => (
          <div key={i} className={i % 3 === 0 ? "md:col-span-2" : ""}><Device project={{ ...p, device: "browser" }} index={i + 1} /></div>
        ))}
      </section>

      <section className="grid border-t hairline md:grid-cols-2">
        {[{ l: "Previous", pr: prev }, { l: "Next", pr: next }].map(({ l, pr }, i) => (
          <Link key={l} href={`/work/${pr.slug}`} data-cursor={l === "Next" ? "NEXT" : "PREV"} className={`group px-5 py-16 transition-colors hover:bg-white/[.03] md:px-10 md:py-24 ${i ? "md:border-l hairline md:text-right" : ""}`}>
            <p className="mono text-steel">{l} project</p>
            <p className="display mt-4 text-[clamp(1.6rem,3.4vw,3.6rem)] break-words transition-colors group-hover:text-violet">{pr.name}</p>
          </Link>
        ))}
      </section>
      <Footer />
    </main>
  );
}
