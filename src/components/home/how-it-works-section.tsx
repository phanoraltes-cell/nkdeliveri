import { Bike, Store, UtensilsCrossed } from "lucide-react";
import { HOME_HEADING, HOME_INNER, HOME_SECTION } from "./home-styles";

const STEPS = [
  { icon: Store, title: "Chwazi restoran", desc: "Gade meni restoran patnè nou yo." },
  {
    icon: UtensilsCrossed,
    title: "Fè kòmand ou",
    desc: "Mete plat ou renmen nan panye a epi chwazi kijan w ap peye.",
  },
  { icon: Bike, title: "N ap livre w", desc: "Swiv livrè a sou kat la jiskaske l rive." },
];

/** Home page's 3-step explainer: columns on desktop, rows on phones. */
export function HowItWorksSection() {
  return (
    <section aria-label="Kijan li mache" className={HOME_SECTION}>
      <div className={`${HOME_INNER} grid gap-7 lg:grid-cols-[1fr_2fr] lg:gap-14`}>
        <div>
          <h2 className={HOME_HEADING}>Kijan li mache</h2>
          <p className="mt-2 text-ink-warm/75">Twa etap pou resevwa manje ou.</p>
        </div>
        <ol className="grid lg:grid-cols-3 lg:gap-7">
          {STEPS.map((s) => (
            <li
              key={s.title}
              className="flex gap-4 border-t border-border py-5 lg:flex-col lg:gap-7 lg:border-t-2 lg:border-ink-warm lg:pb-0"
            >
              <s.icon
                className="h-[30px] w-[30px] shrink-0 text-brand-deep"
                strokeWidth={1.8}
                aria-hidden="true"
              />
              <div>
                <h3 className="font-display text-lg font-bold leading-tight tracking-[-0.01em]">
                  {s.title}
                </h3>
                <p className="mt-1.5 text-[0.9375rem] leading-normal text-ink-warm/75">{s.desc}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
