import { useState } from "react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { HOME_ACTION_BRAND, HOME_INNER } from "./home-styles";

/** Home page's newsletter signup band, joined to the footer below it, with its own subscribe-form state and Supabase insert. */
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
    <section
      aria-label="Resevwa pwomosyon yo"
      className="page-gutter bg-ink-warm pt-[clamp(3.5rem,6vw,5.5rem)] text-cream"
    >
      <div
        className={`${HOME_INNER} flex flex-col justify-between gap-7 lg:flex-row lg:items-center`}
      >
        <h2 className="text-balance font-display text-[clamp(2rem,3.4vw,3rem)] font-extrabold leading-none tracking-[-0.035em]">
          Resevwa pwomosyon yo
        </h2>
        <form onSubmit={subscribeNewsletter} className="w-full max-w-[520px]">
          <div className="flex gap-2.5">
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
              className="h-13 min-w-0 flex-1 rounded-[14px] bg-white px-4.5 text-[1.0625rem] font-medium text-ink-warm placeholder:text-ink-soft"
            />
            <button
              type="submit"
              disabled={subscribing}
              aria-busy={subscribing}
              className={`${HOME_ACTION_BRAND} shrink-0`}
            >
              {subscribing ? "Ap voye…" : "Enskri"}
            </button>
          </div>
          {formError && (
            <p id="newsletter-error" role="alert" className="mt-3 font-semibold text-sun">
              {formError}
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
