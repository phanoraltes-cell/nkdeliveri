import { useActivePartners } from "@/hooks/useActivePartners";
import { HOME_INNER, HOME_SECTION } from "./home-styles";

/** Home page's official partners line, between the newsletter and the footer.
 * Renders nothing when no partner is active. */
export function PartnersSection() {
  const partners = useActivePartners();
  if (!partners.data?.length) return null;

  return (
    <section aria-label="Patnè Ofisyèl" className={HOME_SECTION}>
      <div className={`${HOME_INNER} flex flex-wrap items-center gap-x-8 gap-y-4`}>
        <h2 className="font-display text-lg font-bold">Patnè ofisyèl</h2>
        <ul className="flex flex-wrap items-center gap-x-8 gap-y-4">
          {partners.data.map((p) => {
            const content = (
              <>
                <img
                  src={p.logo_url}
                  alt=""
                  width={48}
                  height={48}
                  loading="lazy"
                  className="h-12 w-12 rounded-[12px] border border-border bg-white object-contain p-1"
                />
                {p.name}
              </>
            );
            const layout = "inline-flex items-center gap-3 font-semibold";
            return (
              <li key={p.id}>
                {p.link_url ? (
                  <a
                    href={p.link_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${layout} hover:underline`}
                  >
                    {content}
                  </a>
                ) : (
                  <span className={layout}>{content}</span>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
