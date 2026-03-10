import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

export interface ServicePost {
  id: string;
  service_slug: string;
  title: string;
  content: string;
  post_type: string;
  published: boolean;
  created_at: string;
  updated_at: string;
}

export function useServicePosts(serviceSlug?: string, onlyPublished = true) {
  return useQuery({
    queryKey: ["service-posts", serviceSlug, onlyPublished],
    queryFn: async () => {
      let query = supabase
        .from("service_posts" as any)
        .select("*")
        .order("created_at", { ascending: false });

      if (serviceSlug) {
        query = query.eq("service_slug", serviceSlug);
      }
      if (onlyPublished) {
        query = query.eq("published", true);
      }

      const { data, error } = await query;
      if (error) throw error;
      return (data as unknown as ServicePost[]) || [];
    },
    enabled: !!serviceSlug || !onlyPublished,
  });
}
