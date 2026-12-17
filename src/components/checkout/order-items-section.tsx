import { useState } from "react";
import { Minus, NotebookPen, Plus, UtensilsCrossed } from "lucide-react";
import { formatHTG } from "@/lib/format";
import type { CartItem } from "@/hooks/useCart";
import { CHECKOUT_CARD, CHECKOUT_HEADING } from "./checkout-styles";

/** Anba kantite sa a nou di kliyan an gen "ti kantite ki rete" sou yon plat. */
const LOW_STOCK_THRESHOLD = 5;

export type ItemBadgeInfo = {
  /** Plat ki anba yon pwomosyon restoran otomatik (menu antye oswa plat sa a). */
  promoDishIds: Set<string>;
  /** productId -> estòk ki rete. Sèlman plat ki gen yon estòk limite parèt isit. */
  stockByProductId: Map<string, number>;
};

type Props = {
  items: CartItem[];
  setQty: (productId: string, qty: number) => void;
  setItemNotes: (productId: string, notes: string) => void;
  badges: ItemBadgeInfo;
  /** Tit pwomosyon restoran an, si gen youn ki matche panye a. */
  promotionTitle: string | null;
};

const QTY_BUTTON =
  "flex h-10 w-10 cursor-pointer items-center justify-center rounded-[10px] transition-colors hover:bg-brand-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40 disabled:cursor-not-allowed disabled:opacity-40";

const TAG = "rounded-[6px] px-1.5 py-0.5 text-xs font-semibold";

/**
 * TACH 2 §2 — plat ki nan kòmand lan, yon liy pou chak.
 *
 * Nòt la rete kache dèyè yon bouton jiskaske yon moun bezwen l: yon chan
 * vid sou chak plat te double wotè lis la pou yon bagay pifò kòmand pa
 * genyen. Total la ak bouton peman an rete vizib kanmenm nan ba anba a.
 *
 * Lè kantite a rive 0, `setQty` retire plat la nan panye a (wè useCart),
 * donk pa gen bouton "efase" separe.
 */
export function OrderItemsSection({ items, setQty, setItemNotes, badges, promotionTitle }: Props) {
  return (
    <section aria-labelledby="checkout-items-title" className={CHECKOUT_CARD}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 id="checkout-items-title" className={CHECKOUT_HEADING}>
          Kòmand ou · {items.length} plat
        </h2>
        {promotionTitle && (
          <span className={`${TAG} bg-status-good-soft text-status-good`}>{promotionTitle}</span>
        )}
      </div>
      {items[0]?.restaurantName && (
        <p className="mt-1 text-sm text-ink-soft">{items[0].restaurantName}</p>
      )}

      <ul className="mt-4 divide-y divide-border">
        {items.map((it) => (
          <OrderItemRow
            key={it.productId}
            item={it}
            setQty={setQty}
            setItemNotes={setItemNotes}
            stockLeft={badges.stockByProductId.get(it.productId)}
            hasPromo={badges.promoDishIds.has(it.productId)}
          />
        ))}
      </ul>
    </section>
  );
}

function OrderItemRow({
  item: it,
  setQty,
  setItemNotes,
  stockLeft,
  hasPromo,
}: Pick<Props, "setQty" | "setItemNotes"> & {
  item: CartItem;
  stockLeft: number | undefined;
  hasPromo: boolean;
}) {
  const [noteOpened, setNoteOpened] = useState(false);
  const noteVisible = noteOpened || !!it.notes;
  const lowStock = stockLeft !== undefined && stockLeft <= LOW_STOCK_THRESHOLD;

  return (
    <li className="py-4 first:pt-0 last:pb-0">
      <div className="flex gap-3.5">
        {it.imageUrl ? (
          <img
            src={it.imageUrl}
            width={64}
            height={64}
            loading="lazy"
            className="h-16 w-16 shrink-0 rounded-[12px] object-cover"
            alt=""
          />
        ) : (
          <div
            aria-hidden="true"
            className="flex h-16 w-16 shrink-0 items-center justify-center rounded-[12px] bg-brand-soft/50"
          >
            <UtensilsCrossed className="h-6 w-6" />
          </div>
        )}
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-3">
            <b className="line-clamp-2 font-semibold leading-snug">{it.name}</b>
            <b className="shrink-0 font-semibold tabular-nums">{formatHTG(it.price * it.qty)}</b>
          </div>
          {(hasPromo || lowStock) && (
            <span className="mt-1 flex flex-wrap gap-1">
              {hasPromo && (
                <span className={`${TAG} bg-status-good-soft text-status-good`}>Pwomo</span>
              )}
              {lowStock && (
                <span className={`${TAG} bg-status-warn-soft text-status-warn`}>
                  {stockLeft} ki rete
                </span>
              )}
            </span>
          )}

          <div className="mt-2 flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
            <div className="flex items-center rounded-[12px] border border-border">
              <button
                type="button"
                onClick={() => setQty(it.productId, it.qty - 1)}
                aria-label={
                  it.qty === 1 ? `Retire ${it.name} nan panye` : `Diminye kantite ${it.name}`
                }
                className={QTY_BUTTON}
              >
                <Minus className="h-4 w-4" aria-hidden="true" />
              </button>
              <span
                className="w-7 text-center font-semibold tabular-nums"
                aria-live="polite"
                aria-label={`Kantite ${it.name}: ${it.qty}`}
              >
                {it.qty}
              </span>
              <button
                type="button"
                onClick={() => setQty(it.productId, it.qty + 1)}
                disabled={stockLeft !== undefined && it.qty >= stockLeft}
                aria-label={`Ogmante kantite ${it.name}`}
                className={QTY_BUTTON}
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            {!noteVisible && (
              <button
                type="button"
                onClick={() => setNoteOpened(true)}
                aria-label={`Ajoute yon nòt pou ${it.name}`}
                className="inline-flex min-h-10 cursor-pointer items-center gap-1.5 rounded-[10px] px-2 text-sm font-semibold transition-colors hover:bg-brand-soft/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40"
              >
                <NotebookPen className="h-4 w-4" aria-hidden="true" /> Nòt
              </button>
            )}
          </div>
        </div>
      </div>

      {noteVisible && (
        <input
          value={it.notes ?? ""}
          onChange={(e) => {
            // Efase dènye lèt la pa dwe fè chan an disparèt anba dwèt moun nan.
            setNoteOpened(true);
            setItemNotes(it.productId, e.target.value);
          }}
          autoFocus={noteOpened}
          placeholder="Nòt pou plat sa a…"
          aria-label={`Nòt pou ${it.name}`}
          className="mt-3 h-11 w-full min-w-0 rounded-[12px] border border-border bg-white px-3 text-base outline-none placeholder:text-ink-soft focus:border-brand focus-visible:ring-2 focus-visible:ring-brand/30"
        />
      )}
    </li>
  );
}
