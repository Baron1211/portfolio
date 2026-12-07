import { site } from "@/data/site";
import SocialIcons from "./SocialIcons";

export default function Footer() {
  return (
    <footer className="relative z-30 border-t hairline bg-ink px-5 py-10 md:px-10">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <p className="display text-[clamp(2rem,6vw,5rem)] chrome">JAIRO VIKTOR</p>
          <p className="mono mt-4 text-steel">{site.tagline}</p>
        </div>
        <div className="mono flex flex-col gap-2 text-steel md:items-end">
          <SocialIcons className="mb-3" />
          <span>© {new Date().getFullYear()} {site.fullName}</span>
          <span>Designed &amp; built by Jairo Viktor</span>
        </div>
      </div>
    </footer>
  );
}
