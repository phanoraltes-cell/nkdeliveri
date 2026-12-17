import { Search } from "lucide-react";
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
 * Home page hero: teal field with the slogan and search, yellow wall with the
 * courier. Below lg the courier stands under the text instead of beside it.
 *
 * The courier is a transparent cut-out, so the two colours are plain CSS. It
 * is the LCP image: never lazy, never faded in. WebP only, because every
 * browser that can run the Tailwind 4 stylesheet can also decode WebP.
 */
export function HeroSection({ q, onQChange, onSearch }: HeroSectionProps) {
  return (
    <section id="hero" className="relative overflow-hidden bg-teal text-cream">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-[330px] bg-sun lg:inset-y-0 lg:left-auto lg:h-auto lg:w-[38%]"
      />

      <div className="page-gutter relative z-10">
        <div
          className={`${HOME_INNER} flex flex-col items-start gap-7 py-[clamp(2.75rem,7vw,6.25rem)]`}
        >
          <h1 className="font-display text-[clamp(2.875rem,8.6vw,8rem)] font-extrabold leading-[0.92] tracking-[-0.045em]">
            Manje lakay,
            <br />
            livre lakay ou
          </h1>
          <p className="max-w-[34ch] text-[clamp(1.125rem,1.6vw,1.375rem)] leading-normal">
            Kòmande nan restoran Gonaïves yo. N ap pote manje kreyòl la cho devan pòt ou.
          </p>

          <form
            onSubmit={onSearch}
            role="search"
            className="flex w-full max-w-[500px] items-center gap-3 rounded-[20px] bg-white p-2 pl-5 text-ink-warm focus-within:outline-3 focus-within:outline-offset-3 focus-within:outline-brand xl:max-w-[560px]"
          >
            <Search className="hidden h-6 w-6 shrink-0 sm:block" aria-hidden="true" />
            <input
              type="search"
              value={q}
              onChange={(e) => onQChange(e.target.value)}
              // list_restaurants_public only matches restaurant names, so the
              // field must not invite people to type a dish.
              placeholder="Non restoran an"
              aria-label="Chèche yon restoran pa non li"
              className="h-13 min-w-0 flex-1 bg-transparent text-lg font-medium outline-none placeholder:text-ink-soft focus-visible:outline-none"
            />
            <button type="submit" className={`${HOME_ACTION_BRAND} shrink-0`}>
              Chèche
            </button>
          </form>

          <ul
            aria-label="Peman disponib"
            className="flex flex-wrap items-center gap-x-5 gap-y-3 text-[1.0625rem] font-semibold"
          >
            {PAYMENTS.map((p) => (
              <li key={p.name} className="inline-flex items-center gap-2.5">
                {p.logo && (
                  <img
                    src={p.logo}
                    alt=""
                    width={34}
                    height={34}
                    className="h-[34px] w-[34px] rounded-[8px] object-cover"
                  />
                )}
                {p.name}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <img
        src="/livre-nk-1024.webp"
        srcSet="/livre-nk-640.webp 640w, /livre-nk-1024.webp 1024w"
        sizes="(min-width: 1024px) 560px, min(100vw, 460px)"
        alt="Livrè NK Deliveri k ap lonje yon sak manje"
        width={1024}
        height={1365}
        fetchPriority="high"
        className="relative -mt-10 ml-auto block h-auto w-full max-w-[460px] lg:absolute lg:bottom-0 lg:right-0 lg:mt-0 lg:h-[min(96%,780px)] lg:w-auto lg:max-w-none"
      />
    </section>
  );
}
