/**
 * Shared class strings for the home page's full-bleed colour bands. Text on
 * the brand orange is always ink, never white: white measures 2.8:1 there.
 */
export const HOME_INNER = "mx-auto max-w-[1280px]";

export const HOME_HEADING =
  "font-display text-[clamp(2.25rem,5vw,4.25rem)] font-extrabold leading-none tracking-[-0.035em] text-balance";

const ACTION =
  "inline-flex min-h-13 items-center justify-center gap-2.5 rounded-[14px] px-6 text-[1.0625rem] font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60";

export const HOME_ACTION_INK = `${ACTION} bg-ink-warm text-cream hover:bg-teal focus-visible:outline-ink-warm`;

export const HOME_ACTION_BRAND = `${ACTION} bg-brand text-ink-warm hover:bg-sun focus-visible:outline-brand`;
