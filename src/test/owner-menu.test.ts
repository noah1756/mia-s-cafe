import { describe, expect, it } from "vitest";
import { CATEGORY_NOTES, MENU_CATEGORIES, MENU_POLICIES, groupMenu } from "@/lib/site-data";
import ownerMenu from "./fixtures/owner-menu.json";

describe("Owner's replacement menu", () => {
  it("uses only the 25 sections in the new photos, with no leftover Sushi section", () => {
    expect([...MENU_CATEGORIES]).toEqual(ownerMenu.sections.map((section) => section.category));
    expect(groupMenu([])).toEqual([]);
  });

  for (const section of ownerMenu.sections.filter((section) => section.note)) {
    it(`preserves the serving and add-on rules for ${section.category}`, () => {
      expect(CATEGORY_NOTES[section.category]).toBe(section.note);
    });
  }

  it("preserves the three printed payment and price policies", () => {
    expect([...MENU_POLICIES]).toEqual(ownerMenu.policies);
  });
});