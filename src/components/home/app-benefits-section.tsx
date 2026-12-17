import { Bike, MessageSquare, ShieldCheck, Store } from "lucide-react";
import { HOME_HEADING, HOME_INNER, HOME_SECTION } from "./home-styles";

const BENEFITS = [
  { icon: Store, title: "Plis chwa", desc: "Plizyè restoran ak plat nan yon sèl kote." },
  { icon: Bike, title: "Livrezon swivi", desc: "Ou wè kote livrè a ye an tan reyèl." },
  { icon: ShieldCheck, title: "Peman fasil", desc: "MonCash, NatCash oswa lajan kach." },
  { icon: MessageSquare, title: "Sipò", desc: "Ekri nou lè w gen yon pwoblèm ak kòmand ou." },
];

/** Home page's web-app pitch, the phone mock-up standing on the panel's edge. */
export function AppBenefitsSection() {
  return (
    <section aria-label="Aplikasyon web la" className={HOME_SECTION}>
      <div
        className={`${HOME_INNER} grid grid-cols-1 overflow-hidden rounded-[24px] bg-brand-soft lg:grid-cols-[1.25fr_1fr]`}
      >
        <div className="p-[clamp(2rem,5vw,4.5rem)]">
          <h2 className={HOME_HEADING}>Tout sa w bezwen, nan yon sèl aplikasyon web</h2>
          <ul className="mt-9 grid grid-cols-2 gap-x-5 gap-y-7 lg:gap-x-8">
            {BENEFITS.map((b) => (
              <li key={b.title}>
                <b.icon className="mb-2.5 h-[26px] w-[26px]" strokeWidth={1.8} aria-hidden="true" />
                <h3 className="font-display text-lg font-bold leading-tight tracking-[-0.01em]">
                  {b.title}
                </h3>
                <p className="mt-1 text-[0.9375rem] leading-normal text-ink-warm/85">{b.desc}</p>
              </li>
            ))}
          </ul>
        </div>
        {/* Excluded from the precache (vite.config.ts): new content needs a new name. */}
        <img
          src="/app-mockup-v4.webp"
          alt="Aplikasyon NK Deliveri sou yon telefòn"
          width={348}
          height={718}
          loading="lazy"
          className="mx-auto h-[380px] w-[260px] self-end object-cover object-top lg:mt-13 lg:h-[500px] lg:w-[310px]"
        />
      </div>
    </section>
  );
}
