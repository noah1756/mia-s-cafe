import { CAFE } from "@/lib/site-data";
import { Logo } from "./Logo";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-card/40">
      <div className="container-luxe flex flex-col items-center gap-10 pb-36 pt-24 text-center">
        <Logo />
        <div className="hairline max-w-xs" />
        <div className="flex flex-col gap-3 text-sm text-muted-foreground">
          <a href={CAFE.mapsUrl} target="_blank" rel="noreferrer" className="hover:text-primary">
            {CAFE.street}, {CAFE.cityLine}
          </a>
          <a href={CAFE.phoneHref} className="text-foreground hover:text-primary">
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
        <div className="flex gap-8 text-xs uppercase tracking-[0.3em]">
          <a href={CAFE.links.facebook} target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-primary">
            Facebook
          </a>
          <a href={CAFE.links.instagram} target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-primary">
            Instagram
          </a>
        </div>
        <p className="text-[0.65rem] uppercase tracking-[0.3em] text-muted-foreground/60">
          © {new Date().getFullYear()} Mia&apos;s Caffé · Mays Landing, NJ
        </p>
      </div>
    </footer>
  );
}
