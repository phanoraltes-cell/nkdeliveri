import { MapPin, Search } from "lucide-react";
import { PRIMARY_CITY } from "@/lib/site-config";
import { HOME_ACTION_BRAND, HOME_INNER } from "./home-styles";

type HeroSectionProps = {
  q: string;
  onQChange: (value: string) => void;
  onSearch: (e: React.FormEvent) => void;
};

const PAYMENTS = [
  { name: "MonCash", logo: "/moncash-logo-hero.png" },
  { name: "NatCash", logo: "/natcash-logo-new.png" },
  { name: "Kach", logo: null },
];

/**
 * Home page hero: slogan and search on warm ink, the courier photo fading into
 * it. Beside the text from lg up, above it below lg, so text never sits on the
 * photo. It starts slightly under the floating header (site-header.tsx).
 *
 * The photo is the LCP image: never lazy, never faded in. WebP only, because
 * every browser that can run the Tailwind 4 stylesheet can also decode WebP.
 */
export function HeroSection({ q, onQChange, onSearch }: HeroSectionProps) {
  return (
    <section id="hero" className="relative -mt-4 overflow-hidden bg-ink-warm text-white">
      <picture>
        <source media="(min-width: 1024px)" srcSet="/hero-livreur-v2.webp" type="image/webp" />
        <img
          src="/bg-hero-v2.webp"
          alt="Livrè NK Deliveri ak yon sak manje"
          width={1024}
          height={1365}
          fetchPriority="high"
          className="h-[min(104vw,600px)] w-full object-cover object-top [mask-image:linear-gradient(#000_78%,transparent)] lg:absolute lg:inset-y-0 lg:right-0 lg:h-full lg:w-[64%] lg:object-right-top lg:[mask-image:linear-gradient(90deg,transparent,#000_42%)]"
        />
      </picture>

      <div className="page-gutter relative -mt-7 lg:mt-0">
        <div
          className={`${HOME_INNER} flex flex-col items-start pb-9 lg:min-h-[640px] lg:justify-center lg:py-16`}
        >
          <p className="inline-flex items-center gap-2 font-semibold text-brand-soft">
            <MapPin className="h-5 w-5" aria-hidden="true" />
            Livrezon nan {PRIMARY_CITY.name}
          </p>
          <h1 className="mb-5 mt-3 font-display text-[clamp(2.6rem,5.4vw,4.75rem)] font-bold leading-none tracking-[-0.04em]">
            Manje lakay,
            <br />
            livre lakay ou
          </h1>
          <p className="max-w-[40ch] text-base leading-relaxed text-white/85 lg:text-lg">
            Kòmande manje kreyòl nan restoran Gonaïves yo. N ap pote l cho devan pòt ou.
          </p>

          <form
            onSubmit={onSearch}
            role="search"
            className="my-7 flex w-full max-w-[520px] items-center gap-2.5 rounded-[16px] bg-white p-[7px] pl-4 text-ink-soft focus-within:outline-3 focus-within:outline-offset-2 focus-within:outline-brand-light"
          >
            <Search className="h-5 w-5 shrink-0" aria-hidden="true" />
            <input
              type="search"
              value={q}
              onChange={(e) => onQChange(e.target.value)}
              // list_restaurants_public only matches restaurant names, so the
              // field must not invite people to type a dish.
              placeholder="Non restoran an"
              aria-label="Chèche yon restoran pa non li"
              className="h-11 min-w-0 flex-1 bg-transparent text-base text-ink-warm outline-none placeholder:text-ink-soft focus-visible:outline-none"
            />
            <button type="submit" className={`${HOME_ACTION_BRAND} shrink-0`}>
              Chèche
            </button>
          </form>

          <ul
            aria-label="Peman disponib"
            className="flex flex-wrap items-center gap-x-5 gap-y-2.5 text-[0.9375rem] font-semibold"
          >
            {PAYMENTS.map((p) => (
              <li key={p.name} className="inline-flex items-center gap-2">
                {p.logo && (
                  <img
                    src={p.logo}
                    alt=""
                    width={28}
                    height={28}
                    className="h-7 w-7 rounded-[7px] object-cover"
                  />
                )}
                {p.name}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
