// ─────────────────────────────────────────────────────────────
//  PROJECT DATABASE — the single source of truth.
//  • Add a project  → append an object to `projects`.
//  • Remove one     → delete its object.
//  • Feature one    → set `featured: true` (4–6 recommended).
//  • Screenshots    → put files in /public/projects/<slug>/ and list them in `images`
//                     (first image = cover). Without images a designed placeholder is used.
//  Descriptions below are neutral and inferred from each project's name/category —
//  replace them with your own wording. Nothing here is a claim about results.
// ─────────────────────────────────────────────────────────────
export const categories = [
  "All Projects", "Web Development", "E-commerce", "Software & SaaS", "Mobile Applications",
  "Logistics", "Healthcare", "Education", "Real Estate", "Business & Commerce", "Automotive", "Creative & Media",
] as const;
export type Category = Exclude<(typeof categories)[number], "All Projects">;

export interface Project {
  slug: string;
  name: string;
  categories: Category[];      // first = primary
  summary: string;             // short description
  solution: string;            // type of solution developed
  tech?: string[];             // only add what is true
  link?: string;               // live URL
  images?: string[];           // e.g. ["/projects/ride-up-gh/cover.jpg"]
  device?: "browser" | "phone";
  featured?: boolean;
  accent?: "violet" | "blue" | "silver";
}

export const projects: Project[] = [
  { slug: "ride-up-gh", name: "Ride-Up GH", categories: ["Mobile Applications", "Logistics"], summary: "A ride-hailing and delivery platform.", solution: "Mobile & web platform", device: "phone", featured: true, accent: "violet" },
  { slug: "naijatask", name: "NaijaTask", categories: ["Software & SaaS", "Business & Commerce"], summary: "A digital task and service marketplace.", solution: "Marketplace platform", featured: true, accent: "blue" },
  { slug: "tech-oasis-pos", name: "Tech Oasis POS", categories: ["Software & SaaS", "Business & Commerce"], summary: "Business management and point-of-sale software.", solution: "Business management & POS software", featured: true, accent: "silver" },
  { slug: "job-linq-africa", name: "Job Linq Africa", categories: ["Web Development", "Business & Commerce"], summary: "A digital platform connecting people and opportunities.", solution: "Web platform", featured: true, accent: "violet" },
  { slug: "yepa-logistics", name: "Yepa Logistics", categories: ["Logistics", "Web Development"], summary: "A logistics-focused digital platform.", solution: "Logistics web platform", featured: true, accent: "blue" },

  { slug: "yepa-ghana", name: "Yepa Ghana", categories: ["Web Development", "Business & Commerce"], summary: "Digital presence and platform for Yepa Ghana.", solution: "Web platform", accent: "silver" },
  { slug: "adp-cargo", name: "ADP Cargo", categories: ["Logistics", "Web Development"], summary: "A digital platform for a cargo business.", solution: "Logistics website", accent: "violet" },
  { slug: "medizion-beat-store", name: "Medizion Beat Store", categories: ["E-commerce", "Creative & Media"], summary: "An online store for beats and digital audio.", solution: "E-commerce store", accent: "blue" },
  { slug: "medicodora-enterprise", name: "Medicodora Enterprise", categories: ["Healthcare", "Business & Commerce"], summary: "A digital presence for a healthcare-oriented enterprise.", solution: "Business website", accent: "silver" },
  { slug: "ryte-serve", name: "Ryte Serve", categories: ["Business & Commerce", "Web Development"], summary: "A service-focused digital platform.", solution: "Web platform", accent: "violet" },
  { slug: "christland-mothercare", name: "Christland Mothercare", categories: ["Healthcare", "E-commerce"], summary: "A digital platform for a mother and child care brand.", solution: "Website & storefront", accent: "blue" },
  { slug: "eltita-properties", name: "Eltita Properties", categories: ["Real Estate", "Web Development"], summary: "A property showcase and real-estate website.", solution: "Real estate website", accent: "silver" },
  { slug: "agathos-education", name: "Agathos Education", categories: ["Education", "Web Development"], summary: "A digital home for an education brand.", solution: "Education website", accent: "violet" },
  { slug: "emperors-gardens", name: "Emperors Gardens", categories: ["Business & Commerce", "Web Development"], summary: "A digital presence for the Emperors Gardens brand.", solution: "Brand website", accent: "blue" },
  { slug: "dnd-talen-global", name: "DnD Talen Global", categories: ["Business & Commerce", "Creative & Media"], summary: "A digital platform for the DnD Talen Global brand.", solution: "Brand website", accent: "silver" },
  { slug: "sethrida-smart-care", name: "Sethrida Smart Care", categories: ["Healthcare", "Web Development"], summary: "A healthcare-focused digital platform.", solution: "Healthcare website", accent: "violet" },
  { slug: "posh-la", name: "Posh LA", categories: ["E-commerce", "Creative & Media"], summary: "An online storefront for the Posh LA brand.", solution: "E-commerce store", accent: "blue" },
  { slug: "abwoolley-ventures", name: "Abwoolley Ventures", categories: ["Business & Commerce", "Web Development"], summary: "A corporate web presence for a ventures company.", solution: "Corporate website", accent: "silver" },
  { slug: "motormateghana", name: "Motormateghana", categories: ["Automotive", "Web Development"], summary: "An automotive-focused digital platform in Ghana.", solution: "Automotive web platform", accent: "violet" },
  { slug: "smockhub", name: "Smockhub", categories: ["E-commerce", "Web Development"], summary: "An online e-commerce storefront.", solution: "E-commerce store", accent: "blue" },
];

export const featuredProjects = () => projects.filter((p) => p.featured);
export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
export const adjacentProjects = (slug: string) => {
  const i = projects.findIndex((p) => p.slug === slug);
  return { prev: projects[(i - 1 + projects.length) % projects.length], next: projects[(i + 1) % projects.length] };
};
export const initials = (name: string) =>
  name.split(/[\s-]+/).filter(Boolean).slice(0, 2).map((w) => w[0]).join("").toUpperCase();
