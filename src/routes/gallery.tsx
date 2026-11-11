import { createFileRoute } from "@tanstack/react-router";
import { ImageIcon } from "lucide-react";

import { PageIntro } from "@/components/site/SectionHeading";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Gallery — Mia's Caffé, Mays Landing NJ" },
      { name: "description", content: "Photos of the food and atmosphere at Mia's Caffé in Mays Landing, New Jersey." },
      { property: "og:title", content: "Gallery — Mia's Caffé" },
      { property: "og:description", content: "A look inside Mia's Caffé in Mays Landing, NJ." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: GalleryPage,
});

function GalleryPage() {
  return (
    <>
      <PageIntro eyebrow="A look inside" script="Gallery" title="Moments from Mia's" />
      <section className="section-luxe">
        <div className="container-luxe flex justify-center">
          <div className="card-luxe flex w-full max-w-xl flex-col items-center gap-6 px-8 py-20 text-center">
            <span className="grid h-14 w-14 place-items-center rounded-full border border-primary/40 text-primary">
              <ImageIcon className="h-6 w-6" />
            </span>
            <p className="font-display text-3xl">New photos coming soon</p>
            <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
              We&apos;re putting together our favorite plates and moments. Check back shortly.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
