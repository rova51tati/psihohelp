import { useQuery } from "@tanstack/react-query";

export function useBookedSlots(psychologistId: string) {
  return useQuery({
    queryKey: ["booked-slots", psychologistId],
    queryFn: async (): Promise<Record<string, string[]>> => {
      if (!psychologistId) return {};

      const url = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/get-booked-slots?psychologist_id=${encodeURIComponent(psychologistId)}`;
      const response = await fetch(url, {
        headers: {
          apikey: import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY,
        },
      });

      if (!response.ok) throw new Error("Failed to fetch booked slots");
      const result = await response.json();
      return result.slots || {};
    },
    enabled: !!psychologistId,
  });
}
