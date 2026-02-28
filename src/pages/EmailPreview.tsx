import Header from "@/components/Header";
import Footer from "@/components/Footer";

const EmailPreview = () => {
  const logoUrl = "https://qytcatscrbvsoazfsvuw.supabase.co/storage/v1/object/public/email-assets/logo-eva.png";

  const emailHtml = `
<!DOCTYPE html>
<html lang="ro">
<head><meta charset="UTF-8" /></head>
<body style="margin:0;padding:0;background-color:#ffffff;font-family:'Georgia',serif;">
  <div style="max-width:600px;margin:0 auto;padding:32px 24px;">
    
    <div style="text-align:center;margin-bottom:32px;">
      <img src="${logoUrl}" alt="EVA Psihologie" style="height:72px;width:auto;margin:0 auto 12px auto;display:block;" />
      <h1 style="font-size:22px;color:#5c6b5e;margin:0 0 4px 0;">Rezervare confirmată!</h1>
      <p style="font-size:14px;color:#8a8a8a;margin:0;">Mulțumim, Maria! Ședința ta a fost rezervată cu succes.</p>
    </div>

    <div style="background:#f8f7f4;border-radius:12px;padding:28px;margin-bottom:24px;">
      <h2 style="font-size:18px;font-weight:bold;color:#5c6b5e;margin:0 0 20px 0;">Detalii ședință</h2>
      <table style="width:100%;border-collapse:collapse;">
        <tr>
          <td style="font-size:13px;color:#888;padding:8px 0 4px 0;width:120px;vertical-align:top;">Psiholog</td>
          <td style="font-size:15px;color:#3a3a3a;padding:8px 0 4px 0;font-weight:600;">Psiholog Voica Denise</td>
        </tr>
        <tr>
          <td style="font-size:13px;color:#888;padding:8px 0 4px 0;vertical-align:top;">Serviciu</td>
          <td style="font-size:15px;color:#3a3a3a;padding:8px 0 4px 0;font-weight:600;">Consiliere 1 la 1</td>
        </tr>
        <tr>
          <td style="font-size:13px;color:#888;padding:8px 0 4px 0;vertical-align:top;">Tip ședință</td>
          <td style="font-size:15px;color:#3a3a3a;padding:8px 0 4px 0;">Ședință fizică</td>
        </tr>
        <tr>
          <td style="font-size:13px;color:#888;padding:8px 0 4px 0;vertical-align:top;">Data</td>
          <td style="font-size:15px;color:#3a3a3a;padding:8px 0 4px 0;font-weight:600;">Luni, 2 martie 2026</td>
        </tr>
        <tr>
          <td style="font-size:13px;color:#888;padding:8px 0 4px 0;vertical-align:top;">Interval orar</td>
          <td style="font-size:15px;color:#3a3a3a;padding:8px 0 4px 0;font-weight:600;">09:00 — 09:50</td>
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

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />
      <main className="flex-1 pt-24 pb-16">
        <div className="container mx-auto px-4 md:px-6 max-w-3xl">
          <h1 className="font-display text-2xl md:text-3xl font-medium text-foreground mb-2">
            Preview email confirmare rezervare
          </h1>
          <p className="font-body text-muted-foreground mb-8 text-sm">
            Acesta este email-ul pe care clientul îl primește după confirmarea rezervării.
          </p>

          <div className="rounded-xl border border-border shadow-sm overflow-hidden bg-white">
            <iframe
              srcDoc={emailHtml}
              title="Email preview"
              className="w-full border-0"
              style={{ minHeight: 650 }}
            />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default EmailPreview;
