import { useEffect } from "react";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const PrivacyPolicy = () => {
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
              Politica de Confidențialitate
            </h1>
            
            <p className="font-body text-muted-foreground mb-8">
              Ultima actualizare: 25 ianuarie 2025
            </p>

            <div className="prose prose-lg max-w-none font-body text-foreground/90">
              
              {/* Introducere */}
              <section className="mb-12">
                <h2 className="font-display text-2xl font-medium text-foreground mb-4">
                  1. Introducere
                </h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                  Societate Civilă Profesională de Psihologie Voica și Ciorean (EVA Psihologie. Servicii Profesionale de Psihologie), 
                  CIF: 51420807, cu sediul în Str. Avram Iancu nr. 7, Bistrița, România, 
                  se angajează să protejeze confidențialitatea și securitatea datelor dumneavoastră personale. 
                  Această politică de confidențialitate descrie modul în care colectăm, utilizăm și protejăm 
                  informațiile dumneavoastră, în conformitate cu Regulamentul General privind Protecția Datelor 
                  (UE) 2016/679 (<Link to="#gdpr" className="text-primary hover:underline">GDPR</Link>) și legislația română în vigoare.
                </p>
              </section>

              {/* Operator de date */}
              <section className="mb-12">
                <h2 className="font-display text-2xl font-medium text-foreground mb-4">
                  2. Operatorul de Date
                </h2>
                <div className="bg-secondary/30 rounded-lg p-6 mb-4">
                  <p className="text-muted-foreground leading-relaxed mb-2">
                    <strong className="text-foreground">Denumire:</strong> Societate Civilă Profesională de Psihologie Voica și Ciorean (EVA Psihologie. Servicii Profesionale de Psihologie)
                  </p>
                  <p className="text-muted-foreground leading-relaxed mb-2">
                    <strong className="text-foreground">CIF:</strong> 51420807
                  </p>
                  <p className="text-muted-foreground leading-relaxed mb-2">
                    <strong className="text-foreground">Adresă:</strong> Str. Avram Iancu nr. 7, Bistrița, România
                  </p>
                  <p className="text-muted-foreground leading-relaxed mb-2">
                    <strong className="text-foreground">Email:</strong>{" "}
                     <a href="mailto:contact@evapsihologie.vip" className="text-primary hover:underline">
                      contact@evapsihologie.vip
                    </a>
                  </p>
                  <p className="text-muted-foreground leading-relaxed">
                    <strong className="text-foreground">Telefon:</strong>{" "}
                    <a href="tel:+40755913803" className="text-primary hover:underline">
                      0755 913 803
                    </a>
                  </p>
                </div>
              </section>

              {/* Datele colectate */}
              <section className="mb-12">
                <h2 className="font-display text-2xl font-medium text-foreground mb-4">
                  3. Datele Personale Colectate
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  În cadrul serviciilor de psihologie și consiliere pe care le oferim, putem colecta următoarele 
                  categorii de date personale:
                </p>
                <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
                  <li><strong className="text-foreground">Date de identificare:</strong> nume, prenume, data nașterii, CNP (când este necesar)</li>
                  <li><strong className="text-foreground">Date de contact:</strong> adresă, număr de telefon, adresă de email</li>
                  <li><strong className="text-foreground">Date privind sănătatea:</strong> informații medicale și psihologice relevante pentru serviciile solicitate</li>
                  <li><strong className="text-foreground">Date de facturare:</strong> informații necesare pentru emiterea facturilor</li>
                  <li><strong className="text-foreground">Date de programare:</strong> istoricul programărilor și al ședințelor</li>
                </ul>
              </section>

              {/* Scopul prelucrării */}
              <section className="mb-12">
                <h2 className="font-display text-2xl font-medium text-foreground mb-4">
                  4. Scopurile Prelucrării Datelor
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Datele dumneavoastră personale sunt prelucrate pentru următoarele scopuri:
                </p>
                <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
                  <li>Furnizarea serviciilor de psihologie și consiliere solicitate</li>
                  <li>Gestionarea programărilor și a comunicării cu dumneavoastră</li>
                  <li>Îndeplinirea obligațiilor legale și profesionale</li>
                  <li>Facturarea serviciilor prestate</li>
                  <li>Îmbunătățirea calității serviciilor noastre</li>
                  <li>Răspunsul la solicitările și întrebările dumneavoastră</li>
                </ul>
              </section>

              {/* Temeiul legal */}
              <section className="mb-12">
                <h2 className="font-display text-2xl font-medium text-foreground mb-4">
                  5. Temeiul Legal al Prelucrării
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Prelucrăm datele dumneavoastră personale pe baza următoarelor temeiuri legale, conform{" "}
                  <Link to="#gdpr" className="text-primary hover:underline">GDPR</Link>:
                </p>
                <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
                  <li><strong className="text-foreground">Consimțământul explicit</strong> (Art. 6(1)(a) și Art. 9(2)(a) GDPR) - pentru datele privind sănătatea</li>
                  <li><strong className="text-foreground">Executarea contractului</strong> (Art. 6(1)(b) GDPR) - pentru furnizarea serviciilor solicitate</li>
                  <li><strong className="text-foreground">Obligația legală</strong> (Art. 6(1)(c) GDPR) - pentru îndeplinirea cerințelor legale și profesionale</li>
                  <li><strong className="text-foreground">Interesul legitim</strong> (Art. 6(1)(f) GDPR) - pentru îmbunătățirea serviciilor și comunicarea cu clienții</li>
                </ul>
              </section>

              {/* GDPR Section */}
              <section id="gdpr" className="mb-12 scroll-mt-32">
                <h2 className="font-display text-2xl font-medium text-foreground mb-4">
                  6. Drepturile Dumneavoastră conform GDPR
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  În conformitate cu Regulamentul General privind Protecția Datelor (GDPR), aveți următoarele drepturi:
                </p>
                <div className="space-y-4">
                  <div className="bg-primary/5 rounded-lg p-4">
                    <h3 className="font-display text-lg font-medium text-foreground mb-2">
                      Dreptul de acces (Art. 15 GDPR)
                    </h3>
                    <p className="text-muted-foreground text-sm">
                      Aveți dreptul de a obține confirmarea că se prelucrează date cu caracter personal care vă privesc 
                      și de a avea acces la aceste date.
                    </p>
                  </div>
                  <div className="bg-primary/5 rounded-lg p-4">
                    <h3 className="font-display text-lg font-medium text-foreground mb-2">
                      Dreptul la rectificare (Art. 16 GDPR)
                    </h3>
                    <p className="text-muted-foreground text-sm">
                      Aveți dreptul de a solicita rectificarea datelor personale inexacte sau completarea datelor incomplete.
                    </p>
                  </div>
                  <div className="bg-primary/5 rounded-lg p-4">
                    <h3 className="font-display text-lg font-medium text-foreground mb-2">
                      Dreptul la ștergere - "dreptul de a fi uitat" (Art. 17 GDPR)
                    </h3>
                    <p className="text-muted-foreground text-sm">
                      Aveți dreptul de a solicita ștergerea datelor personale, în anumite condiții prevăzute de lege.
                    </p>
                  </div>
                  <div className="bg-primary/5 rounded-lg p-4">
                    <h3 className="font-display text-lg font-medium text-foreground mb-2">
                      Dreptul la restricționarea prelucrării (Art. 18 GDPR)
                    </h3>
                    <p className="text-muted-foreground text-sm">
                      Aveți dreptul de a obține restricționarea prelucrării în anumite circumstanțe.
                    </p>
                  </div>
                  <div className="bg-primary/5 rounded-lg p-4">
                    <h3 className="font-display text-lg font-medium text-foreground mb-2">
                      Dreptul la portabilitatea datelor (Art. 20 GDPR)
                    </h3>
                    <p className="text-muted-foreground text-sm">
                      Aveți dreptul de a primi datele personale într-un format structurat și de a le transmite altui operator.
                    </p>
                  </div>
                  <div className="bg-primary/5 rounded-lg p-4">
                    <h3 className="font-display text-lg font-medium text-foreground mb-2">
                      Dreptul la opoziție (Art. 21 GDPR)
                    </h3>
                    <p className="text-muted-foreground text-sm">
                      Aveți dreptul de a vă opune prelucrării datelor personale în anumite situații.
                    </p>
                  </div>
                  <div className="bg-primary/5 rounded-lg p-4">
                    <h3 className="font-display text-lg font-medium text-foreground mb-2">
                      Dreptul de a depune plângere (Art. 77 GDPR)
                    </h3>
                    <p className="text-muted-foreground text-sm">
                      Aveți dreptul de a depune o plângere la Autoritatea Națională de Supraveghere a Prelucrării 
                      Datelor cu Caracter Personal (ANSPDCP) - <a href="https://www.dataprotection.ro" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">www.dataprotection.ro</a>
                    </p>
                  </div>
                </div>
              </section>

              {/* Perioada de stocare */}
              <section className="mb-12">
                <h2 className="font-display text-2xl font-medium text-foreground mb-4">
                  7. Perioada de Stocare a Datelor
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Datele dumneavoastră personale sunt stocate pentru perioada necesară îndeplinirii scopurilor pentru 
                  care au fost colectate:
                </p>
                <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
                  <li>Dosarele psihologice: conform legislației în vigoare privind exercitarea profesiei de psiholog (minimum 10 ani)</li>
                  <li>Documentele fiscale: 10 ani, conform legislației fiscale române</li>
                  <li>Datele de contact și programări: pe durata relației contractuale și 3 ani după încetarea acesteia</li>
                </ul>
              </section>

              {/* Securitatea datelor */}
              <section className="mb-12">
                <h2 className="font-display text-2xl font-medium text-foreground mb-4">
                  8. Securitatea Datelor
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Implementăm măsuri tehnice și organizatorice adecvate pentru a asigura un nivel de securitate 
                  corespunzător riscului, inclusiv:
                </p>
                <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
                  <li>Păstrarea confidențialității profesionale conform Codului Deontologic al Psihologului</li>
                  <li>Stocarea securizată a dosarelor fizice și electronice</li>
                  <li>Limitarea accesului la datele personale doar la persoanele autorizate</li>
                  <li>Utilizarea de conexiuni securizate pentru comunicările online</li>
                </ul>
              </section>

              {/* Transferul datelor */}
              <section className="mb-12">
                <h2 className="font-display text-2xl font-medium text-foreground mb-4">
                  9. Transferul Datelor către Terți
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Datele dumneavoastră personale pot fi transmise către:
                </p>
                <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
                  <li>Autorități publice, când legea impune acest lucru</li>
                  <li>Furnizori de servicii (contabilitate, IT) care acționează în numele nostru, cu respectarea confidențialității</li>
                  <li>Alți profesioniști din domeniul sănătății, doar cu acordul dumneavoastră explicit</li>
                </ul>
                <p className="text-muted-foreground leading-relaxed mt-4">
                  Nu transferăm datele dumneavoastră în afara Spațiului Economic European.
                </p>
              </section>

              {/* Cookie-uri */}
              <section className="mb-12">
                <h2 className="font-display text-2xl font-medium text-foreground mb-4">
                  10. Utilizarea Cookie-urilor
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  Acest site web utilizează cookie-uri esențiale pentru funcționarea corectă a paginilor. 
                  Nu utilizăm cookie-uri pentru urmărire sau publicitate.
                </p>
              </section>

              {/* Contact */}
              <section className="mb-12">
                <h2 className="font-display text-2xl font-medium text-foreground mb-4">
                  11. Contact pentru Protecția Datelor
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Pentru orice întrebări sau solicitări referitoare la prelucrarea datelor dumneavoastră personale 
                  sau pentru exercitarea drepturilor conform <Link to="#gdpr" className="text-primary hover:underline">GDPR</Link>, 
                  ne puteți contacta la:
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
                    <strong className="text-foreground">Adresă:</strong> Str. Avram Iancu nr. 7, Bistrița, România
                  </p>
                </div>
              </section>

              {/* Modificări */}
              <section className="mb-12">
                <h2 className="font-display text-2xl font-medium text-foreground mb-4">
                  12. Modificări ale Politicii de Confidențialitate
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  Ne rezervăm dreptul de a actualiza această politică de confidențialitate periodic. 
                  Orice modificare va fi publicată pe această pagină, cu indicarea datei ultimei actualizări. 
                  Vă încurajăm să consultați periodic această pagină pentru a fi la curent cu practicile noastre 
                  de protecție a datelor.
                </p>
              </section>

            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default PrivacyPolicy;
