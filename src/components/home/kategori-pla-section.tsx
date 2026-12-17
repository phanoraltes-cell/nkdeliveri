import { KATEGORI_PLA } from "./kategori-pla-section.data";
import { HOME_HEADING, HOME_INNER } from "./home-styles";

type KategoriPlaSectionProps = {
  /** Always called on click — with the matched `dish_type`, or "all" as
   * an honest neutral fallback for the categories that don't have a real
   * match yet, rather than leaving a stale/unrelated filter active. */
  onCategoryClick: (dishType: string) => void;
};

/** Home page's dish categories: round plates, a swipe rail on phones and a
 * 5-column grid from lg up. */
export function KategoriPlaSection({ onCategoryClick }: KategoriPlaSectionProps) {
  return (
    <section
      aria-label="Kategori Pla"
      className="page-gutter text-ink-warm py-[clamp(4rem,8vw,7.5rem)]"
    >
      <div className={`${HOME_INNER} flex flex-col gap-[clamp(2rem,4vw,3.5rem)]`}>
        <h2 className={HOME_HEADING}>Kisa ou anvi manje jodi a?</h2>

        <div className="page-bleed -my-2 flex snap-x gap-[18px] overflow-x-auto py-2 [scrollbar-width:none] lg:mx-0 lg:grid lg:grid-cols-5 lg:gap-x-7 lg:gap-y-11 lg:overflow-visible lg:px-0">
          {KATEGORI_PLA.map((k, i) => (
            <button
              key={k.key}
              type="button"
              onClick={() => onCategoryClick(k.dishType ?? "all")}
              className="group flex w-[148px] shrink-0 cursor-pointer snap-start flex-col items-center gap-3.5 rounded-2xl text-center lg:w-auto"
            >
              <span className="block aspect-square w-full overflow-hidden rounded-full">
                <img
                  src={k.image}
                  alt=""
                  loading={i < 3 ? "eager" : "lazy"}
                  width={440}
                  height={440}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </span>
              <span className="text-balance text-lg font-bold leading-tight">{k.name}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
