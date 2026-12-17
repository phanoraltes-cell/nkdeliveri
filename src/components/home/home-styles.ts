/**
 * Shared class strings for the home page sections. Text on the brand orange is
 * always ink, never white: white measures 2.8:1 there.
 */
export const HOME_INNER = "mx-auto max-w-[1200px]";

/** Every section only pads its top; the footer's margin closes the page. */
export const HOME_SECTION = "page-gutter pt-[clamp(3.5rem,7vw,6rem)] text-ink-warm";

export const HOME_HEADING =
  "font-display text-[clamp(1.75rem,3.2vw,2.5rem)] font-bold leading-[1.08] tracking-[-0.025em] text-balance";

export const HOME_CARD =
  "group relative flex flex-col overflow-hidden rounded-[18px] border border-border bg-white";

/** Orange panel: text first, a photo filling the other half. */
export const HOME_BANNER =
  "grid grid-cols-1 overflow-hidden rounded-[24px] bg-brand text-ink-warm lg:grid-cols-[1.1fr_1fr]";

const ACTION =
  "inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-[12px] px-5 font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60";

export const HOME_ACTION_INK = `${ACTION} bg-ink-warm text-white hover:bg-ink focus-visible:outline-ink-warm`;

export const HOME_ACTION_BRAND = `${ACTION} bg-brand text-ink-warm hover:bg-brand-light focus-visible:outline-brand`;
