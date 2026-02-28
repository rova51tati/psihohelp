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

    // Send confirmation email via Resend
    try {
      function escapeHtml(text: string): string {
        const map: Record<string, string> = {
          '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#x27;',
        };
        return text.replace(/[&<>"']/g, (char) => map[char] || char);
      }
      const RESEND_API_KEY = Deno.env.get("resend");
      if (!RESEND_API_KEY) {
        console.error("Resend API key not configured, skipping confirmation email");
      } else {
        const psychologistNames: Record<string, string> = {
          "voica-denise": "Psiholog Voica Denise",
          "ciorean-vasile": "Psiholog Ciorean Vasile",
        };
        const serviceNames: Record<string, string> = {
          "psihologie-clinica": "Psihologie clinică",
          "consiliere-1-la-1": "Consiliere 1 la 1",
          "ateliere-dezvoltare-personala": "Ateliere de dezvoltare personală",
          "grupuri-suport-adulti": "Grupuri Suport Adulți",
          "consiliere-dependente": "Consiliere în dependențe",
        };

        const pName = psychologistNames[psychologistId] || psychologistId;
        const sName = serviceNames[serviceSlug] || serviceSlug;
        const sessionLabel = sessionType === "online" ? "Ședință online" : "Ședință fizică";

        // Format date nicely
        const dateObj = new Date(bookingDate + "T00:00:00");
        const months = ["ianuarie","februarie","martie","aprilie","mai","iunie","iulie","august","septembrie","octombrie","noiembrie","decembrie"];
        const days = ["Duminică","Luni","Marți","Miercuri","Joi","Vineri","Sâmbătă"];
        const formattedDate = `${days[dateObj.getDay()]}, ${dateObj.getDate()} ${months[dateObj.getMonth()]} ${dateObj.getFullYear()}`;

        // Calculate end time (50 min)
        const [h, m] = bookingTime.split(":").map(Number);
        const totalMin = h * 60 + m + 50;
        const endTime = `${String(Math.floor(totalMin / 60)).padStart(2, "0")}:${String(totalMin % 60).padStart(2, "0")}`;

        const logoUrl = "https://qytcatscrbvsoazfsvuw.supabase.co/storage/v1/object/public/email-assets/logo-eva.png";
        const safeFirstName = escapeHtml(firstName.trim());
        const safePName = escapeHtml(pName);
        const safeSName = escapeHtml(sName);

        const emailHtml = `
<!DOCTYPE html>
<html lang="ro">
<head><meta charset="UTF-8" /></head>
<body style="margin:0;padding:0;background-color:#ffffff;font-family:'Georgia',serif;">
  <div style="max-width:600px;margin:0 auto;padding:32px 24px;">
    
    <div style="text-align:center;margin-bottom:32px;">
      <img src="${logoUrl}" alt="EVA Psihologie" style="height:72px;width:auto;margin:0 auto 12px auto;display:block;" />
      <h1 style="font-size:22px;color:#5c6b5e;margin:0 0 4px 0;">Rezervare confirmată!</h1>
      <p style="font-size:14px;color:#8a8a8a;margin:0;">Mulțumim, ${safeFirstName}! Ședința ta a fost rezervată cu succes.</p>
    </div>

    <div style="background:#f8f7f4;border-radius:12px;padding:28px;margin-bottom:24px;">
      <h2 style="font-size:18px;font-weight:bold;color:#5c6b5e;margin:0 0 20px 0;">Detalii ședință</h2>
      <table style="width:100%;border-collapse:collapse;">
        <tr>
          <td style="font-size:13px;color:#888;padding:8px 0 4px 0;width:120px;vertical-align:top;">Psiholog</td>
          <td style="font-size:15px;color:#3a3a3a;padding:8px 0 4px 0;font-weight:600;">${safePName}</td>
        </tr>
        <tr>
          <td style="font-size:13px;color:#888;padding:8px 0 4px 0;vertical-align:top;">Serviciu</td>
          <td style="font-size:15px;color:#3a3a3a;padding:8px 0 4px 0;font-weight:600;">${safeSName}</td>
        </tr>
        <tr>
          <td style="font-size:13px;color:#888;padding:8px 0 4px 0;vertical-align:top;">Tip ședință</td>
          <td style="font-size:15px;color:#3a3a3a;padding:8px 0 4px 0;">${sessionLabel}</td>
        </tr>
        <tr>
          <td style="font-size:13px;color:#888;padding:8px 0 4px 0;vertical-align:top;">Data</td>
          <td style="font-size:15px;color:#3a3a3a;padding:8px 0 4px 0;font-weight:600;">${formattedDate}</td>
        </tr>
        <tr>
          <td style="font-size:13px;color:#888;padding:8px 0 4px 0;vertical-align:top;">Interval orar</td>
          <td style="font-size:15px;color:#3a3a3a;padding:8px 0 4px 0;font-weight:600;">${bookingTime} — ${endTime}</td>
        </tr>
      </table>
    </div>

    <div style="text-align:center;margin-bottom:24px;">
      <p style="font-size:15px;color:#3a3a3a;font-weight:bold;font-style:italic;margin:0;">
        Plata se va efectua după finalizarea ședinței!
      </p>
    </div>

    <div style="background:#f0f4f0;border-radius:8px;padding:16px;margin-bottom:24px;text-align:center;">
      <p style="font-size:13px;color:#5c6b5e;margin:0;">
        Dacă doriți să anulați sau reprogramați, contactați-ne la<br/>
        <a href="mailto:contact@evapsihologie.vip" style="color:#5c6b5e;font-weight:600;">contact@evapsihologie.vip</a>
      </p>
    </div>

    <hr style="border:none;border-top:1px solid #e5e5e5;margin:24px 0 16px 0;" />
    <div style="text-align:center;">
      <p style="font-size:11px;color:#aaa;margin:0;">
        © EVA Psihologie • Str. Avram Iancu nr. 7, Bistrița
      </p>
    </div>
  </div>
</body>
</html>`;

        const res = await fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${RESEND_API_KEY}`,
          },
          body: JSON.stringify({
            from: "EVA Psihologie <noreply@evapsihologie.vip>",
            to: [email.trim().toLowerCase()],
            subject: `Confirmare rezervare – ${sName} | ${formattedDate}`,
            html: emailHtml,
          }),
        });

        if (!res.ok) {
          const errText = await res.text();
          console.error("Resend confirmation email error:", errText);
        }
      }
    } catch (emailErr) {
      console.error("Failed to send confirmation email:", emailErr);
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
