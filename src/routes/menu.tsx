import { createFileRoute } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";

import { Button } from "@/components/ui/button";
import { PageIntro } from "@/components/site/SectionHeading";
import { siteContentQuery } from "@/lib/site.functions";
import { CAFE, CATEGORY_NOTES, groupMenu } from "@/lib/site-data";

export const Route = createFileRoute("/menu")({
  head: () => ({
    meta: [
      { title: "Menu — Mia's Caffé, Mays Landing NJ" },
      { name: "description", content: "Breakfast, lunch, dinner and an authentic Mexican kitchen at Mia's Caffé in Mays Landing, NJ. Sushi Friday–Sunday." },
      { property: "og:title", content: "The Menu at Mia's Caffé" },
      { property: "og:description", content: "Omelets, burgers, salads, fajitas, quesadillas, tres leches and more." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: MenuPage,
});

function slug(text: string) {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

function MenuPage() {
  const { data } = useSuspenseQuery(siteContentQuery);
  const groups = groupMenu(data.menu);

  return (
    <>
      <PageIntro eyebrow="Breakfast · Lunch · Dinner" script="Menu" title="Fresh food, classic favorites & authentic Mexican cuisine">
        Ask about today&apos;s specials board.
      </PageIntro>

      {groups.length > 1 && (
        <nav aria-label="Menu sections" className="border-b border-border py-6">
          <ul className="container-luxe flex max-w-3xl flex-wrap justify-center gap-2">
            {groups.map((g) => (
              <li key={g.category}>
                <a
                  href={`#${slug(g.category)}`}
                  className="inline-flex h-9 items-center rounded-full border border-border px-4 text-[0.65rem] uppercase tracking-[0.18em] text-muted-foreground transition hover:border-primary hover:text-primary"
                >
                  {g.category}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}

      <section className="section-luxe">
        <div className="container-luxe flex max-w-3xl flex-col gap-14">
          {data.error && <p className="text-center text-muted-foreground">{data.error}</p>}
          {!data.error && groups.length === 0 && (
            <p className="text-center text-muted-foreground">Our menu is being updated — please call us.</p>
          )}
          {groups.map((group) => (
            <div key={group.category} id={slug(group.category)} className="flex scroll-mt-32 flex-col gap-4">
              <div className="flex flex-col items-center gap-3 text-center">
                <h2 className="text-4xl sm:text-5xl">{group.category}</h2>
                <div className="hairline max-w-[8rem]" />
                {CATEGORY_NOTES[group.category] && (
                  <p className="text-sm italic text-primary/90">{CATEGORY_NOTES[group.category]}</p>
                )}
              </div>
              <ul className="flex flex-col">
                {group.items.map((item) => (
                  <li
                    key={item.id}
                    className="grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-6 gap-y-1 border-b border-border py-5"
                  >
                    <span className="min-w-0 font-display text-2xl leading-tight">{item.name}</span>
                    <span className="shrink-0 font-display text-2xl text-primary tabular-nums">{item.price}</span>
                    {item.description && (
                      <span className="col-span-2 text-sm leading-relaxed text-muted-foreground">
                        {item.description}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="section-luxe border-t border-border bg-card/30">
        <div className="container-luxe flex flex-col items-center gap-5 text-center">
          <p className="font-script text-5xl leading-tight sm:text-6xl"><span className="text-gold">Hungry?</span></p>
          <p className="font-display text-3xl">Call ahead and we&apos;ll have it ready.</p>
          <Button asChild variant="luxe" size="xl">
            <a href={CAFE.phoneHref}>Call {CAFE.phoneDisplay}</a>
          </Button>
        </div>
      </section>
    </>
  );
}
