import { createFileRoute } from "@tanstack/react-router";
import { Facebook, Instagram, Phone, MapPin, Clock } from "lucide-react";

import { Button } from "@/components/ui/button";
import { PageIntro } from "@/components/site/SectionHeading";
import { CAFE } from "@/lib/site-data";

const SOCIAL = [
  { label: "Facebook", href: CAFE.links.facebook, Icon: Facebook, color: "#1877F2" },
  { label: "Instagram", href: CAFE.links.instagram, Icon: Instagram, color: "#E1306C" },
] as const;

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact & Hours — Mia's Caffé, Mays Landing NJ" },
      { name: "description", content: "Mia's Caffé, 6019 Main St, Mays Landing NJ 08330. Call (609) 245-2399. Open Mon–Thu 7–5, Fri–Sun 7–8:30." },
      { property: "og:title", content: "Visit Mia's Caffé" },
      { property: "og:description", content: "6019 Main St, Mays Landing NJ · (609) 245-2399" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <>
      <PageIntro eyebrow="Get in touch" script="Contact us" title="Have questions about our café?">
        Whether you want to know about our daily specials, dietary accommodations, or takeout options,
        we&apos;re happy to assist you anytime.
      </PageIntro>

      <section className="section-luxe">
        <div className="container-luxe grid gap-4 md:grid-cols-3">
          <a
            href={CAFE.phoneHref}
            target="_blank"
            rel="noreferrer"
            className="card-luxe flex flex-col items-center gap-3 p-7 text-center transition hover:border-primary/60"
          >
            <Phone className="h-6 w-6 text-primary" />
            <p className="eyebrow">Call</p>
            <p className="font-display text-3xl">{CAFE.phoneDisplay}</p>
          </a>
          <a href={CAFE.mapsUrl} target="_blank" rel="noreferrer" className="card-luxe flex flex-col items-center gap-3 p-7 text-center transition hover:border-primary/60">
            <MapPin className="h-6 w-6 text-primary" />
            <p className="eyebrow">Visit</p>
            <p className="font-display text-2xl">{CAFE.street}</p>
            <p className="text-sm text-muted-foreground">{CAFE.cityLine}</p>
          </a>
          <div className="card-luxe flex flex-col items-center gap-3 p-7 text-center">
            <Clock className="h-6 w-6 text-primary" />
            <p className="eyebrow">Hours</p>
            {CAFE.hours.map((h) => (
              <p key={h.days} className="flex flex-col gap-1">
                <span className="text-xs uppercase tracking-[0.2em] text-muted-foreground">{h.days}</span>
                <span className="font-display text-xl">{h.time}</span>
              </p>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-16 sm:pb-24">
        <div className="container-luxe flex flex-col gap-8">
          <div className="card-luxe overflow-hidden p-2">
            <iframe
              title="Map to Mia's Caffé"
              src={CAFE.mapsEmbed}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-80 w-full rounded-xl border-0 sm:h-[28rem]"
            />
          </div>
          <div className="flex flex-col items-center gap-4">
            <Button asChild variant="luxe" size="xl">
              <a href={CAFE.mapsUrl} target="_blank" rel="noreferrer">Get Directions</a>
            </Button>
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
          </div>
        </div>
      </section>
    </>
  );
}
