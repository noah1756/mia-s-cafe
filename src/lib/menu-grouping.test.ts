import { describe, expect, it } from "vitest";
import { groupMenu, type MenuItem } from "./site-data";

describe("menu grouping", () => {
  const item = (category: string, name: string, sort_order: number): MenuItem => ({
    id: name,
    category,
    name,
    price: "$1",
    description: "",
    sort_order,
  });

  it("omits empty sections", () => {
    expect(groupMenu([])).toEqual([]);
  });

  it("keeps the house category order and sorts items within each", () => {
    const groups = groupMenu([
      item("Burgers", "Cheeseburger", 1),
      item("Breakfast Specials", "Huevos Rancheros", 2),
      item("Breakfast Specials", "Eggs Benedict", 1),
    ]);
    expect(groups.map((g) => g.category)).toEqual(["Breakfast Specials", "Burgers"]);
    expect(groups[0]?.items.map((i) => i.name)).toEqual(["Eggs Benedict", "Huevos Rancheros"]);
  });
});
