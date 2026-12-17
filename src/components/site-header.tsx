import { Link, useRouter } from "@tanstack/react-router";
import { useAuth } from "@/hooks/useAuth";
import { useCart } from "@/hooks/useCart";
import { supabase } from "@/integrations/supabase/client";
import { ShoppingBag, User as UserIcon, LogOut, LayoutDashboard } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";

// `wideOnly`: from lg up. Below md the bottom tab bar takes over.
const NAV_LINKS = [
  { to: "/", label: "Akèy", wideOnly: true },
  { to: "/restaurants", label: "Restoran" },
  { to: "/orders", label: "Kòmand mwen" },
  // Menm paj enskripsyon an pou restoran ak livrè: se la yo chwazi.
  { to: "/auth/register", label: "Pou patnè" },
  { to: "/contact", label: "Kontak", wideOnly: true },
] as const;

/** Site-wide header: a floating white bar that stays on top while scrolling. */
export function SiteHeader() {
  const { user } = useAuth();
  const { count } = useCart();
  const router = useRouter();

  async function signOut() {
    await supabase.auth.signOut();
    router.invalidate();
  }

  return (
    <header className="sticky top-0 z-50 pl-[max(0.625rem,var(--sal))] pr-[max(0.625rem,var(--sar))] pt-[calc(var(--sat)+0.625rem)] text-ink-warm lg:px-[clamp(1.25rem,5.5vw,5rem)] lg:pt-[calc(var(--sat)+1rem)]">
      <div className="mx-auto flex h-[58px] max-w-[1200px] items-center gap-2 rounded-[16px] bg-white pl-3 pr-[7px] shadow-[0_10px_30px_rgba(36,26,20,0.12)] md:gap-3 lg:h-16 lg:gap-6 lg:rounded-[18px] lg:pl-[18px] lg:pr-2.5">
        <Link
          to="/"
          className="flex min-w-0 shrink items-center gap-2.5 md:shrink-0 md:gap-2 lg:gap-2.5"
        >
          {/* The logo file has a wide transparent margin: scale the disc up to
              fill its box instead of showing it at half size. */}
          <span className="relative h-9 w-9 shrink-0 overflow-hidden rounded-full">
            <img
              src="/nk-logo.png"
              alt=""
              width={512}
              height={512}
              className="absolute left-[-52%] top-[-40.5%] h-auto w-[204%] max-w-none"
            />
          </span>
          <span className="truncate font-display text-[1.1875rem] font-bold tracking-[-0.02em]">
            NK Deliveri
          </span>
        </Link>

        <nav
          aria-label="Meni prensipal"
          className="mx-auto hidden items-center gap-3.5 md:flex lg:gap-6"
        >
          {NAV_LINKS.map((l) => (
            <Link
              key={l.label}
              to={l.to}
              activeOptions={{ exact: l.to === "/" }}
              activeProps={{ className: "underline" }}
              className={`whitespace-nowrap py-3 text-sm font-semibold decoration-brand decoration-2 underline-offset-8 hover:underline lg:text-[0.9375rem] ${"wideOnly" in l ? "hidden lg:block" : ""}`}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex shrink-0 items-center gap-1 sm:gap-2">
          <Link
            to="/checkout"
            aria-label={count > 0 ? `Panye, ${count} atik` : "Panye"}
            className="relative inline-flex h-11 w-11 items-center justify-center rounded-[12px] transition-colors hover:bg-brand-soft/50 max-[359px]:hidden"
          >
            <ShoppingBag className="h-6 w-6" aria-hidden="true" />
            {count > 0 && (
              <span className="absolute right-0.5 top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-brand px-1 text-xs font-bold">
                {count}
              </span>
            )}
          </Link>

          {user ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  size="icon"
                  aria-label="Meni kont"
                  className="h-11 w-11 rounded-[12px] bg-ink-warm hover:bg-ink"
                >
                  <UserIcon className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem asChild>
                  <Link to="/dashboard">
                    <LayoutDashboard className="mr-2 h-4 w-4" /> Dashboard
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link to="/profile">Pwofil mwen</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link to="/orders">Kòmand mwen</Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={signOut}>
                  <LogOut className="mr-2 h-4 w-4" /> Dekonekte
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <>
              <Link
                to="/auth"
                className="hidden px-2 py-3 font-semibold underline-offset-4 hover:underline sm:inline-block"
              >
                Konekte
              </Link>
              <Link
                to="/auth/register"
                className="inline-flex h-11 items-center rounded-[12px] bg-ink-warm px-5 font-semibold text-white transition-colors hover:bg-ink md:px-4 lg:px-5"
              >
                Enskri
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
