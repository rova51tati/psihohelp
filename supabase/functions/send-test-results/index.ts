import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

// In-memory rate limiting: max 5 requests per IP per hour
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

const ADMIN_EMAIL = "teste@evapsihologie.vip";

function escapeHtml(text: string): string {
  const map: Record<string, string> = {
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#x27;',
  };
  return text.replace(/[&<>"']/g, (char) => map[char] || char);
}

interface InterpretationContent {
  generalDescription: string;
  conclusions: string[];
  recommendations: string[];
  nextSteps: string[];
}

function getQidsContent(score: number, interpretation: string): InterpretationContent {
  if (score <= 5) {
    return {
      generalDescription: `Ai obținut ${score} puncte din maximum 27. Scorul tău indică absența unei simptomatologii depresive semnificative, ceea ce sugerează o stare emoțională echilibrată.`,
      conclusions: [
        "Nu prezinți simptome depresive semnificative conform criteriilor evaluate",
        "Funcționarea ta zilnică nu pare a fi afectată de simptome depresive",
        "Calitatea somnului, apetitul și nivelul de energie sunt în parametri normali",
        "Capacitatea de concentrare și interesul pentru activități sunt păstrate",
      ],
      recommendations: [
        "Continuă să menții un stil de viață echilibrat și sănătos",
        "Practică activități care îți aduc satisfacție și bucurie",
        "Menține relațiile sociale și conexiunile cu persoanele dragi",
        "Acordă atenție semnalelor corpului și stărilor emoționale",
      ],
      nextSteps: [
        "Continuă să monitorizezi periodic starea ta emoțională",
        "Practică tehnici de gestionare a stresului preventiv",
        "Consultă resursele noastre despre dezvoltare personală și echilibru emoțional",
      ],
    };
  } else if (score <= 10) {
    return {
      generalDescription: `Ai obținut ${score} puncte din maximum 27. Scorul tău indică prezența unor simptome depresive ușoare, care merită atenție dar nu sunt de natură severă.`,
      conclusions: [
        "Prezinți simptome depresive ușoare care pot afecta parțial activitățile zilnice",
        "Este posibil să observi modificări subtile în somn, apetit sau nivel de energie",
        "Starea ta emoțională poate fluctua, cu perioade de tristețe sau lipsă de motivație",
        "Capacitatea de funcționare este în mare parte păstrată",
      ],
      recommendations: [
        "Acordă mai multă atenție rutinei de somn și menține un program regulat",
        "Încorporează activitate fizică moderată în rutina zilnică",
        "Vorbește cu cineva de încredere despre ceea ce simți",
        "Consideră programarea unei consultații cu un specialist pentru o evaluare mai detaliată",
      ],
      nextSteps: [
        "Monitorizează evoluția simptomelor în următoarele 2-4 săptămâni",
        "Ține un jurnal al stărilor emoționale pentru a identifica tiparele",
        "Programează o consultație cu un psiholog pentru o evaluare profesională",
      ],
    };
  } else if (score <= 15) {
    return {
      generalDescription: `Ai obținut ${score} puncte din maximum 27. Scorul tău indică prezența unor simptome depresive moderate care necesită atenție profesională.`,
      conclusions: [
        "Simptomele depresive moderate pot afecta semnificativ activitățile zilnice",
        "Este probabil să experimentezi dificultăți în mai multe domenii ale vieții",
        "Modificările în somn, apetit și energie sunt notabile",
        "Concentrarea și motivația pot fi considerabil reduse",
      ],
      recommendations: [
        "Este recomandat să consulți un specialist în sănătate mintală cât mai curând",
        "Nu ezita să ceri ajutor – depresia moderată răspunde foarte bine la tratament",
        "Menține contactul social chiar dacă nu simți dorința",
        "Evită deciziile importante în această perioadă, dacă este posibil",
      ],
      nextSteps: [
        "Programează o consultație cu un psiholog sau psihoterapeut în următoarele zile",
        "Discută cu medicul tău de familie despre simptomele experimentate",
        "Contactează-ne pentru o evaluare completă și un plan personalizat de intervenție",
      ],
    };
  } else {
    return {
      generalDescription: `Ai obținut ${score} puncte din maximum 27. Scorul tău indică prezența unor simptome depresive severe care necesită atenție profesională imediată.`,
      conclusions: [
        "Simptomele depresive severe afectează semnificativ calitatea vieții",
        "Funcționarea zilnică este considerabil perturbată în mai multe domenii",
        "Este important să știi că depresia severă este o condiție tratabilă",
        "Nu ești singur/ă – există ajutor profesional disponibil",
      ],
      recommendations: [
        "Solicită ajutor profesional de urgență – nu amâna",
        "Vorbește cu o persoană de încredere despre ceea ce treci",
        "Contactează Telefonul Sufletului (116 123) dacă simți nevoia de sprijin imediat",
        "Evită izolarea și încearcă să menții contactul cu persoanele apropiate",
      ],
      nextSteps: [
        "Programează o consultație de urgență cu un specialist în sănătate mintală",
        "Contactează-ne imediat la contact@evapsihologie.vip sau prin formularul de rezervare",
        "Dacă ai gânduri de autodistrugere, sună la 116 123 (Telefonul Sufletului) sau 112",
      ],
    };
  }
}

function getRosenbergContent(score: number, interpretation: string): InterpretationContent {
  if (score >= 25) {
    return {
      generalDescription: `Ai obținut ${score} puncte din maximum 30. Rezultatul tău indică un nivel ridicat al stimei de sine, ceea ce sugerează că ai o imagine de sine pozitivă și echilibrată.`,
      conclusions: [
        "Demonstrezi o capacitate remarcabilă de a-ți recunoaște și aprecia calitățile personale",
        "Abordezi provocările cu încredere și ai tendința de a vedea obstacolele ca oportunități de creștere",
        "Manifești reziliență în fața feedback-ului și critică, păstrându-ți echilibrul emoțional",
        "Ai dezvoltat abilitatea de a-ți susține punctul de vedere, menținând în același timp respect pentru perspectivele altora",
      ],
      recommendations: [
        "Continuă să-ți cultivi relațiile pozitive care îți susțin și reflectă valoarea personală",
        "Stabilește-ți obiective ambițioase dar realiste, folosindu-te de încrederea în forțele proprii",
        "Practică exerciții de autoreflecție regulat pentru a-ți menține și consolida nivelul actual al stimei de sine",
        "Dezvoltă-ți în continuare abilitățile, valorificându-ți capacitatea naturală de a inspira încredere",
      ],
      nextSteps: [
        "Ține un jurnal săptămânal al realizărilor și momentelor de creștere personală",
        "Stabilește-ți 2-3 obiective de dezvoltare personală pentru următoarele 3 luni",
        "Consultă resursele noastre despre dezvoltarea inteligenței emoționale și dezvoltare personală",
      ],
    };
  } else if (score >= 15) {
    return {
      generalDescription: `Ai obținut ${score} puncte din maximum 30. Rezultatul tău indică un nivel normal al stimei de sine, cu potențial de îmbunătățire în anumite domenii.`,
      conclusions: [
        "Ai o percepție generală echilibrată asupra propriei persoane",
        "Există momente în care te poți simți nesigur/ă, dar în general te apreciezi",
        "Capacitatea ta de a face față provocărilor este adecvată, cu fluctuații ocazionale",
        "Relația cu propria persoană are o bază solidă pe care poți construi",
      ],
      recommendations: [
        "Identifică și contestă gândurile autocritice atunci când apar",
        "Celebrează micile realizări zilnice – fiecare pas contează",
        "Înconjoară-te de persoane care te susțin și te apreciază",
        "Consideră un program de dezvoltare personală sau consiliere pentru a-ți consolida stima de sine",
      ],
      nextSteps: [
        "Practică zilnic o afirmație pozitivă despre tine",
        "Explorează activități noi care să-ți consolideze încrederea în sine",
        "Programează o ședință de consiliere pentru strategii personalizate de dezvoltare",
      ],
    };
  } else {
    return {
      generalDescription: `Ai obținut ${score} puncte din maximum 30. Rezultatul tău indică un nivel scăzut al stimei de sine, ceea ce sugerează că te confrunți cu dificultăți în aprecierea propriei valori.`,
      conclusions: [
        "Este posibil să fii excesiv de critic/ă cu tine și să minimizezi realizările tale",
        "Gândurile negative despre propria persoană pot afecta deciziile și relațiile tale",
        "Stima de sine scăzută nu reflectă realitatea – reflectă doar o perspectivă distorsionată",
        "Este important să știi că stima de sine poate fi îmbunătățită cu sprijin adecvat",
      ],
      recommendations: [
        "Solicită ajutorul unui psiholog sau psihoterapeut – stima de sine răspunde foarte bine la intervenție",
        "Începe să observi și notezi calitățile și realizările tale, oricât de mici",
        "Limitează comparațiile cu ceilalți – fiecare persoană are propriul parcurs",
        "Practică auto-compasiunea: vorbește-ți așa cum i-ai vorbi unui prieten drag",
      ],
      nextSteps: [
        "Programează o consultație cu un specialist pentru o evaluare detaliată",
        "Începe un jurnal al calităților și realizărilor tale zilnice",
        "Contactează-ne pentru a discuta despre opțiunile de consiliere disponibile",
      ],
    };
  }
}

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const clientIp = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
    if (isRateLimited(clientIp)) {
      return new Response(
        JSON.stringify({ error: "Prea multe cereri. Încercați din nou mai târziu." }),
        { status: 429, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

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

    // Get interpretation-specific content
    let content: InterpretationContent;
    if (testName.toLowerCase().includes("qids")) {
      content = getQidsContent(score, interpretation);
    } else {
      content = getRosenbergContent(score, interpretation);
    }

    // Fetch email template from DB
    const { data: template } = await supabase
      .from("email_templates")
      .select("*")
      .eq("id", "test-results")
      .maybeSingle();

    const subjectTemplate = template?.subject || "Rezultat {{testName}}";
    const headingTemplate = template?.heading || "Rezultat {{testName}}";
    const disclaimer = template?.disclaimer || "Acest test are un rol strict informativ și educațional. Rezultatele obținute nu reprezintă un diagnostic psihologic și nu pot substitui o evaluare clinică sau o consultație realizată de un specialist în sănătate mintală (psiholog, psihoterapeut sau psihiatru).";
    const ctaText = template?.cta_text || "Rezervă o ședință →";
    const ctaUrl = template?.cta_url || "https://evapsihologie.vip/rezervare";

    const replacePlaceholders = (text: string) =>
      text
        .replace(/\{\{testName\}\}/g, testName)
        .replace(/\{\{score\}\}/g, String(score))
        .replace(/\{\{maxScore\}\}/g, String(maxScore));

    const subject = escapeHtml(replacePlaceholders(subjectTemplate));
    const heading = escapeHtml(replacePlaceholders(headingTemplate));
    const safeDisclaimer = escapeHtml(disclaimer);
    const safeCtaText = escapeHtml(ctaText);
    let safeCtaUrl = ctaUrl;
    try { new URL(safeCtaUrl); } catch { safeCtaUrl = "https://evapsihologie.vip/rezervare"; }

    const bulletStyle = `style="font-size: 14px; color: #4a4a4a; margin: 0 0 8px 0; padding-left: 4px; line-height: 1.6;"`;
    const sectionTitleStyle = `style="font-size: 18px; font-weight: bold; color: #5c6b5e; margin: 24px 0 12px 0;"`;

    const conclusionsBullets = content.conclusions.map(c => `<li ${bulletStyle}>${c}</li>`).join("\n");
    const recommendationsBullets = content.recommendations.map(r => `<li ${bulletStyle}>${r}</li>`).join("\n");
    const nextStepsBullets = content.nextSteps.map(n => `<li ${bulletStyle}>${n}</li>`).join("\n");

    const htmlBody = `
      <div style="font-family: 'Georgia', serif; max-width: 600px; margin: 0 auto; padding: 32px; color: #3a3a3a;">
        <div style="text-align: center; margin-bottom: 32px;">
          <h1 style="font-size: 24px; color: #5c6b5e; margin: 0;">EVA Psihologie</h1>
          <p style="font-size: 14px; color: #8a8a8a; margin-top: 4px;">Servicii profesionale de psihologie</p>
        </div>

        <p style="font-size: 15px; color: #555; line-height: 1.6; margin-bottom: 8px;">
          Îți mulțumim că ai completat testul <em>${testName}</em> pe site-ul nostru. Sperăm că acest test te va ajuta să înveți mai multe despre tine.
        </p>
        <p style="font-size: 15px; color: #555; line-height: 1.6; margin-bottom: 24px;">
          Mai jos găsești detaliat rezultatul.
        </p>

        <h2 style="font-size: 20px; font-weight: bold; color: #5c6b5e; text-align: center; margin: 0 0 16px 0;">
          ${heading}
        </h2>

        <div style="background: #f8f7f4; border-radius: 12px; padding: 28px; margin-bottom: 24px;">
          <h3 ${sectionTitleStyle}>Rezultate Generale</h3>
          
          <div style="background: white; border-radius: 8px; padding: 20px; margin-bottom: 16px;">
            <p style="font-size: 14px; color: #666; margin: 0 0 8px 0;">Scor total</p>
            <p style="font-size: 28px; font-weight: bold; color: #5c6b5e; margin: 0;">${score}/${maxScore}</p>
          </div>
          
          <div style="background: white; border-radius: 8px; padding: 20px; margin-bottom: 16px;">
            <p style="font-size: 14px; color: #666; margin: 0 0 8px 0;">Evaluare</p>
            <p style="font-size: 18px; font-weight: 600; color: #5c6b5e; margin: 0;">${interpretation}</p>
          </div>

          <p style="font-size: 14px; color: #4a4a4a; line-height: 1.7; margin: 12px 0 0 0;">
            ${content.generalDescription}
          </p>
        </div>

        <!-- Concluzii Cheie -->
        <div style="margin-bottom: 24px;">
          <h3 ${sectionTitleStyle}>Concluzii Cheie</h3>
          <ul style="padding-left: 20px; margin: 0;">
            ${conclusionsBullets}
          </ul>
        </div>

        <!-- Recomandări -->
        <div style="margin-bottom: 24px;">
          <h3 ${sectionTitleStyle}>Recomandări</h3>
          <p style="font-size: 14px; color: #555; line-height: 1.6; margin: 0 0 12px 0;">
            Având în vedere rezultatul tău, îți recomandăm următoarele strategii:
          </p>
          <ul style="padding-left: 20px; margin: 0;">
            ${recommendationsBullets}
          </ul>
        </div>

        <!-- Pașii Următori -->
        <div style="margin-bottom: 24px;">
          <h3 ${sectionTitleStyle}>Pașii Următori</h3>
          <p style="font-size: 14px; color: #555; line-height: 1.6; margin: 0 0 12px 0;">
            Iată ce poți face în continuare:
          </p>
          <ul style="padding-left: 20px; margin: 0;">
            ${nextStepsBullets}
          </ul>
        </div>

        <div style="text-align: center; margin: 32px 0;">
          <a href="${safeCtaUrl}" 
             style="display: inline-block; background: #5c6b5e; color: white; padding: 14px 32px; border-radius: 8px; text-decoration: none; font-size: 15px; font-weight: 600; letter-spacing: 0.5px;">
            ${safeCtaText}
          </a>
        </div>

        <div style="background: #fff9e6; border-left: 3px solid #d4a843; padding: 16px; border-radius: 0 8px 8px 0; margin-bottom: 24px;">
          <p style="font-size: 13px; color: #666; margin: 0; line-height: 1.6; font-style: italic; text-align: center;">
            ${safeDisclaimer}
          </p>
        </div>

        <hr style="border: none; border-top: 1px solid #e5e5e5; margin: 32px 0 16px 0;" />
        
        <div style="text-align: center; margin-bottom: 16px;">
          <img src="https://qytcatscrbvsoazfsvuw.supabase.co/storage/v1/object/public/email-assets/logo-eva.png" alt="EVA Psihologie" style="height: 72px; width: auto; margin: 0 auto 12px auto; display: block;" />
          <p style="font-size: 13px; color: #5c6b5e; margin: 0 0 4px 0; font-weight: 600;">Cu drag,</p>
          <p style="font-size: 13px; color: #5c6b5e; margin: 0 0 2px 0;">Echipa EVA Psihologie</p>
          <p style="font-size: 12px; color: #8a8a8a; margin: 0; font-style: italic;">Servicii profesionale de psihologie</p>
        </div>

        <p style="font-size: 11px; color: #aaa; text-align: center; margin: 0;">
          © EVA Psihologie • contact@evapsihologie.vip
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
        html: `<p><strong>Client:</strong> ${escapeHtml(clientEmail)}</p>${htmlBody}`,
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
      JSON.stringify({ error: "Eroare server" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
