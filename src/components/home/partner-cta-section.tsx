import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { HOME_ACTION_INK } from "./home-styles";

// `scooter-v2.jpg` is excluded from the precache (vite.config.ts), so only the
// 30-day CacheFirst rule in src/sw.ts holds it: new content needs a new name.
const OFFERS = [
  {
    title: "Ou gen yon restoran?",
    desc: "Mete meni ou sou NK Deliveri, resevwa kòmand yo epi jwenn plis kliyan nan Gonaïves.",
    action: "Enskri restoran ou",
    img: { src: "/chef.jpg", alt: "Chèf restoran ak yon tablèt", width: 1024, height: 768 },
    position: "object-[50%_18%]",
    field: "bg-brand",
  },
  {
    title: "Ou vle livre?",
    desc: "Pran livrezon ki pre w, swiv wout la ak GPS epi wè konbyen ou touche.",
    action: "Vin livrè",
    img: { src: "/scooter-v2.jpg", alt: "Moto livrezon NK Deliveri", width: 1120, height: 840 },
    position: "object-[50%_62%]",
    field: "bg-sun",
  },
];

/** Home page's two sign-up invitations, for restaurants and for couriers. */
export function PartnerCtaSection() {
  return (
    <section aria-label="Pou patnè" className="grid text-ink-warm md:grid-cols-2">
      {OFFERS.map((o) => (
        <article key={o.title} className={`flex flex-col ${o.field}`}>
          <img
            {...o.img}
            loading="lazy"
            className={`h-[clamp(260px,30vw,430px)] w-full object-cover ${o.position}`}
          />
          <div className="page-gutter flex flex-1 flex-col items-start gap-[18px] pb-[clamp(2.5rem,5vw,4.5rem)] pt-[clamp(2rem,4vw,3.5rem)]">
            <h2 className="text-balance font-display text-[clamp(2.125rem,4vw,3.5rem)] font-extrabold leading-none tracking-[-0.035em]">
              {o.title}
            </h2>
            <p className="max-w-[38ch] text-[1.1875rem] leading-normal">{o.desc}</p>
            <Link to="/auth/register" className={`${HOME_ACTION_INK} mt-auto`}>
              {o.action} <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </Link>
          </div>
        </article>
      ))}
    </section>
  );
}
