import { Plus, UtensilsCrossed } from "lucide-react";
import { toast } from "sonner";
import { formatHTG } from "@/lib/format";
import type { CartItem } from "@/hooks/useCart";
import type { HomeProduct } from "@/components/home/home-data";
import { ImageWithFallback } from "@/components/image-with-fallback";
import { HOME_INNER } from "./home-styles";

type PopularDishesSectionProps = {
  products: HomeProduct[];
  /** "all", or the dish type picked in KategoriPlaSection. */
  dishType: string;
  onShowAll: () => void;
  add: (item: Omit<CartItem, "qty">) => "replaced" | "added";
};

/** Home page's orderable dishes, as rows with add-to-cart. Continues the sand
 * band opened by PopularRestaurantsSection just above it. */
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
    <section
      id="plat-popile"
      aria-label="Plat disponib"
      className="page-gutter scroll-mt-20 bg-sand lg:scroll-mt-24 pb-[clamp(3.5rem,7vw,6.5rem)] pt-16"
    >
      <div className={`${HOME_INNER} flex flex-col gap-7`}>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="text-balance font-display text-[clamp(1.625rem,2.6vw,2.25rem)] font-extrabold leading-tight tracking-[-0.025em] text-ink-warm">
            Plat ou ka kòmande kounye a
          </h2>
          {dishType !== "all" && (
            <button
              type="button"
              onClick={onShowAll}
              className="min-h-11 cursor-pointer text-lg font-bold text-ink-warm underline underline-offset-4 hover:text-teal"
            >
              Wè tout plat yo
            </button>
          )}
        </div>

        {filtered.length === 0 && (
          <p role="status" className="text-lg text-ink-warm/80">
            {dishType === "all"
              ? "Pa gen plat disponib kounye a."
              : "Pa gen plat nan kategori sa a kounye a."}
          </p>
        )}

        <div className="grid gap-x-8 gap-y-5 md:grid-cols-2">
          {filtered.slice(0, 8).map((p) => (
            <article key={p.id} className="flex items-center gap-5 rounded-[22px] bg-white p-3.5">
              <ImageWithFallback
                src={p.image_url}
                alt=""
                icon={UtensilsCrossed}
                loading="lazy"
                width={280}
                height={280}
                className="aspect-square w-[clamp(92px,11vw,140px)] shrink-0 rounded-[14px] object-cover"
              />
              <div className="min-w-0 flex-1">
                <h3 className="line-clamp-2 text-xl font-bold leading-tight text-ink-warm">
                  {p.name}
                </h3>
                <p className="mb-2.5 mt-1 truncate text-ink-warm/75">{p.restaurants?.name}</p>
                <p className="font-display text-2xl font-extrabold leading-none text-ink-warm">
                  {formatHTG(Number(p.price))}
                </p>
              </div>
              <button
                type="button"
                aria-label={`Ajoute ${p.name} nan panye`}
                onClick={() => addToCart(p)}
                className="mr-1.5 flex h-13 w-13 shrink-0 cursor-pointer items-center justify-center rounded-[14px] bg-brand text-ink-warm transition-colors hover:bg-sun"
              >
                <Plus className="h-6 w-6" strokeWidth={2.6} aria-hidden="true" />
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
