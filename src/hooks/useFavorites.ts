import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "@tanstack/react-router";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";

type FavoriteChange = { userId: string; restaurantId: string; favorite: boolean };

const favoritesKey = (userId: string | undefined) => ["favorites", userId];

function withChange(ids: string[] | undefined, { restaurantId, favorite }: FavoriteChange) {
  const others = (ids ?? []).filter((id) => id !== restaurantId);
  return favorite ? [...others, restaurantId] : others;
}

export function useFavorites() {
  const { user, loading } = useAuth();
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  const { data: favoriteIds = [] } = useQuery({
    queryKey: favoritesKey(user?.id),
    enabled: !!user,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("favorites")
        .select("restaurant_id")
        .eq("user_id", user!.id);
      if (error) throw error;
      return data.map((f) => f.restaurant_id);
    },
  });

  const change = useMutation({
    mutationKey: ["favorites"],
    // One at a time, in click order: a quick on/off must end on "off".
    scope: { id: "favorites" },
    mutationFn: async ({ userId, restaurantId, favorite }: FavoriteChange) => {
      const { error } = favorite
        ? // Already a favorite (another tab, list not loaded yet): not an error.
          await supabase
            .from("favorites")
            .upsert(
              { user_id: userId, restaurant_id: restaurantId },
              { onConflict: "user_id,restaurant_id", ignoreDuplicates: true },
            )
        : await supabase
            .from("favorites")
            .delete()
            .eq("user_id", userId)
            .eq("restaurant_id", restaurantId);
      if (error) throw error;
    },
    // The heart changes on click; the server's answer only confirms it.
    onMutate: async (vars) => {
      const queryKey = favoritesKey(vars.userId);
      await queryClient.cancelQueries({ queryKey });
      queryClient.setQueryData<string[]>(queryKey, (ids) => withChange(ids, vars));
    },
    onError: (error, vars) => {
      console.error("[favorites] change failed", error);
      queryClient.setQueryData<string[]>(favoritesKey(vars.userId), (ids) =>
        withChange(ids, { ...vars, favorite: !vars.favorite }),
      );
      toast.error("Nou pa rive anrejistre favori a. Eseye ankò.");
    },
    onSettled: (_data, _error, vars) => {
      // Reload only after the last pending change, or the list would briefly
      // undo the clicks that are still waiting.
      if (queryClient.isMutating({ mutationKey: ["favorites"] }) === 1) {
        return queryClient.invalidateQueries({ queryKey: favoritesKey(vars.userId) });
      }
    },
  });

  /** `next`: the page to come back to when the visitor has to sign in first. */
  function toggleFavorite(restaurantId: string, next: string) {
    // Session still being restored: asking a signed-in customer to sign in
    // would be wrong.
    if (loading) return;
    if (!user) {
      toast.error("Ou dwe konekte pou mete yon restoran an favori");
      void navigate({ to: "/auth", search: { next } });
      return;
    }
    const current = queryClient.getQueryData<string[]>(favoritesKey(user.id)) ?? [];
    change.mutate({ userId: user.id, restaurantId, favorite: !current.includes(restaurantId) });
  }

  return {
    favoriteIds,
    isFavorite: (restaurantId: string) => favoriteIds.includes(restaurantId),
    toggleFavorite,
  };
}
