import { test, expect, type Page } from "@playwright/test";
import { mockSupabaseAuth, mockSupabaseRoute, baseHandlersForRole } from "../support/mock-supabase";
import { restaurant, restaurantListRow, product } from "../fixtures/data";

const DETAIL = `/restaurants/${restaurant.slug}`;

/** A `favorites` table that remembers what the page writes to it. */
async function openPage(
  page: Page,
  path: string,
  { signedIn = true, saved = false, failWrites = false } = {},
) {
  const state = { saved, writes: [] as string[] };
  if (signedIn) await mockSupabaseAuth(page, "customer");
  await mockSupabaseRoute(page, {
    ...(signedIn ? baseHandlersForRole("customer") : {}),
    "table:restaurants": [restaurant],
    "table:menu_categories": [],
    "table:products": [product],
    "table:reviews": [],
    "rpc:list_restaurants_public": [restaurantListRow],
    "rpc:is_restaurant_open": true,
    "rpc:get_active_placements_secure": [],
    "table:favorites": async (route) => {
      const method = route.request().method();
      if (method === "GET") {
        await route.fulfill({ json: state.saved ? [{ restaurant_id: restaurant.id }] : [] });
        return;
      }
      state.writes.push(method);
      // Slow enough for a second click to land before the answer.
      await new Promise((resolve) => setTimeout(resolve, 300));
      if (failWrites) {
        await route.fulfill({ status: 500, json: { message: "boom" } });
        return;
      }
      state.saved = method === "POST";
      await route.fulfill({ status: method === "POST" ? 201 : 204, body: "" });
    },
  });
  const loaded = signedIn
    ? page.waitForResponse((r) => r.url().includes("/rest/v1/favorites"))
    : page.waitForLoadState("networkidle");
  await page.goto(path);
  await loaded;
  return state;
}

const addButton = (page: Page) => page.getByRole("button", { name: /^Mete an favori/ });
const removeButton = (page: Page) => page.getByRole("button", { name: /^Retire nan favori/ });

test.describe("Client — Favori", () => {
  for (const path of [DETAIL, "/restaurants", "/"]) {
    test(`adds, keeps after a reload, then removes (${path})`, async ({ page }) => {
      const state = await openPage(page, path);

      await addButton(page).click();
      await expect(removeButton(page)).toBeVisible();
      await expect(page).toHaveURL(new RegExp(`${path}$`));
      await expect.poll(() => state.saved).toBe(true);

      await page.reload();
      await removeButton(page).click();
      await expect(addButton(page)).toBeVisible();
      await expect.poll(() => state.saved).toBe(false);
      expect(state.writes).toEqual(["POST", "DELETE"]);
    });
  }

  test("two quick clicks add then remove, without an error", async ({ page }) => {
    const state = await openPage(page, DETAIL);

    await addButton(page).click();
    await removeButton(page).click();

    await expect.poll(() => state.writes).toEqual(["POST", "DELETE"]);
    await expect(addButton(page)).toBeVisible();
    await expect(page.getByText("Nou pa rive anrejistre favori a")).toHaveCount(0);
  });

  test("puts the heart back and says so when saving fails", async ({ page }) => {
    await openPage(page, DETAIL, { failWrites: true });

    await addButton(page).click();

    await expect(page.getByText("Nou pa rive anrejistre favori a. Eseye ankò.")).toBeVisible();
    await expect(addButton(page)).toBeVisible();
  });

  test("sends a signed-out visitor to sign in, then back here", async ({ page }) => {
    const state = await openPage(page, DETAIL, { signedIn: false });

    await addButton(page).click();

    await expect(page).toHaveURL((url) => {
      return url.pathname === "/auth" && url.searchParams.get("next") === DETAIL;
    });
    expect(state.writes).toEqual([]);
  });
});
