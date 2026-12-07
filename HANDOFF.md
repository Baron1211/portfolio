# Handoff — Jairo Viktor portfolio

**State:** Complete and building. Next.js 15 App Router + TS + Tailwind + R3F/Drei + GSAP + Framer Motion + Lenis.
Run: `npm install && npm run dev` (Node 22). Build: `npm run build`.

## Done
- Hero w/ interactive 3D "Digital Core", custom cursor, nav (+mobile menu), About (2 portraits in /public/images),
  Expertise, Featured work (5 stacked panels), filterable archive (20 projects), /work/[slug] case pages,
  Journey, Tech constellation, Statement, Contact (email/WhatsApp/Facebook/IG/TikTok/YouTube), Footer.
- Fonts self-hosted via @fontsource (Google font loader fails behind proxy).
- Data files: data/site.ts, data/projects.ts, data/journey.ts, data/tech.ts. See README.md.

## Next steps
1. Deploy: Vercel (import repo, add domain jairoviktor.techoasisltd.com, CNAME `jairoviktor` -> cname.vercel-dns.com)
   and/or VPS (Node 22 + pm2/systemd + Nginx + certbot, or Docker). Subdomain was ASSUMED to be jairoviktor.techoasisltd.com.
2. Verify social URLs in data/site.ts (built from handle @JairoViktor).
3. Add project screenshots in public/projects/<slug>/ and list in data/projects.ts `images`.
4. Project descriptions/categories were inferred from names — user should correct.
5. Contact form currently uses mailto: — swap for a form service / API route.
6. Journey dates are placeholders ("—"). Real-device 3D perf not yet tested.
