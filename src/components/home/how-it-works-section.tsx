import { Bike, House, Store } from "lucide-react";
import { HOME_HEADING, HOME_INNER } from "./home-styles";

const STEPS = [
  {
    icon: Store,
    title: "Chwazi restoran",
    desc: "Gade meni yo epi mete plat ou renmen nan panye a.",
  },
  {
    icon: Bike,
    title: "Livrè a pran wout",
    desc: "Swiv pozisyon li an tan reyèl sou kat la.",
  },
  {
    icon: House,
    title: "Manje a rive",
    desc: "Peye ak MonCash, NatCash oswa kach nan men livrè a.",
  },
];

/** Home page's 3-step explainer, drawn as one route: across on desktop, down
 * on phones. The dashed line joins each stop to the next. */
export function HowItWorksSection() {
  return (
    <section
      aria-label="Kijan li mache"
      className="page-gutter bg-teal py-[clamp(4rem,8vw,7.5rem)] text-cream"
    >
      <div className={`${HOME_INNER} flex flex-col gap-[clamp(2.5rem,5vw,4.5rem)]`}>
        <h2 className={`${HOME_HEADING} max-w-[17ch]`}>
          Swiv manje a depi nan chodyè rive lakay ou
        </h2>
        <ol className="grid lg:grid-cols-3 lg:gap-8">
          {STEPS.map((s, i) => {
            const last = i === STEPS.length - 1;
            return (
              <li
                key={s.title}
                className="relative flex items-start gap-5 pb-10 last:pb-0 lg:flex-col lg:gap-3.5 lg:pb-0"
              >
                {!last && (
                  <span
                    aria-hidden="true"
                    className="absolute bottom-2 left-[37px] top-[84px] border-l-[5px] border-dashed border-brand lg:-right-3 lg:bottom-auto lg:left-[124px] lg:top-[50px] lg:border-l-0 lg:border-t-[5px]"
                  />
                )}
                <span
                  className={`flex h-[78px] w-[78px] shrink-0 items-center justify-center rounded-full text-ink-warm lg:h-[104px] lg:w-[104px] ${last ? "bg-brand" : "bg-sun"}`}
                >
                  <s.icon
                    className="h-10 w-10 lg:h-[52px] lg:w-[52px]"
                    strokeWidth={1.8}
                    aria-hidden="true"
                  />
                </span>
                <div>
                  <h3 className="font-display text-[1.75rem] font-extrabold leading-tight tracking-[-0.02em]">
                    {s.title}
                  </h3>
                  <p className="mt-1.5 max-w-[30ch] text-lg leading-normal text-cream/85">
                    {s.desc}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
