import { createFileRoute } from "@tanstack/react-router";
import { Dog, Wine, Sun, Car, Accessibility, Heart } from "lucide-react";

import { PageIntro, SectionHeading } from "@/components/site/SectionHeading";
import omelette from "@/assets/mias-omelette.jpg.asset.json";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Us — Mia's Caffé, Mays Landing NJ" },
      { name: "description", content: "Mia's Caffé is a Latina family-owned restaurant in Mays Landing with indoor and outdoor seating. Pet friendly and BYOB." },
      { property: "og:title", content: "About Mia's Caffé" },
      { property: "og:description", content: "A Latina family-owned restaurant — pet friendly, BYOB, indoor & outdoor seating." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AboutPage,
});

const DETAILS = [
  { icon: Heart, title: "Family owned", text: "A Latina family-owned kitchen cooking with care." },
  { icon: Sun, title: "Indoor & outdoor", text: "Cozy inside, relaxing outdoor seating in warmer months." },
  { icon: Dog, title: "Pet friendly", text: "Bring your furry companion along." },
  { icon: Wine, title: "BYOB", text: "Bring your own beverages to enjoy with your meal." },
  { icon: Car, title: "Free parking", text: "Free street parking right on Main St." },
  { icon: Accessibility, title: "Please note", text: "Our bathroom is not fully ADA accessible." },
];

function AboutPage() {
  return (
    <>
      <PageIntro eyebrow="Our story" script="About us" title="Welcome to Mia's Caffé" />

      <section className="section-luxe">
        <div className="container-luxe grid items-center gap-16 md:grid-cols-2 md:gap-20">
          <div className="card-luxe overflow-hidden p-2">
            <img
              src={omelette.url}
              alt="An omelette with home fries and pico de gallo at Mia's Caffé"
              loading="lazy"
              width={742}
              height={664}
              className="aspect-square w-full rounded-xl object-cover"
            />
          </div>
          <div className="flex flex-col gap-8 text-center md:text-left">
            <p className="eyebrow">Breakfast to dinner</p>
            <h2 className="text-4xl leading-tight sm:text-5xl">Any time of day, made like home.</h2>
            <div className="hairline max-w-[8rem] md:mx-0 mx-auto" />
            <p className="text-lg leading-relaxed text-muted-foreground">
              Welcome to Mia&apos;s Café — a Latina family-owned restaurant where you can enjoy delicious
              food from breakfast to dinner, any time of day. With both cozy indoor and relaxing outdoor
              seating, Mia&apos;s is the perfect spot for a casual meal with family, friends, or even your
              furry companion.
            </p>
          </div>
        </div>
      </section>

      <section className="section-luxe border-t border-border bg-card/30">
        <div className="container-luxe flex flex-col gap-16">
          <SectionHeading eyebrow="Good to know" title="Before you visit" />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {DETAILS.map((d) => (
              <div key={d.title} className="card-luxe flex flex-col items-center gap-4 p-10 text-center">
                <d.icon className="h-6 w-6 text-primary" />
                <p className="font-display text-2xl">{d.title}</p>
                <p className="text-sm leading-relaxed text-muted-foreground">{d.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
