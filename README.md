# Jairo Viktor — Immersive Portfolio

Next.js (App Router) · TypeScript · Tailwind · Three.js / R3F / Drei · GSAP · Framer Motion · Lenis · Lucide

```bash
npm install
npm run dev     # http://localhost:3000
npm run build && npm start
```

## Where to edit things
| What | File |
| --- | --- |
| Name, roles, intro, availability, **portrait**, email / WhatsApp / LinkedIn / GitHub / socials | `data/site.ts` |
| Expertise list | `data/site.ts` (`expertise`) |
| **All projects** (add / edit / remove / feature) | `data/projects.ts` |
| Journey milestones | `data/journey.ts` |
| Technology list | `data/tech.ts` |

## Adding images
- **Portrait:** put it in `public/images/portrait.jpg`, then set `portrait: "/images/portrait.jpg"` in `data/site.ts`.
- **Project screenshots:** put files in `public/projects/<slug>/` (e.g. `public/projects/ride-up-gh/cover.jpg`),
  then list them in that project's `images: [...]` — first image is the cover, the rest fill the case-study gallery.
  Projects without images automatically get a generated placeholder.
- A project is "featured" (big cinematic panel) when `featured: true` — keep it to 4–6.
- Every project gets its own case-study page at `/work/<slug>`.

## 3D scene
`components/three/DigitalCore.tsx` (scene) and `components/HeroScene.tsx` (capability detection).
Phones/tablets get a lighter scene; devices without WebGL (or very low-end) get a CSS fallback;
`prefers-reduced-motion` disables motion. Rendering pauses once the hero is scrolled out of view.
