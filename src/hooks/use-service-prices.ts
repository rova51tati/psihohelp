import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

export interface ServicePrice {
  slug: string;
  title: string;
  price: number;
  duration: number;
}

export function useServicePrices() {
  return useQuery({
    queryKey: ["service-prices"],
    queryFn: async (): Promise<ServicePrice[]> => {
      const { data, error } = await supabase
        .from("service_prices")
        .select("*")
        .order("title");

      if (error) throw error;
      return (data as unknown as ServicePrice[]) || [];
    },
  });
}
