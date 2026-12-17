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
  { to: "/restaurants", label: "Restoran" },
  { to: "/", hash: "plat-popile", label: "Plat", wideOnly: true },
  { to: "/orders", label: "Kòmand mwen" },
  // Menm paj enskripsyon an pou restoran ak livrè: se la yo chwazi.
  { to: "/auth/register", label: "Pou patnè" },
  { to: "/contact", label: "Kontak", wideOnly: true },
] as const;

export function SiteHeader() {
  const { user } = useAuth();
  const { count } = useCart();
  const router = useRouter();

  async function signOut() {
    await supabase.auth.signOut();
    router.invalidate();
  }

  return (
    <header className="page-gutter sticky top-0 z-50 bg-cream pt-[var(--sat)] text-ink-warm">
      <div className="mx-auto flex h-18 max-w-[1280px] items-center gap-2 md:gap-3 lg:h-21 lg:gap-6 xl:gap-12">
        <Link
          to="/"
          className="flex min-w-0 shrink items-center gap-2.5 md:shrink-0 md:gap-2 lg:gap-2.5"
        >
          {/* The logo file has a wide transparent margin: scale the disc up to
              fill its box instead of showing it at half size. */}
          <span className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full lg:h-12 lg:w-12">
            <img
              src="/nk-logo.png"
              alt=""
              width={512}
              height={512}
              className="absolute left-[-52%] top-[-40.5%] h-auto w-[204%] max-w-none"
            />
          </span>
          <span className="truncate font-display text-[clamp(1.125rem,5.6vw,1.375rem)] font-extrabold tracking-[-0.02em] md:text-lg lg:text-2xl">
            NK Deliveri
          </span>
        </Link>

        <nav
          aria-label="Meni prensipal"
          className="hidden items-center gap-3.5 md:flex lg:gap-5 xl:gap-7"
        >
          {NAV_LINKS.map((l) => (
            <Link
              key={l.label}
              to={l.to}
              hash={"hash" in l ? l.hash : undefined}
              activeOptions={{ includeHash: true }}
              activeProps={{ className: "underline" }}
              className={`whitespace-nowrap py-3 text-sm font-semibold decoration-brand decoration-3 underline-offset-8 hover:underline lg:text-base ${"wideOnly" in l ? "hidden lg:block" : ""}`}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex shrink-0 items-center gap-1 sm:gap-2">
          <Link
            to="/checkout"
            aria-label={count > 0 ? `Panye, ${count} atik` : "Panye"}
            className="relative inline-flex h-12 w-12 items-center justify-center rounded-[14px] transition-colors hover:bg-sand max-[359px]:hidden"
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
                  className="h-12 w-12 rounded-[14px] bg-ink-warm hover:bg-teal"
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
                className="inline-flex h-12 items-center rounded-[14px] bg-ink-warm px-5 font-bold md:px-4 lg:px-5 text-cream transition-colors hover:bg-teal"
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
