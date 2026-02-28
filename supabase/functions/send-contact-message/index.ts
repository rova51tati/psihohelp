const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

// In-memory rate limiting: max 5 requests per IP per hour
const rateLimitMap = new Map<string, { count: number; resetAt: number }>();
const RATE_LIMIT = 5;
const RATE_WINDOW_MS = 60 * 60 * 1000; // 1 hour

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

function escapeHtml(text: string): string {
  const map: Record<string, string> = {
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#x27;',
  };
  return text.replace(/[&<>"']/g, (char) => map[char] || char);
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
    const RESEND_API_KEY = Deno.env.get("resend");
    if (!RESEND_API_KEY) {
      throw new Error("Resend API key not configured");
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

    const { name, phone, email, message } = body;

    if (!name || !email || !message) {
      return new Response(
        JSON.stringify({ success: false, error: "Câmpurile nume, email și mesaj sunt obligatorii." }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return new Response(
        JSON.stringify({ success: false, error: "Adresa de email nu este validă." }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const safeName = escapeHtml(name);
    const safePhone = phone ? escapeHtml(phone) : "";
    const safeEmail = escapeHtml(email);
    const safeMessage = escapeHtml(message);

    const htmlBody = `
      <div style="font-family: 'Georgia', serif; max-width: 600px; margin: 0 auto; padding: 32px; color: #3a3a3a;">
        <div style="text-align: center; margin-bottom: 32px;">
          <h1 style="font-size: 24px; color: #5c6b5e; margin: 0;">EVA Psihologie</h1>
          <p style="font-size: 14px; color: #8a8a8a; margin-top: 4px;">Mesaj nou prin formularul de contact</p>
        </div>

        <div style="background: #f8f7f4; border-radius: 12px; padding: 28px; margin-bottom: 24px;">
          <h2 style="font-size: 18px; font-weight: bold; color: #5c6b5e; margin: 0 0 20px 0;">Detalii mesaj</h2>
          
          <table style="width: 100%; border-collapse: collapse;">
            <tr>
              <td style="font-size: 13px; color: #888; padding: 8px 0 4px 0; width: 100px; vertical-align: top;">Nume</td>
              <td style="font-size: 15px; color: #3a3a3a; padding: 8px 0 4px 0; font-weight: 600;">${safeName}</td>
            </tr>
            ${safePhone ? `<tr>
              <td style="font-size: 13px; color: #888; padding: 8px 0 4px 0; vertical-align: top;">Telefon</td>
              <td style="font-size: 15px; color: #3a3a3a; padding: 8px 0 4px 0;">${safePhone}</td>
            </tr>` : ""}
            <tr>
              <td style="font-size: 13px; color: #888; padding: 8px 0 4px 0; vertical-align: top;">Email</td>
              <td style="font-size: 15px; color: #3a3a3a; padding: 8px 0 4px 0;">
                <a href="mailto:${safeEmail}" style="color: #5c6b5e;">${safeEmail}</a>
              </td>
            </tr>
          </table>
        </div>

        <div style="margin-bottom: 24px;">
          <h3 style="font-size: 18px; font-weight: bold; color: #5c6b5e; margin: 0 0 12px 0;">Mesaj</h3>
          <div style="background: white; border: 1px solid #e5e5e5; border-radius: 8px; padding: 20px;">
            <p style="font-size: 15px; color: #4a4a4a; line-height: 1.7; margin: 0; white-space: pre-wrap;">${safeMessage}</p>
          </div>
        </div>

        <hr style="border: none; border-top: 1px solid #e5e5e5; margin: 32px 0 16px 0;" />
        
        <div style="text-align: center; margin-bottom: 16px;">
          <img src="https://qytcatscrbvsoazfsvuw.supabase.co/storage/v1/object/public/email-assets/logo-eva.png" alt="EVA Psihologie" style="height: 72px; width: auto; margin: 0 auto 12px auto; display: block;" />
          <p style="font-size: 11px; color: #aaa; margin: 0;">
            © EVA Psihologie • contact@evapsihologie.vip
          </p>
        </div>
      </div>
    `;

    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${RESEND_API_KEY}`,
      },
      body: JSON.stringify({
        from: "EVA Psihologie <noreply@evapsihologie.vip>",
        to: ["contact@evapsihologie.vip"],
        reply_to: email,
        subject: `Mesaj nou de la ${safeName}`,
        html: htmlBody,
      }),
    });

    if (!res.ok) {
      const err = await res.text();
      console.error("Resend error:", err);
      throw new Error(`Failed to send email: ${err}`);
    }

    return new Response(
      JSON.stringify({ success: true }),
      { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (error) {
    console.error("Error:", error);
    return new Response(
      JSON.stringify({ success: false, error: "Eroare server" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
