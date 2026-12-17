import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

/**
 * Patnè ofisyèl aktif yo, pou partners-section.tsx (paj akèy la).
 * `.eq("is_active", true)` eksplisit menm si RLS deja filtre pou
 * anon/authenticated: rezilta a rete menm pou yon admin konekte.
 */
export function useActivePartners() {
  return useQuery({
    queryKey: ["active-partners"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("partners")
        .select("id, name, logo_url, link_url")
        .eq("is_active", true)
        .order("sort_order", { ascending: true });
      if (error) throw error;
      return data;
    },
    staleTime: 5 * 60 * 1000,
  });
}
