import { useRef } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { KATEGORI_PLA } from "./kategori-pla-section.data";
import { HOME_HEADING, HOME_INNER, HOME_SECTION } from "./home-styles";

type KategoriPlaSectionProps = {
  /** Always called on click — with the matched `dish_type`, or "all" as
   * an honest neutral fallback for the categories that don't have a real
   * match yet, rather than leaving a stale/unrelated filter active. */
  onCategoryClick: (dishType: string) => void;
};

const ARROW =
  "flex h-11 w-11 cursor-pointer items-center justify-center rounded-[12px] border border-border bg-white transition-colors hover:bg-brand-soft/40";

/** Home page's dish categories: a swipeable photo rail, with arrows from lg up. */
export function KategoriPlaSection({ onCategoryClick }: KategoriPlaSectionProps) {
  const railRef = useRef<HTMLDivElement>(null);

  function scrollRail(direction: 1 | -1) {
    const rail = railRef.current;
    rail?.scrollBy({ left: direction * rail.clientWidth * 0.6 });
  }

  return (
    <section aria-label="Kategori Pla" className={HOME_SECTION}>
      <div className={HOME_INNER}>
        <div className="mb-7 flex items-end justify-between gap-5">
          <div>
            <h2 className={HOME_HEADING}>Kategori pla</h2>
            <p className="mt-2 text-ink-warm/75">Dekouvri gou peyi a, yon plat alafwa.</p>
          </div>
          <div className="hidden gap-2 lg:flex">
            <button
              type="button"
              aria-label="Wè sa ki anvan yo"
              onClick={() => scrollRail(-1)}
              className={ARROW}
            >
              <ArrowLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              aria-label="Wè sa ki apre yo"
              onClick={() => scrollRail(1)}
              className={ARROW}
            >
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div
          ref={railRef}
          className="page-bleed flex snap-x gap-3 overflow-x-auto py-1 motion-safe:scroll-smooth [scrollbar-width:none] lg:mx-0 lg:scroll-pl-0 lg:gap-5 lg:px-0"
        >
          {KATEGORI_PLA.map((k, i) => (
            <button
              key={k.key}
              type="button"
              onClick={() => onCategoryClick(k.dishType ?? "all")}
              className="group relative aspect-[4/5] w-[44%] max-w-[240px] shrink-0 cursor-pointer snap-start overflow-hidden rounded-[18px] text-left text-white focus-visible:outline-3 focus-visible:-outline-offset-3 focus-visible:outline-brand lg:w-[calc((100%-5rem)/5)]"
            >
              <img
                src={k.image}
                alt=""
                loading={i < 3 ? "eager" : "lazy"}
                width={440}
                height={550}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-3/5 bg-gradient-to-t from-ink-warm/90 to-transparent"
              />
              <span className="absolute inset-x-4 bottom-4 font-display text-lg font-bold leading-tight tracking-[-0.01em]">
                {k.name}
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
