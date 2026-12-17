import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { useState } from "react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { useCart } from "@/hooks/useCart";
import { useFavorites } from "@/hooks/useFavorites";
import { toast } from "sonner";
import { pageMeta } from "@/lib/seo";
import { homeDataQuery } from "@/components/home/home-data";
import { HeroSection } from "@/components/home/hero-section";
import { KategoriPlaSection } from "@/components/home/kategori-pla-section";
import { HowItWorksSection } from "@/components/home/how-it-works-section";
import { PartnerCtaSection } from "@/components/home/partner-cta-section";
import { PopularRestaurantsSection } from "@/components/home/popular-restaurants-section";
import { PopularDishesSection } from "@/components/home/popular-dishes-section";
import { NewsletterSection } from "@/components/home/newsletter-section";
import { PartnersSection } from "@/components/home/partners-section";

export const Route = createFileRoute("/")({
  // Dakèy la gen PWÒP meta l kounye a, li pa erite anyen.
  //
  // Ansyen tit la (« NK Deliveri — Manje lakay, livre lakay ou ») se yon
  // slogan: li pa gen ni sèvis la ni vil la. Yon moun ki chèche
  // « livrezon manje Gonaïves » pa gen okenn mo an komen avè l. Slogan an
  // pa disparèt — li rete nan h1 la, nan og:title ak nan deskripsyon an.
  head: () =>
    pageMeta({
      title: "NK Deliveri — Livrezon manje nan Gonaïves",
      description:
        "NK Deliveri se platfòm livrezon manje nan Gonaïves, Ayiti. Manje lakay, livre lakay ou — chwazi yon restoran, kòmande, epi resevwa manje w.",
      // "/" ak bar final la: se fòm URL la sèvi a, epi se menm fòm ki nan
      // sitemap la. Anvan, kanonik la te SITE_URL san bar — de fòm pou
      // menm paj la.
      path: "/",
    }),
  loader: ({ context }) => context.queryClient.ensureQueryData(homeDataQuery),
  component: Index,
});

function Index() {
  // The query cache is not sent to the browser, only the loader's result is.
  // Without it as initialData the page suspends while hydrating, and React
  // throws away the server-rendered page to rebuild it after a second fetch.
  // Marked as stale so it still refreshes in the background: the loader returns
  // empty lists when Supabase fails during the server render.
  const { data } = useSuspenseQuery({
    ...homeDataQuery,
    initialData: Route.useLoaderData(),
    initialDataUpdatedAt: 0,
  });
  const [dishType, setDishType] = useState("all");
  const [q, setQ] = useState("");
  const { add } = useCart();
  const { isFavorite, toggleFavorite, isLoggedIn } = useFavorites();
  const nav = useNavigate();

  function onToggleFavorite(restaurantId: string) {
    if (!isLoggedIn) {
      toast.error("Ou dwe konekte pou mete yon restoran an favori");
      nav({ to: "/auth", search: { next: "/" } });
      return;
    }
    toggleFavorite(restaurantId);
  }

  // Kategori Pla cards drive the dish filter of PopularDishesSection. Cards
  // with no real dish_type match pass "all", an honest reset rather than a
  // stale filter (see kategori-pla-section.data.ts).
  function handleCategoryClick(dishTypeKey: string) {
    setDishType(dishTypeKey);
    document.getElementById("plat-popile")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <div className="min-h-screen bg-cream">
      <SiteHeader />

      <main>
        <HeroSection
          q={q}
          onQChange={setQ}
          onSearch={(e) => {
            e.preventDefault();
            nav({ to: "/restaurants", search: { q: q.trim() || undefined } });
          }}
        />

        <KategoriPlaSection onCategoryClick={handleCategoryClick} />

        <PopularRestaurantsSection
          restaurants={data.restaurants}
          isFavorite={isFavorite}
          onToggleFavorite={onToggleFavorite}
        />

        <PopularDishesSection
          products={data.products}
          dishType={dishType}
          onShowAll={() => setDishType("all")}
          add={add}
        />

        <HowItWorksSection />

        <PartnerCtaSection />

        <NewsletterSection />

        <PartnersSection />
      </main>

      <SiteFooter flush />
    </div>
  );
}
