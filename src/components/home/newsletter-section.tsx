import { useState } from "react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import {
  HOME_ACTION_INK,
  HOME_BANNER,
  HOME_HEADING,
  HOME_INNER,
  HOME_SECTION,
} from "./home-styles";

/** Home page's newsletter signup banner, with its own subscribe-form state and Supabase insert. */
export function NewsletterSection() {
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [subscribing, setSubscribing] = useState(false);
  // F-04 (docs/archive/audits/FRONTEND_GLOBAL_AUDIT.md §25) — was toast-only.
  const [formError, setFormError] = useState<string | null>(null);

  async function subscribeNewsletter(e: React.FormEvent) {
    e.preventDefault();
    setSubscribing(true);
    setFormError(null);
    try {
      const { error } = await supabase.rpc("subscribe_newsletter_secure", {
        _email: newsletterEmail.trim().toLowerCase(),
      });
      if (error?.code === "42901") {
        // Rate limited: keep the address so the visitor can retry later.
        setFormError(error.message);
        toast.error(error.message);
        return;
      }
      if (error && error.code !== "23505") throw error;
      if (error) toast.info("Ou deja enskri!");
      else toast.success("Mèsi! Ou enskri.");
      setNewsletterEmail("");
    } catch (err) {
      const message = err instanceof Error ? err.message : "Erè pandan enskripsyon an";
      setFormError(message);
      toast.error(message);
    } finally {
      setSubscribing(false);
    }
  }

  return (
    <section aria-label="Resevwa pwomosyon yo" className={HOME_SECTION}>
      <div className={`${HOME_INNER} ${HOME_BANNER}`}>
        <div className="flex flex-col justify-center p-[clamp(2rem,5vw,4rem)]">
          <h2 className={HOME_HEADING}>Rete konekte ak NK Deliveri</h2>
          <p className="mb-6 mt-3.5 max-w-[38ch] text-[1.0625rem] leading-relaxed">
            Resevwa pwomosyon ak nouvote yo nan imèl ou.
          </p>
          <form onSubmit={subscribeNewsletter} className="w-full max-w-[460px]">
            <div className="flex gap-2">
              <input
                type="email"
                required
                value={newsletterEmail}
                onChange={(e) => {
                  setNewsletterEmail(e.target.value);
                  if (formError) setFormError(null);
                }}
                placeholder="Imèl ou"
                aria-label="Imèl ou"
                aria-invalid={!!formError}
                aria-describedby={formError ? "newsletter-error" : undefined}
                className="h-12 min-w-0 flex-1 rounded-[12px] bg-white px-4 text-base text-ink-warm placeholder:text-ink-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink-warm"
              />
              <button
                type="submit"
                disabled={subscribing}
                aria-busy={subscribing}
                className={`${HOME_ACTION_INK} shrink-0`}
              >
                {subscribing ? "Ap voye…" : "Enskri"}
              </button>
            </div>
            {formError && (
              <p id="newsletter-error" role="alert" className="mt-3 font-semibold">
                {formError}
              </p>
            )}
          </form>
        </div>
        {/* Excluded from the precache (vite.config.ts), so only the 30-day
            CacheFirst rule in src/sw.ts holds it: new content needs a new name. */}
        <img
          src="/scooter-v2.jpg"
          alt="Moto livrezon NK Deliveri"
          width={1120}
          height={840}
          loading="lazy"
          className="h-[260px] w-full object-cover object-[50%_45%] lg:h-[380px]"
        />
      </div>
    </section>
  );
}
