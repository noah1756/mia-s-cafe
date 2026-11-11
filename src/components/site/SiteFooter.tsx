import { Facebook, Instagram, MapPin } from "lucide-react";
import { CAFE } from "@/lib/site-data";
import { Logo } from "./Logo";

const SOCIAL = [
  { label: "Facebook", href: CAFE.links.facebook, Icon: Facebook, color: "#1877F2" },
  { label: "Instagram", href: CAFE.links.instagram, Icon: Instagram, color: "#E1306C" },
] as const;

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-card/40">
      <div className="container-luxe flex flex-col items-center gap-7 pb-20 pt-14 text-center">
        <Logo />
        <div className="hairline max-w-xs" />
        <div className="flex flex-col gap-3 text-sm text-muted-foreground">
          <a href={CAFE.mapsUrl} target="_blank" rel="noreferrer" className="hover:text-primary">
            {CAFE.street}, {CAFE.cityLine}
          </a>
          <a
            href={CAFE.phoneHref}
            target="_blank"
            rel="noreferrer"
            className="text-foreground hover:text-primary"
          >
            {CAFE.phoneDisplay}
          </a>
        </div>
        <div className="flex flex-col gap-2 text-xs uppercase tracking-[0.2em] text-muted-foreground">
          {CAFE.hours.map((h) => (
            <p key={h.days}>
              <span className="text-foreground/90">{h.days}</span> · {h.time}
            </p>
          ))}
        </div>

        <div className="card-luxe w-full max-w-2xl overflow-hidden p-1.5">
          <iframe
            title="Map to Mia's Caffé"
            src={CAFE.mapsEmbed}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-56 w-full rounded-xl border-0 sm:h-64"
          />
        </div>
        <a
          href={CAFE.mapsUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-primary hover:text-primary-glow"
        >
          <MapPin className="h-4 w-4" /> Get directions
        </a>

        <div className="grid w-full max-w-sm grid-cols-2 gap-3">
          {SOCIAL.map(({ label, href, Icon, color }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-12 items-center justify-center gap-2.5 rounded-full border border-primary/50 bg-background/60 px-4 text-xs font-medium uppercase tracking-[0.2em] text-foreground transition hover:shadow-gold hover:-translate-y-0.5 hover:border-primary hover:bg-primary hover:text-primary-foreground active:translate-y-0 active:scale-[0.98]"
            >
              <Icon className="h-5 w-5 shrink-0" style={{ color }} />
              {label}
            </a>
          ))}
        </div>

        <p className="text-[0.65rem] uppercase tracking-[0.3em] text-muted-foreground/60">
          © {new Date().getFullYear()} Mia&apos;s Caffé · Mays Landing, NJ
        </p>
      </div>
    </footer>
  );
}
