import { useRouter } from "@tanstack/react-router";
import { ArrowLeft, ShieldCheck } from "lucide-react";

/**
 * TACH 2 §1 — antèt paj peman an.
 *
 * Twa bagay, pa yon de plis: flèch retou, tit "Peman", ak mak konfyans lan.
 * Li rete kole anlè (`sticky`) paske sou telefòn paj la long: san sa, yon
 * moun ki fin desann nan seksyon peman an pa gen okenn fason pou soti san
 * li pa remonte tout paj la.
 *
 * Flèch la sèvi ak istwa navigatè a (`history.back()`) pou moun nan
 * retounen EGZAKTEMAN kote li te ye a — souvan paj yon restoran. Si pa gen
 * istwa (moun nan louvri /checkout dirèkteman nan yon lyen), nou tonbe sou
 * akèy la olye nou kite yon bouton ki pa fè anyen.
 */
export function CheckoutHeader() {
  const router = useRouter();

  function goBack() {
    if (router.history.canGoBack()) {
      router.history.back();
      return;
    }
    void router.navigate({ to: "/" });
  }

  return (
    <header className="sticky top-0 z-30 border-b border-border bg-white pt-[var(--sat)] text-ink-warm">
      <div className="mx-auto flex h-16 max-w-[1120px] items-center gap-2 px-4 lg:px-5">
        <button
          type="button"
          onClick={goBack}
          aria-label="Retounen"
          className="-ml-2 flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-[12px] transition-colors hover:bg-brand-soft/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40"
        >
          <ArrowLeft className="h-5 w-5" aria-hidden="true" />
        </button>
        <h1 className="flex-1 font-display text-[1.375rem] font-bold tracking-[-0.02em]">Peman</h1>
        <span className="flex shrink-0 items-center gap-1.5 text-sm font-semibold text-status-good">
          <ShieldCheck className="h-[18px] w-[18px]" aria-hidden="true" />
          Done w yo pwoteje
        </span>
      </div>
    </header>
  );
}
