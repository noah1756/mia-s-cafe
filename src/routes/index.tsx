import { createFileRoute, Link } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { Phone, ShoppingBag, Bike, Star, MapPin, Clock } from "lucide-react";

import { Button } from "@/components/ui/button";
import { HeroMedia } from "@/components/site/HeroMedia";
import { Logo } from "@/components/site/Logo";
import { SectionHeading } from "@/components/site/SectionHeading";
import { siteContentQuery } from "@/lib/site.functions";
import { CAFE, REVIEWS, toBrowserMediaUrl } from "@/lib/site-data";
import chilaquiles from "@/assets/mias-chilaquiles.jpg.asset.json";
import omelette from "@/assets/mias-omelette.jpg.asset.json";
import quesadilla from "@/assets/mias-quesadilla.jpg.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Mia's Caffé — Latina Family Café in Mays Landing, NJ" },
      {
        name: "description",
        content:
          "Breakfast to dinner at Mia's Caffé on Main St, Mays Landing. Call (609) 245-2399 or order on Grubhub and Uber Eats.",
      },
      { property: "og:title", content: "Mia's Caffé — Mays Landing, NJ" },
      {
        property: "og:description",
        content: "A Latina family-owned café serving breakfast classics and Mexican favorites.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Lobby,
});

const PLATES = [
  { src: chilaquiles.url, name: "Chilaquiles", note: "Fried egg, crema, queso fresco" },
  { src: omelette.url, name: "The Omelette", note: "Home fries, peppers, pico de gallo" },
  { src: quesadilla.url, name: "Quesadilla", note: "Fresh herbs & house salsa" },
];

function Lobby() {
  const { data } = useSuspenseQuery(siteContentQuery);
  const videoSrc = toBrowserMediaUrl(data.heroVideoPath);

  return (
    <>
      {/* Hero — owner's looping video (water photo until one is uploaded) */}
      <section className="relative isolate flex min-h-[calc(88svh-7rem)] items-end overflow-hidden">
        <HeroMedia src={videoSrc} />
        <div className="absolute inset-0 bg-hero-fade" aria-hidden />
        <div className="container-luxe relative flex flex-col items-center gap-6 pb-16 pt-28 text-center animate-rise">
          <p className="eyebrow">Mays Landing · New Jersey</p>
          <Logo size="lg" />
          <p className="max-w-md font-display text-2xl italic leading-snug text-foreground/90 sm:text-3xl">
            A Latina family kitchen — breakfast to dinner, any time of day.
          </p>
          <div className="mt-2 flex w-full max-w-sm flex-col gap-3 sm:max-w-none sm:flex-row sm:justify-center">
            <Button asChild variant="luxe" size="xl">
              <Link to="/menu">View the Menu</Link>
            </Button>
            <Button asChild variant="luxeOutline" size="xl">
              <a href={CAFE.phoneHref}>Call to Order</a>
            </Button>
          </div>
        </div>
      </section>

      {/* Ready to order */}
      <section className="section-luxe">
        <div className="container-luxe flex flex-col gap-10">
          <SectionHeading eyebrow="Order" title="Ready to order?">
            Call us directly, or have your favorites delivered.
          </SectionHeading>
          <div className="grid gap-4 md:grid-cols-3">
            <OrderCard
              href={CAFE.phoneHref}
              icon={<Phone className="h-5 w-5" />}
              title="Call to Order"
              line={CAFE.phoneDisplay}
              sub="Tap to call"
              featured
            />
            <OrderCard
              href={CAFE.links.grubhub}
              icon={<ShoppingBag className="h-5 w-5" />}
              title="Order on Grubhub"
              line="Browse & order online"
              sub="Pickup or delivery"
              external
            />
            <OrderCard
              href={CAFE.links.ubereats}
              icon={<Bike className="h-5 w-5" />}
              title="Order on Uber Eats"
              line="Get your favorites delivered"
              sub="To your door"
              external
            />
          </div>
        </div>
      </section>

      {/* Reviews with the owner's food photos between them */}
      <section className="section-luxe border-y border-border bg-card/30">
        <div className="container-luxe flex max-w-2xl flex-col gap-10">
          <SectionHeading eyebrow="Guest words" title="Loved in Mays Landing" />
          <div className="flex flex-col gap-6">
            {REVIEWS.map((r, i) => {
              const plate = PLATES[i];
              return (
                <div key={r.name} className="flex flex-col gap-6">
                  <ReviewCard review={r} />
                  {plate && i < REVIEWS.length - 1 && (
                    <figure className="flex flex-col gap-3">
                      <div className="card-luxe overflow-hidden p-1.5">
                        <img
                          src={plate.src}
                          alt={plate.name}
                          loading="lazy"
                          width={742}
                          height={556}
                          className="aspect-[4/3] w-full rounded-xl object-cover"
                        />
                      </div>
                      <figcaption className="text-center text-xs uppercase tracking-[0.25em] text-muted-foreground">
                        <span className="text-foreground">{plate.name}</span> · {plate.note}
                      </figcaption>
                    </figure>
                  )}
                </div>
              );
            })}
          </div>
          <div className="flex justify-center">
            <Button asChild variant="luxeOutline" size="xl">
              <Link to="/menu">See the Full Menu</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Find us — directions, hours, map at the bottom */}
      <section className="section-luxe">
        <div className="container-luxe flex flex-col items-center gap-8 text-center">
          <SectionHeading eyebrow="Find us" script="Come say hola" title="Directions & hours" />
          <div className="grid w-full max-w-3xl gap-4 sm:grid-cols-2">
            <a
              href={CAFE.mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="card-luxe flex flex-col items-center gap-2 p-7 transition hover:border-primary/60"
            >
              <MapPin className="h-5 w-5 text-primary" />
              <p className="font-display text-2xl">{CAFE.street}</p>
              <p className="text-sm text-muted-foreground">{CAFE.cityLine}</p>
              <p className="mt-1 text-xs text-muted-foreground">Free street parking</p>
            </a>
            <div className="card-luxe flex flex-col items-center gap-3 p-7">
              <Clock className="h-5 w-5 text-primary" />
              {CAFE.hours.map((h) => (
                <p key={h.days} className="flex flex-col gap-0.5">
                  <span className="text-xs uppercase tracking-[0.25em] text-muted-foreground">{h.days}</span>
                  <span className="font-display text-xl">{h.time}</span>
                </p>
              ))}
            </div>
          </div>
          <div className="card-luxe w-full max-w-3xl overflow-hidden p-1.5">
            <iframe
              title="Map to Mia's Caffé"
              src={CAFE.mapsEmbed}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-72 w-full rounded-xl border-0 grayscale invert-[0.9] hue-rotate-180"
            />
          </div>
          <div className="flex w-full max-w-sm flex-col gap-3 sm:max-w-none sm:flex-row sm:justify-center">
            <Button asChild variant="luxe" size="xl">
              <a href={CAFE.mapsUrl} target="_blank" rel="noreferrer">Get Directions</a>
            </Button>
            <Button asChild variant="luxeOutline" size="xl">
              <a href={CAFE.phoneHref}>Call {CAFE.phoneDisplay}</a>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}

function ReviewCard({ review: r }: { review: (typeof REVIEWS)[number] }) {
  return (
    <blockquote className="card-luxe flex flex-col gap-4 p-6 sm:p-8">
      <div className="flex gap-1 text-primary" aria-label={`${r.stars} out of 5 stars`}>
        {Array.from({ length: 5 }).map((_, i) => (
          <Star key={i} className={i < r.stars ? "h-4 w-4 fill-current" : "h-4 w-4 opacity-30"} />
        ))}
      </div>
      <p className="font-display text-xl italic leading-relaxed text-foreground/90">&ldquo;{r.text}&rdquo;</p>
      <footer className="flex flex-wrap items-baseline justify-between gap-2 border-t border-border pt-4 text-xs uppercase tracking-[0.25em]">
        <span className="text-foreground">{r.name}</span>
        <span className="text-muted-foreground">{r.when}</span>
      </footer>
    </blockquote>
  );
}

function OrderCard({
  href,
  icon,
  title,
  line,
  sub,
  featured,
  external,
}: {
  href: string;
  icon: React.ReactNode;
  title: string;
  line: string;
  sub: string;
  featured?: boolean;
  external?: boolean;
}) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
      className={
        featured
          ? "group flex flex-col items-center gap-3 rounded-2xl bg-gold p-7 text-center text-primary-foreground shadow-gold transition hover:brightness-110"
          : "card-luxe group flex flex-col items-center gap-3 p-7 text-center transition hover:border-primary/60"
      }
    >
      <span className={featured ? "" : "text-primary"}>{icon}</span>
      <span className="text-xs font-medium uppercase tracking-[0.3em]">{title}</span>
      <span className="font-display text-2xl sm:text-3xl">{line}</span>
      <span className={featured ? "text-sm opacity-75" : "text-sm text-muted-foreground"}>{sub}</span>
    </a>
  );
}
