/**
 * `restaurants.cuisine` is free text typed by each owner, so the same cuisine
 * is stored as "kreyol", "Manje kreyol ", etc. Show one spelling for creole
 * food and leave every other value as typed. Null when there is nothing to show.
 */
export function cuisineLabel(cuisine: string | null | undefined): string | null {
  const text = cuisine?.trim();
  if (!text) return null;
  const plain = text
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase();
  return /^(manje )?kreyol$/.test(plain) ? "Manje kreyòl" : text;
}
