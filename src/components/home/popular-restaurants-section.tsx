import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Heart, Star, Store } from "lucide-react";
import { formatHTG } from "@/lib/format";
import type { HomeRestaurant } from "@/components/home/home-data";
import { ImageWithFallback } from "@/components/image-with-fallback";
import { useDeliveryFee } from "@/hooks/useDeliveryFee";
import { cuisineLabel } from "./cuisine-label";
import { HOME_CARD, HOME_HEADING, HOME_INNER, HOME_SECTION } from "./home-styles";

type PopularRestaurantsSectionProps = {
  restaurants: HomeRestaurant[];
  isFavorite: (id: string) => boolean;
  onToggleFavorite: (restaurantId: string) => void;
};

/** Home page's restaurant cards, with cuisine filters built from the loaded
 * restaurants so that no filter can lead to an empty list. */
export function PopularRestaurantsSection({
  restaurants,
  isFavorite,
  onToggleFavorite,
}: PopularRestaurantsSectionProps) {
  // NKD-015: platform-wide fee (admin-set), not restaurant-set — r.delivery_fee
  // no longer reflects the real charged fee since create_order_secure stopped
  // reading it (every restaurant's own column is now permanently stale).
  const deliveryFee = useDeliveryFee();
  const [picked, setPicked] = useState<string | null>(null);

  const cuisines = [
    ...new Set(restaurants.map((r) => cuisineLabel(r.cuisine)).filter((c) => c !== null)),
  ];
  // The list refreshes in the background: drop a filter that no longer exists.
  const cuisine = picked !== null && cuisines.includes(picked) ? picked : null;
  const shown = restaurants
    .filter((r) => cuisine === null || cuisineLabel(r.cuisine) === cuisine)
    .slice(0, 6);

  return (
    <section aria-label="Restoran popilè" className={HOME_SECTION}>
      <div className={HOME_INNER}>
        <div className="mb-7 flex items-end justify-between gap-4">
          <h2 className={HOME_HEADING}>Restoran popilè</h2>
          <Link
            to="/restaurants"
            className="inline-flex shrink-0 items-center gap-2 border-b-2 border-brand pb-1 pt-2 font-semibold hover:text-brand-deep"
          >
            Wè tout <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </Link>
        </div>

        {cuisines.length > 1 && (
          <div
            role="group"
            aria-label="Filtre pa kuizin"
            className="page-bleed mb-5 flex gap-2 overflow-x-auto py-1 [scrollbar-width:none]"
          >
            {[null, ...cuisines].map((c) => (
              <button
                key={c ?? "all"}
                type="button"
                aria-pressed={cuisine === c}
                onClick={() => setPicked(c)}
                className={`min-h-11 shrink-0 cursor-pointer whitespace-nowrap rounded-[12px] border px-4 text-sm font-semibold transition-colors ${
                  cuisine === c
                    ? "border-ink-warm bg-ink-warm text-white"
                    : "border-border bg-white hover:bg-brand-soft/40"
                }`}
              >
                {c ?? "Tout"}
              </button>
            ))}
          </div>
        )}

        {shown.length === 0 && (
          <p className="text-ink-warm/75">Pa gen restoran disponib kounye a.</p>
        )}

        <div
          className={`grid gap-4 md:grid-cols-2 lg:gap-6 ${restaurants.length > 2 ? "lg:grid-cols-3" : ""}`}
        >
          {shown.map((r) => {
            const rating = Number(r.rating);
            const favorite = isFavorite(r.id);
            const details = [
              cuisineLabel(r.cuisine),
              r.avg_prep_time ? `${r.avg_prep_time} min` : null,
              deliveryFee.data != null ? `Livrezon ${formatHTG(deliveryFee.data)}` : null,
            ].filter(Boolean);

            return (
              <article key={r.id} className={HOME_CARD}>
                <div className="aspect-[16/10] overflow-hidden">
                  <ImageWithFallback
                    src={r.cover_url || r.logo_url}
                    alt=""
                    icon={Store}
                    loading="lazy"
                    width={640}
                    height={400}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex items-start justify-between gap-3 p-4">
                  <div className="min-w-0">
                    <h3 className="font-display text-lg font-bold leading-tight tracking-[-0.01em]">
                      {/* The link covers the whole card; the heart sits above it. */}
                      <Link
                        to="/restaurants/$slug"
                        params={{ slug: r.slug }}
                        className="after:absolute after:inset-0 after:rounded-[18px] focus-visible:outline-none focus-visible:after:outline-3 focus-visible:after:-outline-offset-3 focus-visible:after:outline-brand"
                      >
                        {r.name}
                      </Link>
                    </h3>
                    <p className="mt-1 text-sm text-ink-warm/75">{details.join(" · ")}</p>
                  </div>
                  {/* 0 vle di "poko gen avi", se pa yon move nòt. */}
                  {rating > 0 && (
                    <span className="inline-flex items-center gap-1 text-[0.9375rem] font-semibold">
                      <Star className="h-4 w-4 fill-brand text-brand" aria-hidden="true" />
                      <span className="sr-only">Nòt </span>
                      {rating.toFixed(1)}
                    </span>
                  )}
                </div>
                <button
                  type="button"
                  aria-label={`${favorite ? "Retire nan favori" : "Mete an favori"}: ${r.name}`}
                  aria-pressed={favorite}
                  onClick={() => onToggleFavorite(r.id)}
                  className="absolute right-3 top-3 flex h-11 w-11 cursor-pointer items-center justify-center rounded-[12px] bg-white transition-colors hover:bg-brand-soft"
                >
                  <Heart
                    className={`h-5 w-5 ${favorite ? "fill-brand text-brand-deep" : ""}`}
                    aria-hidden="true"
                  />
                </button>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
