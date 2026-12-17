import { Bike, ShieldCheck, Store, UtensilsCrossed } from "lucide-react";
import { HOME_INNER } from "./home-styles";

// No counts or delivery-time promises here: nothing on the page can back them.
const FACTS = [
  { icon: Store, label: "Restoran lokal" },
  { icon: UtensilsCrossed, label: "Manje kreyòl" },
  { icon: Bike, label: "Swiv livrè a an dirèk" },
  { icon: ShieldCheck, label: "Peman an sekirite" },
];

/** Home page's strip of four service facts, closing the hero. */
export function ServiceFactsSection() {
  return (
    <section
      aria-label="Sèvis nou"
      className="page-gutter border-b border-border bg-white text-ink-warm"
    >
      <ul className={`${HOME_INNER} grid grid-cols-2 py-2.5 lg:grid-cols-4 lg:py-2`}>
        {FACTS.map((f) => (
          <li
            key={f.label}
            className="flex items-center gap-3 py-3 pr-2 text-sm font-semibold lg:py-4 lg:text-[0.9375rem]"
          >
            <f.icon className="h-6 w-6 shrink-0 text-brand-deep" aria-hidden="true" />
            {f.label}
          </li>
        ))}
      </ul>
    </section>
  );
}
