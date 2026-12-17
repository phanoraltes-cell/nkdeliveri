import { Link } from "@tanstack/react-router";
import { ArrowRight, Heart, Star, Store } from "lucide-react";
import { formatHTG } from "@/lib/format";
import type { HomeRestaurant } from "@/components/home/home-data";
import { ImageWithFallback } from "@/components/image-with-fallback";
import { useDeliveryFee } from "@/hooks/useDeliveryFee";
import { cuisineLabel } from "./cuisine-label";
import { HOME_ACTION_INK, HOME_HEADING, HOME_INNER } from "./home-styles";

type PopularRestaurantsSectionProps = {
  restaurants: HomeRestaurant[];
  isFavorite: (id: string) => boolean;
  onToggleFavorite: (restaurantId: string) => void;
};

/** Home page's restaurant cards. Two wide columns while the list is short, so
 * a couple of restaurants still fill the row; three once there are enough. */
export function PopularRestaurantsSection({
  restaurants,
  isFavorite,
  onToggleFavorite,
}: PopularRestaurantsSectionProps) {
  // NKD-015: platform-wide fee (admin-set), not restaurant-set — r.delivery_fee
  // no longer reflects the real charged fee since create_order_secure stopped
  // reading it (every restaurant's own column is now permanently stale).
  const deliveryFee = useDeliveryFee();
  const shown = restaurants.slice(0, 6);

  return (
    <section
      aria-label="Restoran"
      className="page-gutter bg-sand text-ink-warm pt-[clamp(3.5rem,7vw,6.5rem)]"
    >
      <div className={`${HOME_INNER} flex flex-col gap-[clamp(1.75rem,3.4vw,3rem)]`}>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className={HOME_HEADING}>Restoran ki sou NK</h2>
          <Link
            to="/restaurants"
            className="py-2.5 text-lg font-bold text-ink-warm underline underline-offset-4 hover:text-teal"
          >
            Wè tout restoran yo
          </Link>
        </div>

        {shown.length === 0 && (
          <p className="text-lg text-ink-warm/80">Pa gen restoran disponib kounye a.</p>
        )}

        <div
          className={`grid gap-x-8 gap-y-11 md:grid-cols-2 ${shown.length > 2 ? "lg:grid-cols-3" : ""}`}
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
              <article key={r.id} className="relative flex flex-col gap-5">
                <ImageWithFallback
                  src={r.cover_url || r.logo_url}
                  alt=""
                  icon={Store}
                  loading="lazy"
                  width={640}
                  height={400}
                  className="aspect-[16/10] w-full rounded-3xl object-cover"
                />
                <button
                  type="button"
                  aria-label={`${favorite ? "Retire nan favori" : "Mete an favori"}: ${r.name}`}
                  aria-pressed={favorite}
                  onClick={() => onToggleFavorite(r.id)}
                  className="absolute right-4 top-4 flex h-12 w-12 items-center justify-center rounded-[14px] bg-cream text-ink-warm transition-colors hover:bg-sun"
                >
                  <Heart
                    className={`h-5 w-5 ${favorite ? "fill-brand text-brand-deep" : ""}`}
                    aria-hidden="true"
                  />
                </button>
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="min-w-0">
                    <h3 className="flex flex-wrap items-center gap-x-3 font-display text-[2rem] font-extrabold leading-tight tracking-[-0.02em] text-ink-warm">
                      {r.name}
                      {/* 0 vle di "poko gen avi", se pa yon move nòt. */}
                      {rating > 0 && (
                        <span className="inline-flex items-center gap-1 font-sans text-lg font-bold tracking-normal">
                          <Star className="h-4 w-4 fill-current" aria-hidden="true" />
                          <span className="sr-only">Nòt </span>
                          {rating.toFixed(1)}
                        </span>
                      )}
                    </h3>
                    <p className="mt-1 text-[1.0625rem] text-ink-warm/75">{details.join(" · ")}</p>
                  </div>
                  <Link
                    to="/restaurants/$slug"
                    params={{ slug: r.slug }}
                    aria-label={`Wè meni ${r.name}`}
                    className={HOME_ACTION_INK}
                  >
                    Wè meni an <ArrowRight className="h-5 w-5" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
