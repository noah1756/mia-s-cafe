import { createFileRoute } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";

import { Button } from "@/components/ui/button";
import { PageIntro } from "@/components/site/SectionHeading";
import { siteContentQuery } from "@/lib/site.functions";
import { CAFE, groupMenu } from "@/lib/site-data";

export const Route = createFileRoute("/menu")({
  head: () => ({
    meta: [
      { title: "Menu — Mia's Caffé, Mays Landing NJ" },
      { name: "description", content: "Breakfast classics, Mexican favorites, lunch and drinks at Mia's Caffé in Mays Landing, NJ." },
      { property: "og:title", content: "The Menu at Mia's Caffé" },
      { property: "og:description", content: "Chilaquiles, pernil, empanadas, pancakes, horchata and more." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: MenuPage,
});

function MenuPage() {
  const { data } = useSuspenseQuery(siteContentQuery);
  const groups = groupMenu(data.menu);

  return (
    <>
      <PageIntro eyebrow="Breakfast to dinner" script="Menu" title="Made with love, served all day">
        Ask about today&apos;s specials board.
      </PageIntro>

      <section className="section-luxe">
        <div className="container-luxe flex max-w-3xl flex-col gap-14">
          {data.error && <p className="text-center text-muted-foreground">{data.error}</p>}
          {!data.error && groups.length === 0 && (
            <p className="text-center text-muted-foreground">Our menu is being updated — please call us.</p>
          )}
          {groups.map((group) => (
            <div key={group.category} className="flex flex-col gap-4">
              <div className="flex flex-col items-center gap-3 text-center">
                <h2 className="text-4xl sm:text-5xl">{group.category}</h2>
                <div className="hairline max-w-[8rem]" />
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
