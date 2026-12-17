import { Plus, UtensilsCrossed } from "lucide-react";
import { toast } from "sonner";
import { formatHTG } from "@/lib/format";
import type { CartItem } from "@/hooks/useCart";
import type { HomeProduct } from "@/components/home/home-data";
import { ImageWithFallback } from "@/components/image-with-fallback";
import {
  HOME_ACTION_BRAND,
  HOME_CARD,
  HOME_HEADING,
  HOME_INNER,
  HOME_SECTION,
} from "./home-styles";

type PopularDishesSectionProps = {
  products: HomeProduct[];
  /** "all", or the dish type picked in KategoriPlaSection. */
  dishType: string;
  onShowAll: () => void;
  add: (item: Omit<CartItem, "qty">) => "replaced" | "added";
};

/** Home page's orderable dishes, as a card grid with add-to-cart. */
export function PopularDishesSection({
  products,
  dishType,
  onShowAll,
  add,
}: PopularDishesSectionProps) {
  const filtered = products.filter((p) => dishType === "all" || p.dish_type === dishType);

  function addToCart(p: HomeProduct) {
    const res = add({
      productId: p.id,
      restaurantId: p.restaurant_id,
      restaurantName: p.restaurants?.name ?? "",
      name: p.name,
      price: Number(p.price),
      imageUrl: p.image_url,
    });
    if (res === "replaced") toast.info("Panye w a ranplase — restoran diferan");
    else toast.success(`${p.name} ajoute nan panye`);
  }

  return (
    <section id="plat-popile" aria-label="Plat popilè" className={`${HOME_SECTION} scroll-mt-10`}>
      <div className={HOME_INNER}>
        <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className={HOME_HEADING}>Plat popilè</h2>
            <p className="mt-2 text-ink-warm/75">
              Chwazi yon plat epi ajoute l dirèkteman nan panye w.
            </p>
          </div>
          {dishType !== "all" && (
            <button
              type="button"
              onClick={onShowAll}
              className="min-h-11 cursor-pointer font-semibold underline decoration-brand decoration-2 underline-offset-8 hover:text-brand-deep"
            >
              Wè tout plat yo
            </button>
          )}
        </div>

        {filtered.length === 0 && (
          <p role="status" className="text-ink-warm/75">
            {dishType === "all"
              ? "Pa gen plat disponib kounye a."
              : "Pa gen plat nan kategori sa a kounye a."}
          </p>
        )}

        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-5">
          {filtered.slice(0, 8).map((p) => (
            <article key={p.id} className={HOME_CARD}>
              <div className="aspect-[4/3] overflow-hidden">
                <ImageWithFallback
                  src={p.image_url}
                  alt=""
                  icon={UtensilsCrossed}
                  loading="lazy"
                  width={560}
                  height={420}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col justify-between gap-3 p-3 sm:flex-row sm:items-end sm:p-4">
                <div className="min-w-0">
                  <h3 className="line-clamp-2 font-display text-[1.0625rem] font-bold leading-tight tracking-[-0.01em]">
                    {p.name}
                  </h3>
                  <p className="mt-1 truncate text-sm text-ink-warm/75">{p.restaurants?.name}</p>
                  <p className="mt-3 font-display text-lg font-bold leading-none">
                    {formatHTG(Number(p.price))}
                  </p>
                </div>
                <button
                  type="button"
                  aria-label={`Ajoute ${p.name} nan panye`}
                  onClick={() => addToCart(p)}
                  className={`${HOME_ACTION_BRAND} shrink-0 sm:w-11 sm:px-0`}
                >
                  <Plus className="h-5 w-5" strokeWidth={2.4} aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
