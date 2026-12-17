import { Link } from "@tanstack/react-router";
import { Facebook, Instagram } from "lucide-react";
import {
  CONTACT_EMAIL,
  PRIMARY_CITY,
  SOCIAL_LINKS,
  WHATSAPP_LINK,
  WHATSAPP_NUMBER_DISPLAY,
} from "@/lib/site-config";

// lucide-react has no TikTok mark (it only ships Feather's original small
// social set — Facebook/Instagram/Twitter/Linkedin/Youtube, confirmed by
// checking its exports) — hand-rolled here rather than pulling in a whole
// brand-icon package (react-icons/simple-icons) for one glyph, matching
// Faz 9's dependency-conscious posture. `currentColor` fill so it inherits
// the same color treatment as the two lucide icons next to it.
function TiktokIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M16.6 5.82c-.7-.77-1.09-1.77-1.09-2.82h-3.02v13.44c0 1.5-1.22 2.72-2.72 2.72a2.72 2.72 0 0 1 0-5.44c.28 0 .55.04.8.12V10.7a5.6 5.6 0 0 0-.8-.06A5.76 5.76 0 0 0 4 16.4a5.76 5.76 0 0 0 5.77 5.76 5.76 5.76 0 0 0 5.76-5.76V9.01a8.7 8.7 0 0 0 5.09 1.63V7.63a5.83 5.83 0 0 1-4.02-1.81z" />
    </svg>
  );
}

const SOCIAL_ICONS = { facebook: Facebook, instagram: Instagram, tiktok: TiktokIcon } as const;

const LINK_GROUPS = [
  {
    title: "NK Deliveri",
    links: [
      { to: "/restaurants", label: "Restoran" },
      { to: "/orders", label: "Kòmand mwen" },
      { to: "/about", label: "Apwopo" },
      { to: "/contact", label: "Kontak" },
    ],
  },
  {
    // Toude mennen nan menm paj enskripsyon an: se la moun nan chwazi ki tip
    // kont li vle kreye.
    title: "Pou patnè",
    links: [
      { to: "/auth/register", label: "Vin restoran patnè" },
      { to: "/auth/register", label: "Vin livrè" },
    ],
  },
  {
    title: "Èd",
    links: [
      { to: "/faq", label: "FAQ" },
      { to: "/terms", label: "Kondisyon itilizasyon" },
      { to: "/privacy", label: "Konfidansyalite" },
    ],
  },
] as const;

const PAYMENTS = [
  { name: "MonCash", src: "/moncash-logo-hero.png" },
  { name: "NatCash", src: "/natcash-logo-new.png" },
  { name: "Kat Kredi", src: "/katkredi.png" },
];

const LINK_CLASS =
  "inline-flex min-h-10 w-fit items-center gap-2 text-cream/85 underline-offset-4 hover:text-cream hover:underline";

/** Site-wide footer. `flush` drops the top margin, for pages whose last
 * section already shares the footer's background (the home page). */
export function SiteFooter({ flush = false }: { flush?: boolean }) {
  return (
    <footer className={`page-gutter bg-ink-warm pb-9 pt-14 text-cream ${flush ? "" : "mt-16"}`}>
      <div className="mx-auto flex max-w-[1280px] flex-col gap-12">
        <div className="grid grid-cols-2 gap-x-7 gap-y-9 lg:grid-cols-4">
          {LINK_GROUPS.map((g) => (
            <nav key={g.title} aria-label={g.title} className="flex flex-col">
              <span className="mb-2 text-[1.0625rem] font-bold">{g.title}</span>
              {g.links.map((l) => (
                <Link key={l.label} to={l.to} className={LINK_CLASS}>
                  {l.label}
                </Link>
              ))}
            </nav>
          ))}

          <div className="col-span-2 flex flex-col lg:col-span-1">
            <span className="mb-2 text-[1.0625rem] font-bold">Kontakte nou</span>
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className={LINK_CLASS}
            >
              WhatsApp {WHATSAPP_NUMBER_DISPLAY}
            </a>
            <a href={`mailto:${CONTACT_EMAIL}`} className={LINK_CLASS}>
              {CONTACT_EMAIL}
            </a>
            <span className="inline-flex min-h-10 items-center text-cream/85">
              {PRIMARY_CITY.name}, {PRIMARY_CITY.countryName}
            </span>
            <div className="mt-2 flex gap-2.5">
              {SOCIAL_LINKS.map((s) => {
                const Icon = SOCIAL_ICONS[s.icon];
                // No account URL yet (site-config.ts): an inert, dimmed icon
                // instead of a link to nowhere. It becomes a link as soon as
                // `url` is filled in.
                return s.url ? (
                  <a
                    key={s.label}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="flex h-11 w-11 items-center justify-center rounded-[14px] bg-cream/10 transition-colors hover:bg-cream/20"
                  >
                    <Icon className="h-5 w-5" />
                  </a>
                ) : (
                  <span
                    key={s.label}
                    aria-hidden="true"
                    title={`${s.label} — byento`}
                    className="flex h-11 w-11 items-center justify-center rounded-[14px] bg-cream/5 text-cream/40"
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                );
              })}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-4 text-[0.9375rem] text-cream/75">
          <span>© {new Date().getFullYear()} NK Deliveri. Tout dwa rezève.</span>
          <ul aria-label="Peman disponib" className="flex items-center gap-2.5">
            {PAYMENTS.map((p) => (
              <li key={p.name}>
                <img
                  src={p.src}
                  alt={p.name}
                  width={36}
                  height={36}
                  loading="lazy"
                  className="h-9 w-9 rounded-[8px] object-cover"
                />
              </li>
            ))}
            <li className="font-semibold text-cream">Kach</li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
