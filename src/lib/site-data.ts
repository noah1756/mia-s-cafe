export const CAFE = {
  name: "Mia's Caffé",
  phoneDisplay: "(609) 245-2399",
  phoneHref: "tel:+16092452399",
  street: "6019 Main St",
  cityLine: "Mays Landing, NJ 08330",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=6019+Main+St+Mays+Landing+NJ+08330",
  // Keyless, free Google Maps embed: the plain ?q=...&output=embed page, no Maps JavaScript API.
  mapsEmbed:
    "https://www.google.com/maps?q=6019+Main+St,+Mays+Landing,+NJ+08330&z=16&hl=en&output=embed",
  // Opens Google Maps straight into the directions screen so a phone visitor can start navigating.
  mapsDirectionsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=6019+Main+St+Mays+Landing+NJ+08330",
  hours: [
    { days: "Monday – Thursday", time: "7:00 AM – 5:00 PM" },
    { days: "Friday – Sunday", time: "7:00 AM – 8:30 PM" },
  ],
  links: {
    grubhub: "https://www.grubhub.com/restaurant/mias-cafe-6019-main-street-mays-landing/14484848",
    ubereats: "https://www.ubereats.com/store/mias-cafe/rDB69AAUU8ulxxTc59pVrg",
    facebook: "https://www.facebook.com/p/Mias-Cafe-100087103322890/",
    instagram: "https://www.instagram.com/mias_cafe6019/",
  },
} as const;

export const MENU_CATEGORIES = [
  "Breakfast Specials",
  "Breakfast Sandwiches",
  "Meats",
  "Sides",
  "Omelets",
  "Buttermilk Pancakes",
  "Breakfast Platters",
  "Waffles",
  "French Toast",
  "From Our Bakery",
  "Appetizers",
  "Sandwiches",
  "Wraps",
  "Burgers",
  "Salads",
  "Hot Subs",
  "Cold Subs",
  "Cold Beverages",
  "Hot Beverages",
  "Main Plates",
  "Platters",
  "Nachos",
  "Fajitas",
  "Tacos",
  "Taco Salad",
] as const;

/** Short notes printed under a menu section heading. */
export const CATEGORY_NOTES: Record<string, string> = {
  "Breakfast Specials": "Breakfast is served all day!",
  "Breakfast Sandwiches": "Served on a bagel, croissant, Kaiser roll or toast. Add extra meat: $2.00.",
  Omelets: "All omelets are made with 3 extra-large eggs and served with home fries & toast. Add egg whites: $1.95; add turkey products: $1.00; add cheese: $1.00.",
  "Buttermilk Pancakes": "Add fruit for $2.25.",
  "French Toast": "Add fruit: $2.25.",
  Sandwiches: "Served with French fries.",
  Wraps: "Served with French fries.",
  Burgers: "Served with fries.",
  "Hot Subs": "All hot subs are served with French fries.",
  "Cold Subs": "All sandwiches are served with soup of the day.",
  Nachos: "Lettuce, tomato, beans, sour cream, queso fresco, jalapeño, guacamole.",
  Fajitas: "Green peppers, onions, tomato, corn tortilla.",
  Tacos: "Choice of meat, cilantro & onion.",
  "Taco Salad": "Lettuce, tomato, onions, corn, olives & avocado.",
};

export const MENU_POLICIES = [
  "All prices subject to change.",
  "One credit card only.",
  "One check per table.",
] as const;

export type MenuItem = {
  id: string;
  category: string;
  name: string;
  price: string;
  description: string;
  sort_order: number;
};

/** Groups menu items by category in the house order; unknown categories follow. */
export function groupMenu(items: MenuItem[]): { category: string; items: MenuItem[] }[] {
  const order: string[] = [...MENU_CATEGORIES];
  for (const item of items) if (!order.includes(item.category)) order.push(item.category);
  return order
    .map((category) => ({
      category,
      items: items
        .filter((i) => i.category === category)
        .sort((a, b) => a.sort_order - b.sort_order),
    }))
    .filter((g) => g.items.length > 0);
}

export const REVIEWS = [
  {
    name: "Gianni T.",
    stars: 5,
    when: "12 months ago",
    text: "Truly a hidden gem in Mays Landing! From classic breakfast staples to authentic Mexican favorites, there's really a little something for everyone. Service is always fast, attentive and very friendly.",
  },
  {
    name: "John K.",
    stars: 5,
    when: "1 year ago",
    text: "This place is awesome. My pernil platter was tender and juicy, and the chicken and beef empanadas were \u201cfire.\u201d A feeling like a family member or a friend was cooking me a meal with great care. I love this place.",
  },
  {
    name: "Sammy W.",
    stars: 5,
    when: "1 year ago",
    text: "I love Mia's Cafe and will definitely be returning for more breakfast & to try their lunch options! The staff was all very friendly and attentive. A very clean and well decorated restaurant.",
  },
  {
    name: "Andrew B.",
    stars: 4,
    when: "over 2 years ago",
    text: "A really nice place with inside and outside dining. With the menu, specials board and Mexican menu they have a pretty good selection. The scramble was cooked to perfection.",
  },
] as const;

/** Turns the signed storage path returned by the server into a browser URL. */
export function toBrowserMediaUrl(pathOrUrl: string | null): string | null {
  if (!pathOrUrl) return null;
  if (/^https?:\/\//.test(pathOrUrl)) return pathOrUrl;
  const base = (import.meta.env["VITE_SUPABASE_URL"] as string | undefined) ?? "";
  return `${base.replace(/\/$/, "")}${pathOrUrl}`;
}
