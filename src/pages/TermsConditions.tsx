import { useEffect } from "react";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const TermsConditions = () => {
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, []);

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />
      <main className="flex-1 pt-24">
        <div className="container mx-auto px-6 py-16">
          <div className="max-w-4xl mx-auto">
            <h1 className="font-display text-4xl md:text-5xl font-medium text-foreground mb-8">
              Termeni și Condiții
            </h1>
            
            <p className="font-body text-muted-foreground mb-8">
              Ultima actualizare: 1 februarie 2025
            </p>

            <div className="prose prose-lg max-w-none font-body text-foreground/90">
              
              {/* Introducere */}
              <section className="mb-12">
                <h2 className="font-display text-2xl font-medium text-foreground mb-4">
                  1. Informații Generale
                </h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                  Prezentele Termeni și Condiții reglementează relația dintre Societate Civilă Profesională de Psihologie 
                  Voica și Ciorean (EVA Psihologie. Servicii Profesionale de Psihologie), denumit în continuare 
                  "Cabinet", "noi" sau "furnizorul de servicii", și persoanele care utilizează serviciile noastre 
                  de psihologie și consiliere psihologică (denumite în continuare "client", "beneficiar" sau "dumneavoastră").
                </p>
                <div className="bg-secondary/30 rounded-lg p-6 mb-4">
                  <p className="text-muted-foreground leading-relaxed mb-2">
                    <strong className="text-foreground">Denumire:</strong> Societate Civilă Profesională de Psihologie Voica și Ciorean (EVA Psihologie. Servicii Profesionale de Psihologie)
                  </p>
                  <p className="text-muted-foreground leading-relaxed mb-2">
                    <strong className="text-foreground">CIF:</strong> 51420807
                  </p>
                  <p className="text-muted-foreground leading-relaxed mb-2">
                    <strong className="text-foreground">Sediu:</strong> Str. Avram Iancu nr. 7, Mun. Bistrița, Jud. Bistrița-Năsăud
                  </p>
                  <p className="text-muted-foreground leading-relaxed">
                    <strong className="text-foreground">Email:</strong>{" "}
                     <a href="mailto:contact@evapsihologie.vip" className="text-primary hover:underline">
                      contact@evapsihologie.vip
                    </a>
                  </p>
                </div>
                <p className="text-muted-foreground leading-relaxed">
                  Prin utilizarea serviciilor noastre, confirmați că ați citit, înțeles și acceptat acești Termeni 
                  și Condiții în integralitate.
                </p>
              </section>

              {/* Definiții */}
              <section className="mb-12">
                <h2 className="font-display text-2xl font-medium text-foreground mb-4">
                  2. Definiții
                </h2>
                <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
                  <li><strong className="text-foreground">Servicii de psihologie:</strong> evaluare psihologică, consiliere individuală, grupuri de suport, ateliere de dezvoltare personală și orice alte servicii oferite de Cabinet</li>
                  <li><strong className="text-foreground">Ședință:</strong> o întâlnire programată între client și psiholog, în format fizic sau online</li>
                  <li><strong className="text-foreground">Psiholog:</strong> profesionist autorizat să practice psihologia conform legislației române, înregistrat la Colegiul Psihologilor din România</li>
                  <li><strong className="text-foreground">Contract terapeutic:</strong> acordul verbal sau scris dintre psiholog și client privind obiectivele și modalitatea de desfășurare a procesului de consiliere</li>
                </ul>
              </section>

              {/* Serviciile oferite */}
              <section className="mb-12">
                <h2 className="font-display text-2xl font-medium text-foreground mb-4">
                  3. Serviciile Oferite
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Cabinetul oferă următoarele categorii de servicii de psihologie și consiliere:
                </p>
                <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
                  <li>Psihologie clinică - evaluare și testare psihologică</li>
                  <li>Consiliere psihologică individuală (1 la 1)</li>
                  <li>Ateliere de dezvoltare personală pentru copii și adolescenți</li>
                  <li>Grupuri de suport pentru adulți</li>
                  <li>Consiliere în dependențe</li>
                  <li>Ședințe online</li>
                </ul>
                <p className="text-muted-foreground leading-relaxed mt-4">
                  Serviciile de psihologie nu reprezintă tratament medical și nu înlocuiesc consultația medicală 
                  sau tratamentul psihiatric atunci când acestea sunt necesare.
                </p>
              </section>

              {/* Programări */}
              <section className="mb-12">
                <h2 className="font-display text-2xl font-medium text-foreground mb-4">
                  4. Programări și Anulări
                </h2>
                <div className="space-y-4">
                  <div className="bg-primary/5 rounded-lg p-4">
                    <h3 className="font-display text-lg font-medium text-foreground mb-2">
                      4.1. Programarea ședințelor
                    </h3>
                    <p className="text-muted-foreground text-sm">
                      Programările se pot realiza telefonic, prin email sau prin formularul de contact de pe site. 
                      Confirmarea programării se face de către Cabinet prin telefon, email sau SMS.
                    </p>
                  </div>
                  <div className="bg-primary/5 rounded-lg p-4">
                    <h3 className="font-display text-lg font-medium text-foreground mb-2">
                      4.2. Anularea sau reprogramarea
                    </h3>
                    <p className="text-muted-foreground text-sm">
                      Clientul are obligația de a anunța anularea sau reprogramarea unei ședințe cu minimum 
                      <strong> 24 de ore înainte</strong> de ora programată. Neprezentarea la ședință sau anularea 
                      cu mai puțin de 24 de ore poate atrage plata integrală a ședinței.
                    </p>
                  </div>
                  <div className="bg-primary/5 rounded-lg p-4">
                    <h3 className="font-display text-lg font-medium text-foreground mb-2">
                      4.3. Întârzieri
                    </h3>
                    <p className="text-muted-foreground text-sm">
                      Timpul pierdut prin întârzierea clientului nu va fi recuperat, ședința încheindu-se la ora 
                      stabilită inițial. Dacă psihologul întârzie, timpul pierdut va fi recuperat sau ședința 
                      va fi reprogramată.
                    </p>
                  </div>
                </div>
              </section>

              {/* Tarife și plăți */}
              <section className="mb-12">
                <h2 className="font-display text-2xl font-medium text-foreground mb-4">
                  5. Tarife și Modalități de Plată
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Tarifele pentru serviciile de psihologie sunt comunicate clientului înainte de începerea 
                  colaborării și pot fi consultate la cerere.
                </p>
                <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
                  <li>Plata se efectuează la sfârșitul fiecărei ședințe sau în avans, conform înțelegerii</li>
                  <li>Modalități de plată acceptate: numerar, transfer bancar</li>
                  <li>La cerere, se eliberează factură fiscală pentru serviciile prestate</li>
                  <li>Tarifele pot fi modificate, noile tarife aplicându-se ședințelor ulterioare notificării</li>
                </ul>
              </section>

              {/* Confidențialitate */}
              <section className="mb-12">
                <h2 className="font-display text-2xl font-medium text-foreground mb-4">
                  6. Confidențialitatea și Secretul Profesional
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Psihologul are obligația de a păstra confidențialitatea tuturor informațiilor obținute în 
                  cadrul relației profesionale, conform Codului Deontologic al Psihologului și legislației în vigoare.
                </p>
                <div className="bg-secondary/30 rounded-lg p-6">
                  <h3 className="font-display text-lg font-medium text-foreground mb-3">
                    Excepții de la confidențialitate:
                  </h3>
                  <ul className="list-disc list-inside text-muted-foreground space-y-2">
                    <li>Când există un risc iminent pentru viața clientului sau a altora</li>
                    <li>Când legea impune dezvăluirea (ex: cazuri de abuz, dispoziții ale instanței)</li>
                    <li>Cu acordul explicit și în scris al clientului</li>
                    <li>În cazul minorilor, informațiile relevante pot fi comunicate părinților/tutorilor legali</li>
                  </ul>
                </div>
                <p className="text-muted-foreground leading-relaxed mt-4">
                  Pentru detalii complete privind prelucrarea datelor personale, consultați{" "}
                  <Link to="/politica-confidentialitate" className="text-primary hover:underline">
                    Politica de Confidențialitate
                  </Link>.
                </p>
              </section>

              {/* Obligațiile părților */}
              <section className="mb-12">
                <h2 className="font-display text-2xl font-medium text-foreground mb-4">
                  7. Obligațiile Părților
                </h2>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-primary/5 rounded-lg p-6">
                    <h3 className="font-display text-lg font-medium text-foreground mb-3">
                      Obligațiile Cabinetului:
                    </h3>
                    <ul className="list-disc list-inside text-muted-foreground space-y-2 text-sm">
                      <li>Să furnizeze servicii profesionale conform standardelor etice</li>
                      <li>Să păstreze confidențialitatea informațiilor</li>
                      <li>Să respecte programările stabilite</li>
                      <li>Să informeze clientul despre metodele utilizate</li>
                      <li>Să refere clientul către alți specialiști când este necesar</li>
                    </ul>
                  </div>
                  <div className="bg-primary/5 rounded-lg p-6">
                    <h3 className="font-display text-lg font-medium text-foreground mb-3">
                      Obligațiile Clientului:
                    </h3>
                    <ul className="list-disc list-inside text-muted-foreground space-y-2 text-sm">
                      <li>Să furnizeze informații corecte și complete</li>
                      <li>Să respecte programările și politica de anulare</li>
                      <li>Să achite tarifele convenite</li>
                      <li>Să comunice orice schimbare relevantă pentru proces</li>
                      <li>Să participe activ la procesul terapeutic</li>
                    </ul>
                  </div>
                </div>
              </section>

              {/* Consimțământ minori */}
              <section className="mb-12">
                <h2 className="font-display text-2xl font-medium text-foreground mb-4">
                  8. Consimțământul pentru Minori
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Pentru clienții minori (sub 18 ani), se aplică următoarele prevederi:
                </p>
                <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
                  <li>Este necesar consimțământul scris al ambilor părinți sau al tutorelui legal</li>
                  <li>Părinții/tutorii au dreptul de a fi informați despre evoluția generală a procesului</li>
                  <li>Anumite informații sensibile comunicate de minor pot rămâne confidențiale, în interesul superior al copilului</li>
                  <li>Pentru adolescenți (14-18 ani), gradul de implicare a părinților se stabilește de comun acord</li>
                </ul>
              </section>

              {/* Ședințe online */}
              <section className="mb-12">
                <h2 className="font-display text-2xl font-medium text-foreground mb-4">
                  9. Ședințe Online
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Pentru ședințele desfășurate online, se aplică următoarele condiții suplimentare:
                </p>
                <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
                  <li>Clientul este responsabil pentru asigurarea unui spațiu privat și a unei conexiuni stabile la internet</li>
                  <li>Se utilizează platforme securizate pentru comunicare video</li>
                  <li>Nu se înregistrează ședințele fără acordul ambelor părți</li>
                  <li>În cazul unor probleme tehnice majore, ședința poate fi reprogramată</li>
                  <li>Tarifele pentru ședințele online sunt identice cu cele pentru ședințele fizice</li>
                </ul>
              </section>

              {/* Limitări */}
              <section className="mb-12">
                <h2 className="font-display text-2xl font-medium text-foreground mb-4">
                  10. Limitări și Excluderi de Răspundere
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Serviciile de psihologie și consiliere:
                </p>
                <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
                  <li>Nu garantează rezultate specifice, acestea depinzând de implicarea clientului și de alți factori</li>
                  <li>Nu înlocuiesc tratamentul medical sau psihiatric</li>
                  <li>Nu reprezintă servicii de urgență - în situații de criză, contactați serviciile de urgență (112)</li>
                  <li>Nu includ prescrierea de medicamente</li>
                </ul>
                <p className="text-muted-foreground leading-relaxed mt-4">
                  Cabinetul nu își asumă răspunderea pentru deciziile luate de client în afara ședințelor sau 
                  pentru consecințele nerespectării recomandărilor profesionale.
                </p>
              </section>

              {/* Încetarea colaborării */}
              <section className="mb-12">
                <h2 className="font-display text-2xl font-medium text-foreground mb-4">
                  11. Încetarea Colaborării
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Colaborarea poate înceta:
                </p>
                <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
                  <li>La cererea clientului, în orice moment</li>
                  <li>La finalizarea obiectivelor stabilite</li>
                  <li>Prin decizia psihologului, când consideră că nu mai poate oferi servicii adecvate clientului</li>
                  <li>În caz de neplată sau nerespectare repetată a programărilor</li>
                </ul>
                <p className="text-muted-foreground leading-relaxed mt-4">
                  La încetarea colaborării, psihologul poate oferi recomandări pentru continuarea procesului 
                  cu un alt specialist, dacă este cazul.
                </p>
              </section>

              {/* Reclamații */}
              <section className="mb-12">
                <h2 className="font-display text-2xl font-medium text-foreground mb-4">
                  12. Reclamații și Soluționarea Disputelor
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Pentru orice nemulțumire legată de serviciile oferite:
                </p>
                <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
                  <li>În primul rând, vă încurajăm să discutați direct cu psihologul pentru clarificare</li>
                  <li>Reclamațiile scrise pot fi adresate la adresa de email a Cabinetului</li>
                  <li>Pentru aspecte deontologice, vă puteți adresa Colegiului Psihologilor din România</li>
                  <li>Disputele se soluționează pe cale amiabilă sau, în ultimă instanță, de instanțele competente din România</li>
                </ul>
              </section>

              {/* Proprietate intelectuală */}
              <section className="mb-12">
                <h2 className="font-display text-2xl font-medium text-foreground mb-4">
                  13. Proprietate Intelectuală
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  Toate materialele de pe acest site (texte, imagini, logo-uri) sunt proprietatea Societății Civile Profesionale 
                  de Psihologie Voica și Ciorean (EVA Psihologie. Servicii Profesionale de Psihologie) 
                  și sunt protejate de legile privind drepturile de autor. Reproducerea, copierea sau utilizarea 
                  acestor materiale fără acordul scris al Cabinetului este interzisă.
                </p>
              </section>

              {/* Legislație aplicabilă */}
              <section className="mb-12">
                <h2 className="font-display text-2xl font-medium text-foreground mb-4">
                  14. Legislația Aplicabilă
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Prezentele Termeni și Condiții sunt guvernate de legislația română, incluzând:
                </p>
                <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
                  <li>Legea nr. 213/2004 privind exercitarea profesiei de psiholog cu drept de liberă practică</li>
                  <li>Codul Deontologic al Psihologului din România</li>
                  <li>Regulamentul (UE) 2016/679 privind protecția datelor (<Link to="/politica-confidentialitate#gdpr" className="text-primary hover:underline">GDPR</Link>)</li>
                  <li>Codul Civil și Codul de Procedură Civilă din România</li>
                  <li>OUG nr. 34/2014 privind drepturile consumatorilor</li>
                </ul>
              </section>

              {/* Modificări */}
              <section className="mb-12">
                <h2 className="font-display text-2xl font-medium text-foreground mb-4">
                  15. Modificări ale Termenilor și Condițiilor
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  Ne rezervăm dreptul de a modifica acești Termeni și Condiții în orice moment. Versiunea 
                  actualizată va fi publicată pe această pagină, cu indicarea datei ultimei modificări. 
                  Continuarea utilizării serviciilor noastre după publicarea modificărilor constituie 
                  acceptarea noilor termeni.
                </p>
              </section>

              {/* Contact */}
              <section className="mb-12">
                <h2 className="font-display text-2xl font-medium text-foreground mb-4">
                  16. Contact
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Pentru întrebări sau clarificări privind acești Termeni și Condiții, ne puteți contacta la:
                </p>
                <div className="bg-secondary/30 rounded-lg p-6">
                  <p className="text-muted-foreground leading-relaxed mb-2">
                    <strong className="text-foreground">Email:</strong>{" "}
                     <a href="mailto:contact@evapsihologie.vip" className="text-primary hover:underline">
                      contact@evapsihologie.vip
                    </a>
                  </p>
                  <p className="text-muted-foreground leading-relaxed mb-2">
                    <strong className="text-foreground">Telefon:</strong>{" "}
                    <a href="tel:+40755913803" className="text-primary hover:underline">
                      0755 913 803
                    </a>
                  </p>
                  <p className="text-muted-foreground leading-relaxed">
                    <strong className="text-foreground">Adresă:</strong> Str. Avram Iancu nr. 7, Mun. Bistrița, Jud. Bistrița-Năsăud
                  </p>
                </div>
              </section>

            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default TermsConditions;
