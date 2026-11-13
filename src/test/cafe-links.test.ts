import { describe, expect, it } from "vitest";

import { CAFE } from "@/lib/site-data";

// The owner taps these on a phone: the call link must dial the exact number, and the
// ordering/social links must point at his real pages.
describe("Café contact links", () => {
  it("dials the café number in absolute international format", () => {
    expect(CAFE.phoneHref).toBe("tel:+16092452399");
    expect(CAFE.phoneDisplay).toBe("(609) 245-2399");
  });

  it("links to the real ordering and social pages", () => {
    expect(CAFE.links.grubhub).toBe(
      "https://www.grubhub.com/restaurant/mias-cafe-6019-main-street-mays-landing/14484848",
    );
    expect(CAFE.links.ubereats).toBe(
      "https://www.ubereats.com/store/mias-cafe/rDB69AAUU8ulxxTc59pVrg",
    );
    expect(CAFE.links.facebook).toBe(
      "https://www.facebook.com/p/Mias-Cafe-100087103322890/",
    );
    expect(CAFE.links.instagram).toBe("https://www.instagram.com/mias_cafe6019/");
  });

  // The map is the free keyless embed, and the button below it opens directions directly.
  it("embeds the free keyless Google Maps page and links straight to directions", () => {
    expect(CAFE.mapsEmbed).toContain("output=embed");
    expect(CAFE.mapsEmbed).not.toContain("key=");
    expect(CAFE.mapsEmbed).toContain("6019+Main+St");
    expect(CAFE.mapsDirectionsUrl).toBe(
      "https://www.google.com/maps/dir/?api=1&destination=6019+Main+St+Mays+Landing+NJ+08330",
    );
  });
});
