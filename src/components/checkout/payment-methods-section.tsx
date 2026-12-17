import { Fragment } from "react";
import { Link } from "@tanstack/react-router";
import { isWalletActive, type WalletDisplayState } from "@/lib/wallet-payment-display";
import { Wallet, Banknote } from "lucide-react";
import { formatHTG } from "@/lib/format";
import {
  getProviderSetting,
  isProviderEnabled,
  type PaymentProviderSetting,
} from "@/lib/payment-provider-availability";
import { CHECKOUT_CARD, CHECKOUT_HEADING } from "./checkout-styles";

/** Yon liy chwazi nan lis peman an: menm fòm pou wallet la ak lòt metòd yo. */
const ROW =
  "flex min-h-[68px] items-center gap-3 rounded-[14px] border p-3.5 text-left transition-colors focus-within:ring-2 focus-within:ring-brand/40";
const ROW_IDLE = "cursor-pointer border-border bg-white hover:border-brand";
// Yon liy 2px (border + ring) san chanje gwosè liy lan lè li chwazi.
const ROW_CHECKED =
  "cursor-pointer border-brand bg-brand-soft/35 shadow-[inset_0_0_0_1px_var(--brand)]";
const RADIO = "h-5 w-5 shrink-0 accent-brand";
// Imaj logo MonCash/NatCash yo se 600×300 ak yon kare nan mitan epi bò yo vid:
// `object-cover` nan yon bwat kare montre kare a nèt, san vid la.
const LOGO = "shrink-0 rounded-[8px] border border-border bg-white object-cover";
const DETAILS = "rounded-[14px] bg-brand-soft/35 p-4 text-sm leading-relaxed";
const ICON_BOX =
  "flex h-8 w-11 shrink-0 items-center justify-center rounded-[8px] border border-border bg-white";

/**
 * Metòd peman "klasik" yo — sa yo ki mande yon aksyon kliyan. Wallet la PA
 * nan lis sa a: depi Tach 1, wallet la se pa yon chwa nan menm nivo ak lòt
 * yo, se yon desizyon SÈVÈ a pran (wè migrasyon 20260904000000). Li gen
 * pwòp liy pa l anwo lis la.
 */
export const OTHER_METHODS = [
  {
    id: "moncash_auto",
    label: "MonCash Otomatik",
    sub: "Peman otomatik, konfimasyon imedya",
    logo: "/moncash-logo-hero.png",
  },
  {
    id: "natcash_auto",
    label: "NatCash Otomatik",
    sub: "Peman otomatik, konfimasyon imedya",
    logo: "/natcash-logo-new.png",
  },
  {
    id: "stripe",
    label: "Kat Kredi",
    sub: "Peman ak kat, konfimasyon imedya",
    logo: "/stripe-card-logo.svg",
  },
  // YON SÈL antre pou peman manyèl la (2026-09, sou demann Altes). Anvan,
  // "MonCash Manyèl" ak "NatCash" te de bouton separe ki te mande menm
  // bagay la: peye alamen epi voye yon prèv. Kliyan an te oblije chwazi
  // yon rezo AVAN li wè nimewo a. Kounye a li klike yon sèl fwa epi li wè
  // TOUDE nimewo yo, epi li peye sou sa l vle.
  {
    id: "manyel",
    label: "MonCash oswa NatCash",
    sub: "Peman manyèl ak prèv",
    logo: "/moncash-logo-hero.png",
    secondLogo: "/natcash-logo-new.png",
  },
  // Kach pa gen yon logo pwovidè — pa gen konpayi dèyè l. Li pote ikòn
  // biyè a nan menm kad la ak lòt yo, pou liy lan pa parèt kase ak yon
  // bwat vid pandan chak lòt metòd gen yon imaj.
  { id: "kach", label: "Kach nan livrezon", sub: "Peye lè manje a rive", logo: null, icon: "cash" },
] as const;

export type CheckoutMethod = (typeof OTHER_METHODS)[number]["id"];

/** Nimewo yon rezo manyèl, jan `platform_payout_settings` bay li. */
export type ManualAccount = { number: string | null; name: string | null };

export type PayableWallet = {
  wallet_id: string | null;
  label: string;
  available_balance: number;
  self_order_blocked: boolean;
};

type Props = {
  providerSettings: PaymentProviderSetting[];
  method: CheckoutMethod;
  onSelectMethod: (id: CheckoutMethod) => void;
  walletState: WalletDisplayState;
  /** Kliyan an klike "Peye ak yon lòt metòd" — sèl bagay li ka di sou wallet la. */
  walletOptOut: boolean;
  onWalletOptOut: (optOut: boolean) => void;
  /** Tach 3C — pikè a parèt sèlman si gen plis pase yon wallet ki ka peye. */
  wallets: PayableWallet[];
  selectedWalletId: string | null;
  onSelectWallet: (walletId: string | null) => void;
  /** De kont manyèl yo — toude parèt ansanm lè kliyan an chwazi peman manyèl. */
  manualAccounts: { moncash: ManualAccount; natcash: ManualAccount };
};

export function PaymentMethodsSection({
  providerSettings,
  method,
  onSelectMethod,
  walletState,
  walletOptOut,
  onWalletOptOut,
  wallets,
  selectedWalletId,
  onSelectWallet,
  manualAccounts,
}: Props) {
  // Wallet la aktif SÈLMAN nan ka 1 epi si kliyan an pa t chwazi yon lòt
  // metòd. Nan tout lòt ka, lòt metòd yo se sa k ap sèvi.
  const walletActive = isWalletActive(walletState, walletOptOut);
  const otherMethodsMuted = walletActive;

  // `manyel` pa yon liy nan `payment_provider_settings` — li se yon kouvèti
  // sou de rezo ki la yo. Li disponib depi YOUN nan de a aktif; si admin
  // etenn toude, li disparèt menm jan ak nenpòt lòt metòd. Mesaj antretyen an
  // soti nan sa ki rete a.
  const methods = OTHER_METHODS.map((m) => ({
    ...m,
    off:
      m.id === "manyel"
        ? !isProviderEnabled(providerSettings, "moncash") &&
          !isProviderEnabled(providerSettings, "natcash")
        : !isProviderEnabled(providerSettings, m.id),
    maintenanceMessage:
      m.id === "manyel"
        ? (getProviderSetting(providerSettings, "moncash")?.maintenanceMessage ??
          getProviderSetting(providerSettings, "natcash")?.maintenanceMessage)
        : getProviderSetting(providerSettings, m.id)?.maintenanceMessage,
  }));
  // Sa yon moun ka chwazi parèt anvan sa ki poko disponib.
  const sortedMethods = [...methods.filter((m) => !m.off), ...methods.filter((m) => m.off)];

  return (
    <section aria-labelledby="checkout-payment-title" className={CHECKOUT_CARD}>
      <h2 id="checkout-payment-title" className={`${CHECKOUT_HEADING} mb-4`}>
        Kijan w ap peye
      </h2>

      {/* PA `role="radiogroup"` isit la: veso a genyen lòt bagay ki pa
          radyo (pikè wallet la, lyen "Peye ak yon lòt metòd"), epi yon
          radiogroup ki gen pitit ki pa radyo twonpe lektè ekran yo. Radyo
          natif yo pataje menm `name="payment-method"` — sa a KÒM SA gwoupe
          yo pou teknoloji asistans, san okenn ARIA. */}
      <div className="space-y-2.5">
        {/* ---------- Liy wallet la (toujou an premye) ---------- */}
        {walletState.kind === "loading" && (
          <div className={`${ROW} border-border bg-white`}>
            <div className="h-5 w-5 shrink-0 animate-pulse rounded-full bg-brand-soft" />
            <div className="min-w-0 flex-1 space-y-1.5">
              <div className="h-3.5 w-28 animate-pulse rounded bg-brand-soft" />
              <div className="h-3 w-40 animate-pulse rounded bg-brand-soft" />
            </div>
            <span className="sr-only">N ap tcheke balans wallet ou…</span>
          </div>
        )}

        {walletState.kind === "sufficient" && (
          <label className={`${ROW} ${walletActive ? ROW_CHECKED : ROW_IDLE}`}>
            {/* Radyo natif la RETE VIZIB. Yon `sr-only` t ap bay menm
                semantik la pou yon lektè ekran, men li retire sèl endikatè
                vizyèl ki di "sa a se yon chwa" — sou yon paj peman se
                egzakteman sa moun nan bezwen wè. */}
            <input
              type="radio"
              name="payment-method"
              className={RADIO}
              checked={walletActive}
              onChange={() => onWalletOptOut(false)}
              aria-label={`Wallet ou, balans ${formatHTG(walletState.balance)} — total kòmand la ap retire dirèkteman`}
            />
            <span aria-hidden="true" className={ICON_BOX}>
              <Wallet className="h-5 w-5" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block font-semibold">
                Wallet ou · Balans {formatHTG(walletState.balance)}
              </span>
              <small className="mt-0.5 block text-sm text-ink-warm/80">
                Total kòmand la ap retire dirèkteman
              </small>
            </span>
          </label>
        )}

        {walletState.kind === "insufficient" && (
          <div className="rounded-[14px] border border-border bg-cream p-3.5">
            <div className="flex flex-wrap items-center gap-3">
              <span aria-hidden="true" className={ICON_BOX}>
                <Wallet className="h-5 w-5" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block font-semibold">Wallet ou</span>
                <small className="mt-0.5 block text-sm text-ink-warm/80">
                  Balans {formatHTG(walletState.balance)} ·{" "}
                  <b className="text-status-bad">{formatHTG(walletState.missing)} manke</b>
                </small>
              </span>
              {/* Panye a rete nan localStorage (`nk-cart-v1`), donk ale rechaje
                  epi retounen pa pèdi anyen. `next` fè paj wallet la ofri yon
                  retou dirèk sou checkout la olye moun nan chèche l li menm. */}
              <Link
                to="/dashboard/customer/wallet"
                search={{ next: "/checkout" }}
                className="flex h-11 items-center justify-center rounded-[12px] bg-ink-warm px-4 text-sm font-semibold text-white transition-colors hover:bg-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40 focus-visible:ring-offset-2 max-sm:w-full"
              >
                Ajoute lajan
              </Link>
            </div>
          </div>
        )}

        {/* Tach 3C — plizyè wallet (restoran/livrè ki gen pwòp wallet yo).
            Yon kliyan òdinè pa janm wè blòk sa a. */}
        {walletActive && wallets.length > 1 && (
          <fieldset className="rounded-[14px] border border-border p-3.5 pt-1.5">
            <legend className="px-1 text-sm font-semibold">Ki wallet</legend>
            <div className="divide-y divide-border">
              {wallets.map((w) => (
                <label
                  key={w.wallet_id ?? "customer-default"}
                  className={`flex min-h-12 items-center justify-between gap-3 py-2 text-sm ${
                    w.self_order_blocked ? "cursor-not-allowed" : "cursor-pointer"
                  }`}
                >
                  <span className="flex min-w-0 items-center gap-2.5">
                    <input
                      type="radio"
                      name="wallet-picker"
                      className={RADIO}
                      checked={selectedWalletId === w.wallet_id}
                      disabled={w.self_order_blocked}
                      onChange={() => onSelectWallet(w.wallet_id)}
                      aria-label={`${w.label}, balans ${formatHTG(w.available_balance)}`}
                    />
                    <span className="min-w-0">
                      <span className="block truncate font-semibold">{w.label}</span>
                      {w.self_order_blocked && (
                        <span className="block text-status-bad">
                          Ou pa ka peye pwòp restoran ou
                        </span>
                      )}
                    </span>
                  </span>
                  <b className="shrink-0 font-semibold tabular-nums">
                    {formatHTG(w.available_balance)}
                  </b>
                </label>
              ))}
            </div>
          </fieldset>
        )}

        {/* ---------- Lòt metòd yo ---------- */}
        {otherMethodsMuted && (
          <div className="flex items-center justify-between gap-2 pt-1 text-sm">
            <span className="text-ink-soft">Lòt metòd</span>
            <button
              type="button"
              onClick={() => onWalletOptOut(true)}
              className="min-h-11 cursor-pointer font-semibold underline decoration-brand decoration-2 underline-offset-4 hover:text-brand-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40"
            >
              Peye ak yon lòt metòd
            </button>
          </div>
        )}

        <div className={`space-y-2.5 ${otherMethodsMuted ? "opacity-45" : ""}`}>
          {sortedMethods.map((m) => {
            const disabled = m.off || otherMethodsMuted;
            const checked = !walletActive && method === m.id;
            return (
              <Fragment key={m.id}>
                <label
                  className={`${ROW} ${
                    disabled
                      ? "cursor-not-allowed border-border bg-cream"
                      : checked
                        ? ROW_CHECKED
                        : ROW_IDLE
                  }`}
                >
                  <input
                    type="radio"
                    name="payment-method"
                    className={RADIO}
                    checked={checked}
                    disabled={disabled}
                    onChange={() => onSelectMethod(m.id)}
                    aria-label={`${m.label} — ${m.off && m.maintenanceMessage ? m.maintenanceMessage : m.sub}`}
                  />
                  {m.logo ? (
                    // Metòd manyèl la pote DE logo, paske li kouvri de rezo. Yo
                    // chevoche pou yo pran menm laj ak lòt liy yo.
                    <span className="flex w-11 shrink-0 items-center justify-center">
                      <img
                        src={m.logo}
                        alt=""
                        width={44}
                        height={32}
                        loading="lazy"
                        className={
                          m.id === "stripe"
                            ? "h-8 w-11 object-contain"
                            : `${LOGO} ${"secondLogo" in m ? "h-7 w-7" : "h-8 w-8"}`
                        }
                      />
                      {"secondLogo" in m && (
                        <img
                          src={m.secondLogo}
                          alt=""
                          width={28}
                          height={28}
                          loading="lazy"
                          className={`${LOGO} -ml-3 h-7 w-7`}
                        />
                      )}
                    </span>
                  ) : (
                    <span aria-hidden="true" className={ICON_BOX}>
                      {"icon" in m && m.icon === "cash" && <Banknote className="h-5 w-5" />}
                    </span>
                  )}
                  <span className="min-w-0 flex-1">
                    <span className="flex flex-wrap items-center gap-x-2 gap-y-1 font-semibold">
                      {m.label}
                      {m.off && (
                        <span className="rounded-[6px] bg-brand-soft/60 px-1.5 py-0.5 text-xs">
                          Byento disponib
                        </span>
                      )}
                    </span>
                    {/* Pa `ink-soft`: li tonbe anba WCAG AA sou fon krèm ak fon
                      tente kat ki chwazi a. */}
                    <small className="mt-0.5 block text-sm text-ink-warm/80">
                      {m.off ? m.maintenanceMessage : m.sub}
                    </small>
                  </span>
                </label>
                {/* Detay yo anba liy ki chwazi a menm, pa anba tout lis la: se la
                  je moun nan ye lè li fin klike. */}
                {checked && m.id === "manyel" && (
                  <ManualPaymentDetails manualAccounts={manualAccounts} />
                )}
                {checked &&
                  (m.id === "moncash_auto" || m.id === "natcash_auto" || m.id === "stripe") && (
                    <MethodHint method={m.id} />
                  )}
              </Fragment>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/**
 * TOUDE nimewo yo ansanm — se tout rezon fizyon an: kliyan an wè kote li ka
 * peye anvan li deside, olye li chwazi yon rezo alavèg epi dekouvri nimewo a
 * apre.
 */
function ManualPaymentDetails({ manualAccounts }: Pick<Props, "manualAccounts">) {
  return (
    <div className={DETAILS}>
      <p>
        Apre w konfime kòmand la, voye lajan an sou <b>youn</b> nan de nimewo sa yo, epi telechaje
        prèv peman an sou paj kòmand la. Yon administratè ap verifye epi konfime kòmand la.
      </p>
      <ul className="my-3 space-y-2">
        <ManualAccountRow
          logo="/moncash-logo-hero.png"
          network="MonCash"
          account={manualAccounts.moncash}
        />
        <ManualAccountRow
          logo="/natcash-logo-new.png"
          network="NatCash"
          account={manualAccounts.natcash}
        />
      </ul>
      <p>
        Sou paj kòmand la w ap di nou ki nimewo ou te sèvi — se sa ki ede administratè a jwenn peman
        w lan pi vit.
      </p>
    </div>
  );
}

/** Yon liy « logo · rezo · nimewo (non kont) » nan blòk peman manyèl la. */
function ManualAccountRow({
  logo,
  network,
  account,
}: {
  logo: string;
  network: string;
  account: ManualAccount;
}) {
  return (
    <li className="flex items-center gap-2.5">
      <img src={logo} alt="" width={32} height={32} loading="lazy" className={`${LOGO} h-8 w-8`} />
      <span className="min-w-0">
        <b>
          {network} {account.number ?? "(pa konfigire)"}
        </b>
        {account.name ? <> ({account.name})</> : null}
      </span>
    </li>
  );
}

function MethodHint({ method }: { method: "moncash_auto" | "natcash_auto" | "stripe" }) {
  const info =
    method === "moncash_auto"
      ? { label: "MonCash Otomatik", via: "MonCash" }
      : method === "natcash_auto"
        ? { label: "NatCash Otomatik", via: "NatCash" }
        : { label: "Kat Kredi", via: "kat kredi ou" };
  return (
    <p className={DETAILS}>
      <b>{info.label}</b> — apre w konfime kòmand la, n ap voye w sou paj peman {info.via} la pou w
      peye dirèkteman. Kòmand la konfime otomatikman apre peman an fin fèt — pa gen prèv pou
      telechaje.
    </p>
  );
}
