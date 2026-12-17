/**
 * Shared class strings for the checkout page. Text on the brand orange is
 * always ink, never white: white measures 2.8:1 there.
 */
export const CHECKOUT_CARD =
  "min-w-0 rounded-[18px] border border-border bg-white p-4 text-ink-warm sm:p-6";

export const CHECKOUT_HEADING =
  "font-display text-xl font-bold leading-tight tracking-[-0.02em] text-ink-warm";

/** 16px text: iOS Safari zooms the page when a smaller field takes focus. */
export const CHECKOUT_FIELD =
  "h-12 w-full min-w-0 rounded-[12px] border border-border bg-white px-4 text-base text-ink-warm outline-none transition-[border-color,box-shadow] duration-150 placeholder:text-ink-soft focus:border-brand focus-visible:ring-2 focus-visible:ring-brand/30";

export const CHECKOUT_ACTION =
  "rounded-[12px] bg-brand text-ink-warm shadow-none hover:translate-y-0 hover:bg-brand-light hover:shadow-none";
