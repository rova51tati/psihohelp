const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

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

function escapeHtml(text: string): string {
  const map: Record<string, string> = {
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#x27;',
  };
  return text.replace(/[&<>"']/g, (char) => map[char] || char);
}

const categoryLabels: Record<string, string> = {
  exprimare: "Exprimare necorespunzătoare",
  eroare: "Eroare de conținut",
  recomandare: "Recomandare / sugestie",
  altele: "Altele",
};

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
    if (isRateLimited(ip)) {
      return new Response(
        JSON.stringify({ error: "Prea multe cereri. Încearcă mai târziu." }),
        { status: 429, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const { itemTitle, itemType, category, message, email } = await req.json();

    if (!itemTitle || !itemType || !category || !message) {
      return new Response(
        JSON.stringify({ error: "Câmpuri lipsă." }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    if (typeof message !== "string" || message.length > 1000) {
      return new Response(
        JSON.stringify({ error: "Mesajul este prea lung." }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const resendKey = Deno.env.get("resend");
    if (!resendKey) {
      throw new Error("RESEND_KEY is not configured");
    }

    const safeTitle = escapeHtml(String(itemTitle).slice(0, 200));
    const safeType = itemType === "test" ? "Test" : "Joc";
    const safeCategory = escapeHtml(categoryLabels[category] || String(category).slice(0, 100));
    const safeMessage = escapeHtml(String(message).slice(0, 1000));
    const safeEmail = email ? escapeHtml(String(email).slice(0, 255)) : "Nu a fost furnizat";

    const html = `
      <div style="font-family: 'Segoe UI', sans-serif; max-width: 600px; margin: auto; padding: 24px;">
        <h2 style="color: #b91c1c; margin-bottom: 16px;">🚩 Raport nou — ${safeType}</h2>
        <table style="width: 100%; border-collapse: collapse;">
          <tr><td style="padding: 8px 12px; font-weight: 600; color: #374151; border-bottom: 1px solid #e5e7eb;">Tip</td><td style="padding: 8px 12px; border-bottom: 1px solid #e5e7eb;">${safeType}</td></tr>
          <tr><td style="padding: 8px 12px; font-weight: 600; color: #374151; border-bottom: 1px solid #e5e7eb;">Titlu</td><td style="padding: 8px 12px; border-bottom: 1px solid #e5e7eb;">${safeTitle}</td></tr>
          <tr><td style="padding: 8px 12px; font-weight: 600; color: #374151; border-bottom: 1px solid #e5e7eb;">Categorie</td><td style="padding: 8px 12px; border-bottom: 1px solid #e5e7eb;">${safeCategory}</td></tr>
          <tr><td style="padding: 8px 12px; font-weight: 600; color: #374151; border-bottom: 1px solid #e5e7eb;">Email</td><td style="padding: 8px 12px; border-bottom: 1px solid #e5e7eb;">${safeEmail}</td></tr>
        </table>
        <div style="margin-top: 20px; padding: 16px; background: #f9fafb; border-radius: 8px; border: 1px solid #e5e7eb;">
          <p style="font-weight: 600; color: #374151; margin: 0 0 8px 0;">Mesaj:</p>
          <p style="color: #4b5563; margin: 0; white-space: pre-wrap;">${safeMessage}</p>
        </div>
      </div>
    `;

    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${resendKey}`,
      },
      body: JSON.stringify({
        from: "EVA Psihologie <noreply@evapsihologie.vip>",
        to: ["contact@evapsihologie.vip"],
        subject: `🚩 Raport ${safeType}: ${safeTitle}`,
        html,
      }),
    });

    if (!res.ok) {
      const errorBody = await res.text();
      throw new Error(`Resend API error [${res.status}]: ${errorBody}`);
    }

    return new Response(
      JSON.stringify({ success: true }),
      { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (error) {
    console.error("Error sending report:", error);
    return new Response(
      JSON.stringify({ error: "A apărut o eroare. Încearcă din nou." }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
