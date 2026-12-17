import { test, expect, type Page, type Route } from "@playwright/test";
import { mockSupabaseRoute } from "../support/mock-supabase";
import { restaurant, menuCategory, product, restaurantListRow } from "../fixtures/data";

// The React Query cache is not sent to the browser. Without the loader's
// result as initialData, useSuspenseQuery suspends while hydrating: React
// throws the server-rendered page away and rebuilds it after a second fetch.
// The page ends up looking right either way, so these tests watch the DOM for
// the h1 being removed rather than checking the final state.

async function recordH1Removals(page: Page): Promise<() => Promise<string[]>> {
  await page.addInitScript(() => {
    const removed: string[] = [];
    (window as unknown as { __removedH1: string[] }).__removedH1 = removed;
    new MutationObserver((mutations) => {
      for (const mutation of mutations) {
        for (const node of mutation.removedNodes) {
          if (!(node instanceof Element)) continue;
          const h1 = node.matches("h1") ? node : node.querySelector("h1");
          if (h1) removed.push(h1.textContent ?? "");
        }
      }
    }).observe(document, { childList: true, subtree: true });
  });
  return () => page.evaluate(() => (window as unknown as { __removedH1: string[] }).__removedH1);
}

const PAGE_SIZE = 24;
const TOTAL = 30;
const ALL_ROWS = Array.from({ length: TOTAL }, (_, i) => ({
  ...restaurantListRow,
  id: `50000000-0000-4000-8000-0000000001${String(i).padStart(2, "0")}`,
  slug: `resto-${i + 1}`,
  name: `Resto ${String(i + 1).padStart(2, "0")}`,
  avg_prep_time: 60 - i,
}));

type ListArgs = { _search?: string; _sort: string; _limit: number; _offset: number };

/** Same contract as the real list_restaurants_public RPC: search, sort, paginate. */
function listRestaurants(calls: ListArgs[]) {
  return async (route: Route) => {
    const args = route.request().postDataJSON() as ListArgs;
    calls.push(args);
    const matches = ALL_ROWS.filter((r) =>
      r.name.toLowerCase().includes((args._search ?? "").toLowerCase()),
    );
    if (args._sort === "prep_time") matches.sort((a, b) => a.avg_prep_time - b.avg_prep_time);
    const rows = matches
      .slice(args._offset, args._offset + args._limit)
      .map((r) => ({ ...r, total_count: matches.length }));
    await route.fulfill({ json: rows });
  };
}

test.describe("Client — server-rendered page survives hydration", () => {
  test("restaurant list keeps its h1 and refreshes in the background", async ({ page }) => {
    const removedH1 = await recordH1Removals(page);
    const calls: ListArgs[] = [];
    await mockSupabaseRoute(page, { "rpc:list_restaurants_public": listRestaurants(calls) });

    await page.goto("/restaurants");
    // Only the browser-side mock returns this row: once it shows, the page is
    // hydrated and the background refresh is done.
    await expect(page.getByRole("heading", { name: "Resto 01" })).toBeVisible();

    expect(await removedH1()).toEqual([]);
    expect(calls).toHaveLength(1);
  });

  test("restaurant detail keeps its h1 and refreshes in the background", async ({ page }) => {
    const removedH1 = await recordH1Removals(page);
    await mockSupabaseRoute(page, {
      "table:restaurants": [restaurant],
      "table:menu_categories": [menuCategory],
      "table:products": [{ ...product, name: "Plat rafrechi" }],
      "table:reviews": [],
    });

    await page.goto(`/restaurants/${restaurant.slug}`);
    await expect(page.getByText("Plat rafrechi")).toBeVisible();

    expect(await removedH1()).toEqual([]);
  });

  test("search, sort and pagination each load their own results", async ({ page }) => {
    const calls: ListArgs[] = [];
    await mockSupabaseRoute(page, { "rpc:list_restaurants_public": listRestaurants(calls) });
    const cards = page.locator("main h3");

    await page.goto("/restaurants");
    await expect(cards).toHaveCount(PAGE_SIZE);
    await expect(cards.first()).toHaveText("Resto 01");

    await page.getByRole("button", { name: "Apre" }).click();
    await expect(page).toHaveURL(/page=2/);
    await expect(cards).toHaveCount(TOTAL - PAGE_SIZE);
    await expect(cards.first()).toHaveText("Resto 25");

    await page.getByRole("button", { name: "Pi rapid" }).click();
    await expect(page).toHaveURL(/sort=prep_time/);
    await expect(cards.first()).toHaveText("Resto 30");
    await expect(cards).toHaveCount(PAGE_SIZE);

    await page.getByRole("textbox", { name: "Chèche pa non…" }).fill("resto 07");
    await expect(page).toHaveURL(/q=resto/);
    await expect(cards).toHaveText(["Resto 07"]);
    expect(calls.at(-1)).toMatchObject({ _search: "resto 07", _sort: "prep_time", _offset: 0 });

    await page.getByRole("textbox", { name: "Chèche pa non…" }).fill("okenn");
    await expect(page.getByText("Pa gen restoran ki koresponn.")).toBeVisible();
    await expect(cards).toHaveCount(0);
  });

  test("a deep link hydrates with its own page, sort and search", async ({ page }) => {
    const removedH1 = await recordH1Removals(page);
    const calls: ListArgs[] = [];
    await mockSupabaseRoute(page, { "rpc:list_restaurants_public": listRestaurants(calls) });

    await page.goto("/restaurants?q=resto&page=2&sort=prep_time");
    await expect(page.locator("main h3").first()).toHaveText("Resto 06");

    expect(await removedH1()).toEqual([]);
    expect(calls).toEqual([
      { _search: "resto", _sort: "prep_time", _limit: PAGE_SIZE, _offset: PAGE_SIZE },
    ]);
  });
});
