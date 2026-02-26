import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

// In-memory rate limiting: max 5 bookings per IP per hour
const rateLimitMap = new Map<string, { count: number; resetAt: number }>();
const RATE_LIMIT = 5;
const RATE_WINDOW_MS = 60 * 60 * 1000;

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = rateLimitMap.get(ip);
  if (!entry || now > entry.resetAt) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return false;
  }
  entry.count++;
  return entry.count > RATE_LIMIT;
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const clientIp = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
    if (isRateLimited(clientIp)) {
      return new Response(
        JSON.stringify({ success: false, error: "Prea multe cereri. Încercați din nou mai târziu." }),
        { status: 429, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }
    let body;
    try {
      body = await req.json();
    } catch {
      return new Response(
        JSON.stringify({ success: false, error: "JSON invalid" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const {
      psychologistId,
      bookingDate,
      bookingTime,
      serviceSlug,
      sessionType,
      lastName,
      firstName,
      phone,
      email,
      paymentMethod,
    } = body;

    // Validate all fields
    if (!psychologistId || typeof psychologistId !== "string" || !/^[a-z0-9-]+$/.test(psychologistId)) {
      return new Response(
        JSON.stringify({ success: false, error: "Psiholog invalid" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    if (!bookingDate || typeof bookingDate !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(bookingDate)) {
      return new Response(
        JSON.stringify({ success: false, error: "Dată invalidă" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    if (!bookingTime || typeof bookingTime !== "string" || !/^\d{2}:\d{2}$/.test(bookingTime)) {
      return new Response(
        JSON.stringify({ success: false, error: "Oră invalidă" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    if (!serviceSlug || typeof serviceSlug !== "string" || !/^[a-z0-9-]+$/.test(serviceSlug)) {
      return new Response(
        JSON.stringify({ success: false, error: "Serviciu invalid" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    if (!sessionType || !["fizica", "online"].includes(sessionType)) {
      return new Response(
        JSON.stringify({ success: false, error: "Tip ședință invalid" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    if (!lastName || typeof lastName !== "string" || lastName.trim().length === 0 || lastName.length > 100) {
      return new Response(
        JSON.stringify({ success: false, error: "Nume invalid" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    if (!firstName || typeof firstName !== "string" || firstName.trim().length === 0 || firstName.length > 100) {
      return new Response(
        JSON.stringify({ success: false, error: "Prenume invalid" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const phoneRegex = /^(\+?4)?0[0-9]{9}$/;
    if (!phone || typeof phone !== "string" || !phoneRegex.test(phone.trim())) {
      return new Response(
        JSON.stringify({ success: false, error: "Telefon invalid" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || typeof email !== "string" || !emailRegex.test(email.trim()) || email.length > 255) {
      return new Response(
        JSON.stringify({ success: false, error: "Email invalid" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    if (!paymentMethod || !["card", "transfer"].includes(paymentMethod)) {
      return new Response(
        JSON.stringify({ success: false, error: "Metodă de plată invalidă" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const supabaseServiceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const adminClient = createClient(supabaseUrl, supabaseServiceKey);

    const { error } = await adminClient
      .from("bookings")
      .insert({
        psychologist_id: psychologistId,
        booking_date: bookingDate,
        booking_time: bookingTime,
        service_slug: serviceSlug,
        session_type: sessionType,
        client_last_name: lastName.trim(),
        client_first_name: firstName.trim(),
        client_phone: phone.trim(),
        client_email: email.trim().toLowerCase(),
        payment_method: paymentMethod,
      });

    if (error) {
      if (error.code === "23505") {
        return new Response(
          JSON.stringify({ success: false, error: "Acest interval este deja rezervat" }),
          { status: 409, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }
      console.error("Insert error:", error);
      return new Response(
        JSON.stringify({ success: false, error: "Eroare la salvare" }),
        { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    return new Response(
      JSON.stringify({ success: true }),
      { headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (err) {
    console.error("Error:", err);
    return new Response(
      JSON.stringify({ success: false, error: "Eroare server" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
