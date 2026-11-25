import { describe, expect, it } from "vitest";
import { passcodeMatches } from "./admin-auth";
import { groupMenu, type MenuItem } from "./site-data";

describe("admin passcode", () => {
  it("accepts the exact passcode", () => {
    expect(passcodeMatches("mia2026", "mia2026")).toBe(true);
  });
  it("rejects a wrong passcode", () => {
    expect(passcodeMatches("mia2025", "mia2026")).toBe(false);
  });
  it("rejects everything when no passcode is configured", () => {
    expect(passcodeMatches("anything", undefined)).toBe(false);
    expect(passcodeMatches("", "")).toBe(false);
  });
});

describe("menu grouping", () => {
  const item = (category: string, name: string, sort_order: number): MenuItem => ({
    id: name, category, name, price: "$1", description: "", sort_order,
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
