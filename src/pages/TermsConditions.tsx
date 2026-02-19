import { useEffect } from "react";
import { Link } from "react-router-dom";
import { Facebook, Instagram } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useServicePrices } from "@/hooks/use-service-prices";

const TikTokIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
  </svg>
);

const TermsConditions = () => {
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, []);

  const { data: servicePrices = [], isLoading: pricesLoading } = useServicePrices();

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
              Ultima actualizare: 19 februarie 2025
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
                  <p className="text-muted-foreground leading-relaxed mb-2">
                    <strong className="text-foreground">Telefon:</strong>{" "}
                    <a href="tel:+40755913803" className="text-primary hover:underline">0755 913 803</a>
                  </p>
                  <p className="text-muted-foreground leading-relaxed mb-2">
                    <strong className="text-foreground">Email:</strong>{" "}
                    <a href="mailto:contact@evapsihologie.vip" className="text-primary hover:underline">
                      contact@evapsihologie.vip
                    </a>
                  </p>
                  <p className="text-muted-foreground leading-relaxed">
                    <strong className="text-foreground">Website:</strong>{" "}
                    <a href="https://evapsihologie.vip" className="text-primary hover:underline">evapsihologie.vip</a>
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
                  Cabinetul oferă următoarele categorii de servicii de psihologie și consiliere, prestate de
                  psihologi autorizați înregistrați la Colegiul Psihologilor din România:
                </p>
                <div className="overflow-x-auto mb-4">
                  <table className="w-full text-sm border-collapse">
                    <thead>
                      <tr className="bg-primary/10">
                        <th className="text-left font-display font-medium text-foreground px-4 py-3 rounded-tl-lg">Serviciu</th>
                        <th className="text-center font-display font-medium text-foreground px-4 py-3">Durată</th>
                        <th className="text-center font-display font-medium text-foreground px-4 py-3 rounded-tr-lg">Tarif</th>
                      </tr>
                    </thead>
                    <tbody>
                      {pricesLoading ? (
                        <tr>
                          <td colSpan={3} className="text-muted-foreground px-4 py-3 text-center">Se încarcă tarifele...</td>
                        </tr>
                      ) : (
                        servicePrices.map((s, i) => (
                          <tr key={s.slug} className={i % 2 === 0 ? "bg-secondary/10" : "bg-transparent"}>
                            <td className="text-muted-foreground px-4 py-3">{s.title}</td>
                            <td className="text-muted-foreground px-4 py-3 text-center">{s.duration} min</td>
                            <td className="text-foreground font-medium px-4 py-3 text-center">{s.price} RON</td>
                          </tr>
                        ))
                      )}
                      <tr className={servicePrices.length % 2 === 0 ? "bg-secondary/10" : "bg-transparent"}>
                        <td className="text-muted-foreground px-4 py-3">Ședințe online</td>
                        <td className="text-muted-foreground px-4 py-3 text-center">50 min</td>
                        <td className="text-foreground font-medium px-4 py-3 text-center">tarif identic cu cel fizic</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p className="text-muted-foreground leading-relaxed">
                  Serviciile de psihologie nu reprezintă tratament medical și nu înlocuiesc consultația medicală
                  sau tratamentul psihiatric atunci când acestea sunt necesare.
                </p>
              </section>

              {/* Echipa */}
              <section className="mb-12">
                <h2 className="font-display text-2xl font-medium text-foreground mb-4">
                  4. Echipa Profesională
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Serviciile sunt prestate de psihologi clinicieni autorizați, membri ai Colegiului Psihologilor din România:
                </p>
                <div className="grid md:grid-cols-2 gap-4 mb-4">
                  <div className="bg-primary/5 rounded-lg p-5">
                    <h3 className="font-display text-lg font-medium text-foreground mb-2">Psiholog Clinician Voica Denise</h3>
                    <ul className="list-disc list-inside text-muted-foreground space-y-1 text-sm">
                      <li>Licență în Psihologie Clinică</li>
                      <li>Master în Psihologie Clinică și Tehnici de Intervenție prin Consiliere și Psihoterapie</li>
                      <li>Membră a Colegiului Psihologilor din România</li>
                      <li>Specializare: consiliere individuală, dezvoltare personală</li>
                    </ul>
                  </div>
                  <div className="bg-primary/5 rounded-lg p-5">
                    <h3 className="font-display text-lg font-medium text-foreground mb-2">Psiholog Clinician Ciorean Vasile</h3>
                    <ul className="list-disc list-inside text-muted-foreground space-y-1 text-sm">
                      <li>Licență în Psihologie Clinică</li>
                      <li>Master în Psihologie Clinică și Tehnici de Intervenție prin Consiliere și Psihoterapie</li>
                      <li>Membru al Colegiului Psihologilor din România</li>
                      <li>Specializare: dependențe de substanțe și comportamente autodistructive, adicții și adolescenți</li>
                    </ul>
                  </div>
                </div>
                <p className="text-muted-foreground leading-relaxed text-sm">
                  Clientul poate solicita la programare preferința pentru unul dintre psihologi. Cabinetul
                  va onora solicitarea în funcție de disponibilitate.
                </p>
              </section>

              {/* Programări */}
              <section className="mb-12">
                <h2 className="font-display text-2xl font-medium text-foreground mb-4">
                  5. Programări și Anulări
                </h2>
                <div className="space-y-4">
                  <div className="bg-primary/5 rounded-lg p-4">
                    <h3 className="font-display text-lg font-medium text-foreground mb-2">
                      5.1. Modalități de programare
                    </h3>
                    <p className="text-muted-foreground text-sm">
                      Programările se pot realiza: telefonic la <a href="tel:+40755913803" className="text-primary hover:underline">0755 913 803</a>,
                      prin email la <a href="mailto:contact@evapsihologie.vip" className="text-primary hover:underline">contact@evapsihologie.vip</a>,
                      prin formularul de contact de pe site sau prin sistemul de rezervare online disponibil la{" "}
                      <Link to="/rezervare" className="text-primary hover:underline">/rezervare</Link>.
                      Confirmarea programării se face de către Cabinet prin telefon, email sau SMS.
                    </p>
                  </div>
                  <div className="bg-primary/5 rounded-lg p-4">
                    <h3 className="font-display text-lg font-medium text-foreground mb-2">
                      5.2. Program de lucru
                    </h3>
                    <p className="text-muted-foreground text-sm">
                      Ședințele sunt disponibile în intervalul orar <strong>09:00–20:00</strong>, de luni până vineri.
                      Sloturile disponibile au durata de <strong>50 de minute</strong>, cu o pauză de 10 minute între ședințe.
                      Disponibilitatea exactă poate fi verificată în timp real prin sistemul de rezervare online.
                    </p>
                  </div>
                  <div className="bg-primary/5 rounded-lg p-4">
                    <h3 className="font-display text-lg font-medium text-foreground mb-2">
                      5.3. Anularea sau reprogramarea
                    </h3>
                    <p className="text-muted-foreground text-sm">
                      Clientul are obligația de a anunța anularea sau reprogramarea unei ședințe cu minimum
                      <strong> 24 de ore înainte</strong> de ora programată. Neprezentarea la ședință sau anularea
                      cu mai puțin de 24 de ore poate atrage plata integrală a ședinței.
                    </p>
                  </div>
                  <div className="bg-primary/5 rounded-lg p-4">
                    <h3 className="font-display text-lg font-medium text-foreground mb-2">
                      5.4. Întârzieri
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
                  6. Tarife și Modalități de Plată
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Tarifele standard pentru serviciile prestate sunt cele afișate în secțiunea <strong>Servicii</strong> a site-ului
                  și în sistemul de rezervare online. Tarifele sunt exprimate în lei (RON) și includ TVA
                  dacă este cazul.
                </p>
                <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
                  <li>Plata se efectuează la sfârșitul fiecărei ședințe sau în avans, conform înțelegerii</li>
                  <li>Modalități de plată acceptate: <strong>numerar</strong> și <strong>transfer bancar</strong></li>
                  <li>La cerere, se eliberează factură fiscală pentru serviciile prestate</li>
                  <li>Tarifele pot fi modificate; noile tarife se aplică ședințelor ulterioare notificării clientului</li>
                  <li>Tarifele pentru ședințele online sunt identice cu cele pentru ședințele fizice</li>
                </ul>
              </section>

              {/* Confidențialitate */}
              <section className="mb-12">
                <h2 className="font-display text-2xl font-medium text-foreground mb-4">
                  7. Confidențialitatea și Secretul Profesional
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
                  8. Obligațiile Părților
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
                      <li>Să participe activ la procesul de consiliere</li>
                    </ul>
                  </div>
                </div>
              </section>

              {/* Consimțământ minori */}
              <section className="mb-12">
                <h2 className="font-display text-2xl font-medium text-foreground mb-4">
                  9. Consimțământul pentru Minori
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Pentru clienții minori (sub 18 ani), se aplică următoarele prevederi:
                </p>
                <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
                  <li>Este necesar consimțământul scris al ambilor părinți sau al tutorelui legal</li>
                  <li>Părinții/tutorii au dreptul de a fi informați despre evoluția generală a procesului</li>
                  <li>Anumite informații sensibile comunicate de minor pot rămâne confidențiale, în interesul superior al copilului</li>
                  <li>Pentru adolescenți (14–18 ani), gradul de implicare a părinților se stabilește de comun acord</li>
                  <li>Atelierele de dezvoltare personală pentru copii și adolescenți necesită acordul scris al reprezentantului legal</li>
                </ul>
              </section>

              {/* Ședințe online */}
              <section className="mb-12">
                <h2 className="font-display text-2xl font-medium text-foreground mb-4">
                  10. Ședințe Online
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Cabinetul EVA Psihologie oferă consiliere psihologică online, cu aceeași calitate și confidențialitate
                  ca ședințele față în față. Pentru ședințele online se aplică condiții suplimentare:
                </p>
                <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
                  <li>Clientul este responsabil pentru asigurarea unui spațiu privat și a unei conexiuni stabile la internet</li>
                  <li>Se utilizează platforme securizate de comunicare video, comunicate clientului la confirmare</li>
                  <li>Nu se înregistrează ședințele fără acordul explicit al ambelor părți</li>
                  <li>În cazul unor probleme tehnice majore, ședința poate fi reprogramată fără costuri suplimentare</li>
                  <li>Tarifele pentru ședințele online sunt identice cu cele pentru ședințele fizice</li>
                  <li>Programarea ședințelor online se face prin aceleași canale ca pentru ședințele fizice</li>
                </ul>
              </section>

              {/* Teste psihologice */}
              <section className="mb-12">
                <h2 className="font-display text-2xl font-medium text-foreground mb-4">
                  11. Teste Psihologice Online
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Site-ul EVA Psihologie pune la dispoziție gratuit o serie de teste psihologice orientative
                  (QIDS-SR16, Rosenberg, GAD-7, AUDIT, TIPI, Mini-IPIP, Scala Relațională). Prin completarea acestora,
                  acceptați că:
                </p>
                <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
                  <li>Testele au caracter pur informativ și orientativ; ele nu constituie un diagnostic psihologic sau medical</li>
                  <li>Rezultatele nu înlocuiesc evaluarea unui specialist autorizat</li>
                  <li>Rezultatele pot fi trimise pe email la cerere, strict în scop informativ</li>
                  <li>Cabinetul nu stochează rezultatele testelor fără consimțământul explicit al utilizatorului</li>
                  <li>Pentru o interpretare profesionistă a rezultatelor, vă recomandăm să programați o ședință</li>
                </ul>
              </section>

              {/* Limitări */}
              <section className="mb-12">
                <h2 className="font-display text-2xl font-medium text-foreground mb-4">
                  12. Limitări și Excluderi de Răspundere
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Serviciile de psihologie și consiliere:
                </p>
                <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
                  <li>Nu garantează rezultate specifice, acestea depinzând de implicarea clientului și de alți factori</li>
                  <li>Nu înlocuiesc tratamentul medical sau psihiatric</li>
                  <li>Nu reprezintă servicii de urgență — în situații de criză, contactați serviciile de urgență (<strong>112</strong>)</li>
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
                  13. Încetarea Colaborării
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Colaborarea poate înceta:
                </p>
                <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
                  <li>La cererea clientului, în orice moment, fără penalități</li>
                  <li>La finalizarea obiectivelor stabilite de comun acord</li>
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
                  14. Reclamații și Soluționarea Disputelor
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Pentru orice nemulțumire legată de serviciile oferite:
                </p>
                <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
                  <li>Vă încurajăm să discutați direct cu psihologul pentru clarificare</li>
                  <li>Reclamațiile scrise pot fi adresate la <a href="mailto:contact@evapsihologie.vip" className="text-primary hover:underline">contact@evapsihologie.vip</a></li>
                  <li>Termenul de răspuns la reclamații este de maximum 30 de zile calendaristice</li>
                  <li>Pentru aspecte deontologice, vă puteți adresa Colegiului Psihologilor din România</li>
                  <li>Disputele se soluționează pe cale amiabilă sau, în ultimă instanță, de instanțele competente din Bistrița-Năsăud</li>
                </ul>
              </section>

              {/* Proprietate intelectuală */}
              <section className="mb-12">
                <h2 className="font-display text-2xl font-medium text-foreground mb-4">
                  15. Proprietate Intelectuală
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  Toate materialele de pe acest site (texte, imagini, logo-uri, teste psihologice adaptate) sunt proprietatea
                  Societății Civile Profesionale de Psihologie Voica și Ciorean (EVA Psihologie. Servicii Profesionale de Psihologie) 
                  și sunt protejate de legile privind drepturile de autor. Reproducerea, copierea sau utilizarea 
                  acestor materiale fără acordul scris al Cabinetului este interzisă.
                </p>
              </section>

              {/* Legislație aplicabilă */}
              <section className="mb-12">
                <h2 className="font-display text-2xl font-medium text-foreground mb-4">
                  16. Legislația Aplicabilă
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
                  17. Modificări ale Termenilor și Condițiilor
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
                  18. Contact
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
                  <p className="text-muted-foreground leading-relaxed mb-2">
                    <strong className="text-foreground">Adresă:</strong> Str. Avram Iancu nr. 7, Mun. Bistrița, Jud. Bistrița-Năsăud
                  </p>
                  <div className="flex items-center gap-2 mt-2">
                    <strong className="text-foreground">Social media:</strong>
                    <a href="https://www.facebook.com/profile.php?id=61566326768824" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300" aria-label="Facebook">
                      <Facebook className="w-4 h-4" />
                    </a>
                    <a href="https://www.instagram.com/scpp.eva/" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300" aria-label="Instagram">
                      <Instagram className="w-4 h-4" />
                    </a>
                    <a href="https://www.tiktok.com/@eva.psihologie?_r=1&_t=ZN-942yRa0QG1e" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300" aria-label="TikTok">
                      <TikTokIcon className="w-4 h-4" />
                    </a>
                  </div>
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
