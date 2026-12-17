import { test, expect } from "@playwright/test";
import { mockSupabaseRoute } from "../support/mock-supabase";
import { restaurant, product } from "../fixtures/data";

// Home page — Kategori Pla section. Public route,
// no auth mock needed, so this is one of the few places in this suite
// unaffected by the documented SSR/mock-auth harness limitation — real
// coverage, not a login-screen false positive.

test.describe("Home — Kategori Pla", () => {
  test("renders after the Hero, before the rest of the page, all 10 cards present", async ({
    page,
  }) => {
    await mockSupabaseRoute(page, {
      "table:restaurants": [restaurant],
      "table:products": [],
      "rpc:get_active_placements_secure": [],
    });
    await page.goto("/");

    const heading = page.getByRole("heading", { name: "Kisa ou anvi manje jodi a?" });
    await expect(heading).toBeVisible();

    // Order: Hero's own heading appears before Kategori Pla's in the DOM.
    const heroHeading = page.getByRole("heading", { name: /Manje lakay/ });
    const heroBox = await heroHeading.boundingBox();
    const kategoriBox = await heading.boundingBox();
    expect(heroBox).not.toBeNull();
    expect(kategoriBox).not.toBeNull();
    expect(heroBox!.y).toBeLessThan(kategoriBox!.y);

    // All 10 cards rendered, by their known Kreyòl names.
    const kategoriRegion = page.getByRole("region", { name: "Kategori Pla" });
    for (const name of [
      "Soup Joumou",
      "Diri Blan ak Sòs Pwa",
      "Ragou",
      "Diri ak Sòs Pwa Kongo",
      "Mayi Moulen ak Sòs Pwa",
      "Fritay",
      "Tonmtonm ak Sòs Kalalou",
      "Lalo",
      "Patè Kòde",
      "Pwason Gro Sèl",
    ]) {
      await expect(kategoriRegion.getByRole("button", { name, exact: true })).toBeVisible();
    }
  });

  test("clicking a mapped category scrolls to Plat Popilè", async ({ page }) => {
    await mockSupabaseRoute(page, {
      "table:restaurants": [restaurant],
      "table:products": [{ ...product, name: "Fritay Espesyal", dish_type: "fritay" }],
      "rpc:get_active_placements_secure": [],
    });
    await page.goto("/");

    await page
      .getByRole("region", { name: "Kategori Pla" })
      .getByRole("button", { name: "Fritay", exact: false })
      .click();
    // The dishes section (id="plat-popile") should have scrolled into
    // view — the reliable, mock-independent half of this behavior.
    //
    // NOT asserted here: which dishes remain after filtering. The loader runs
    // server-side against the static SSR mock, not this browser-side override.
    await expect(page.locator("#plat-popile")).toBeInViewport();
  });

  test("no global horizontal overflow on mobile despite the category rail", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 800 });
    await mockSupabaseRoute(page, {
      "table:restaurants": [restaurant],
      "table:products": [],
      "rpc:get_active_placements_secure": [],
    });
    await page.goto("/");
    await expect(page.getByRole("heading", { name: "Kisa ou anvi manje jodi a?" })).toBeVisible();

    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1,
    );
    expect(overflow).toBe(false);
  });
});
