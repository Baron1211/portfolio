import { Facebook, Instagram, Youtube } from "lucide-react";
import { site } from "@/data/site";

const TikTok = ({ size = 18 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d="M16.6 3c.3 2.3 1.7 3.9 4 4.1v3.2c-1.5.1-2.9-.4-4-1.200v6.100c0 3.300-2.500 5.800-5.700 5.800S5.200 18.500 5.200 15.200c0-3.500 2.900-6 6.300-5.600v3.300c-1.700-.5-3.100.7-3.100 2.300 0 1.300 1 2.400 2.400 2.400 1.400 0 2.400-1 2.400-2.600V3h3.400z"/></svg>
);
const icons = { facebook: Facebook, instagram: Instagram, youtube: Youtube, tiktok: TikTok } as const;

export default function SocialIcons({ className = "" }: { className?: string }) {
  return (
    <ul className={`flex items-center gap-3 ${className}`}>
      {site.contact.socials.map((s) => {
        const Icon = icons[s.id as keyof typeof icons];
        return (
          <li key={s.id}>
            <a href={s.href} target="_blank" rel="noreferrer" aria-label={s.label} title={s.label} data-cursor={s.label.toUpperCase()} className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-silver transition-all duration-300 hover:-translate-y-1 hover:border-violet hover:bg-violet hover:text-white">
              <Icon size={18} />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
