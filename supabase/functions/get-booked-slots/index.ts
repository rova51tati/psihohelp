import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const url = new URL(req.url);
    const psychologistId = url.searchParams.get("psychologist_id");

    if (!psychologistId || !/^[a-z0-9-]+$/.test(psychologistId) || psychologistId.length > 50) {
      return new Response(
        JSON.stringify({ error: "Invalid psychologist_id" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const supabaseServiceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const adminClient = createClient(supabaseUrl, supabaseServiceKey);

    const { data, error } = await adminClient
      .from("bookings")
      .select("booking_date, booking_time")
      .eq("psychologist_id", psychologistId);

    if (error) {
      console.error("Query error:", error);
      return new Response(
        JSON.stringify({ error: "Database error" }),
        { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // Group by date
    const slots: Record<string, string[]> = {};
    for (const row of data || []) {
      const dateKey = row.booking_date;
      if (!slots[dateKey]) slots[dateKey] = [];
      slots[dateKey].push(row.booking_time);
    }
    // Sort each day's slots
    for (const key of Object.keys(slots)) {
      slots[key].sort();
    }

    return new Response(
      JSON.stringify({ slots }),
      { headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (err) {
    console.error("Error:", err);
    return new Response(
      JSON.stringify({ error: "Server error" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
