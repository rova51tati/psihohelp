import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

const ADMIN_EMAIL = "contact@evapsihologie.vip";

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const RESEND_API_KEY = Deno.env.get("resend");
    if (!RESEND_API_KEY) {
      throw new Error("Resend API key not configured");
    }

    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const supabaseKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const supabase = createClient(supabaseUrl, supabaseKey);

    const { clientEmail, testName, score, maxScore, interpretation } = await req.json();

    if (!clientEmail || !testName || score === undefined || !interpretation) {
      return new Response(
        JSON.stringify({ error: "Missing required fields" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // Fetch email template from DB
    const { data: template } = await supabase
      .from("email_templates")
      .select("*")
      .eq("id", "test-results")
      .maybeSingle();

    const subjectTemplate = template?.subject || "Rezultat {{testName}}";
    const headingTemplate = template?.heading || "Rezultat {{testName}}";
    const disclaimer = template?.disclaimer || "Acest rezultat este orientativ și nu înlocuiește consultul cu un profesionist. Pentru o evaluare completă, vă recomandăm să programați o consultație.";
    const ctaText = template?.cta_text || "Programează o consultație";
    const ctaUrl = template?.cta_url || "https://evapsihologie.lovable.app/programare";

    const replacePlaceholders = (text: string) =>
      text
        .replace(/\{\{testName\}\}/g, testName)
        .replace(/\{\{score\}\}/g, String(score))
        .replace(/\{\{maxScore\}\}/g, String(maxScore));

    const subject = replacePlaceholders(subjectTemplate);
    const heading = replacePlaceholders(headingTemplate);

    const htmlBody = `
      <div style="font-family: 'Georgia', serif; max-width: 600px; margin: 0 auto; padding: 32px; color: #3a3a3a;">
        <div style="text-align: center; margin-bottom: 32px;">
          <h1 style="font-size: 24px; color: #5c6b5e; margin: 0;">EVA Psihologie</h1>
          <p style="font-size: 14px; color: #8a8a8a; margin-top: 4px;">Cabinet de psihologie clinică</p>
        </div>

        <div style="background: #f8f7f4; border-radius: 12px; padding: 28px; margin-bottom: 24px;">
          <h2 style="font-size: 20px; color: #5c6b5e; margin: 0 0 16px 0;">${heading}</h2>
          
          <div style="background: white; border-radius: 8px; padding: 20px; margin-bottom: 16px;">
            <p style="font-size: 14px; color: #666; margin: 0 0 8px 0;">Scor total</p>
            <p style="font-size: 28px; font-weight: bold; color: #5c6b5e; margin: 0;">${score}/${maxScore}</p>
          </div>
          
          <div style="background: white; border-radius: 8px; padding: 20px;">
            <p style="font-size: 14px; color: #666; margin: 0 0 8px 0;">Evaluare</p>
            <p style="font-size: 18px; font-weight: 600; color: #5c6b5e; margin: 0;">${interpretation}</p>
          </div>
        </div>

        <div style="background: #fff9e6; border-left: 3px solid #d4a843; padding: 16px; border-radius: 0 8px 8px 0; margin-bottom: 24px;">
          <p style="font-size: 13px; color: #666; margin: 0; line-height: 1.6;">
            ${disclaimer}
          </p>
        </div>

        <div style="text-align: center; margin-top: 24px;">
          <a href="${ctaUrl}" 
             style="display: inline-block; background: #5c6b5e; color: white; padding: 12px 28px; border-radius: 8px; text-decoration: none; font-size: 14px;">
            ${ctaText}
          </a>
        </div>

        <hr style="border: none; border-top: 1px solid #e5e5e5; margin: 32px 0 16px 0;" />
        <p style="font-size: 11px; color: #aaa; text-align: center; margin: 0;">
          Acest email a fost trimis de EVA Psihologie • contact@evapsihologie.vip
        </p>
      </div>
    `;

    // Send to client
    const clientRes = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${RESEND_API_KEY}`,
      },
      body: JSON.stringify({
        from: "EVA Psihologie <noreply@evapsihologie.vip>",
        to: [clientEmail],
        subject,
        html: htmlBody,
      }),
    });

    if (!clientRes.ok) {
      const err = await clientRes.text();
      console.error("Resend client error:", err);
      throw new Error(`Failed to send email to client: ${err}`);
    }

    // Send copy to admin
    const adminRes = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${RESEND_API_KEY}`,
      },
      body: JSON.stringify({
        from: "EVA Psihologie <noreply@evapsihologie.vip>",
        to: [ADMIN_EMAIL],
        subject: `[Copie] ${subject} – ${clientEmail}`,
        html: `<p><strong>Client:</strong> ${clientEmail}</p>${htmlBody}`,
      }),
    });

    if (!adminRes.ok) {
      console.error("Resend admin copy error:", await adminRes.text());
    }

    return new Response(
      JSON.stringify({ success: true }),
      { headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (error) {
    console.error("Error:", error);
    return new Response(
      JSON.stringify({ error: error.message }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
