import { describe, expect, it } from "vitest";
import { cuisineLabel } from "../cuisine-label";

describe("cuisineLabel", () => {
  it.each(["kreyol", "Manje kreyol ", "Kreyòl", "Manje Kreyòl"])("unifies %j", (value) => {
    expect(cuisineLabel(value)).toBe("Manje kreyòl");
  });

  it("keeps other cuisines as typed, trimmed", () => {
    expect(cuisineLabel(" Pizza ")).toBe("Pizza");
    expect(cuisineLabel("Kreyòl ak fransè")).toBe("Kreyòl ak fransè");
  });

  it.each([null, undefined, "", "  "])("returns null for %j", (value) => {
    expect(cuisineLabel(value)).toBeNull();
  });
});
