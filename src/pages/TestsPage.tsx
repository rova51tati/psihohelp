import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ReportFlag from "@/components/ReportFlag";
import { Button } from "@/components/ui/button";
import { ClipboardList, Heart, Zap, Wine, Users, Brain, HeartHandshake } from "lucide-react";

interface TestCard {
  icon: React.ReactNode;
  title: string;
  subtitle: string;
  description: string;
  meta: string;
  link: string;
  nonCommercial?: boolean;
}

const tests: TestCard[] = [
  {
    icon: <Wine className="w-6 h-6" />,
    title: "AUDIT",
    subtitle: "Chestionar pentru consumul de alcool (OMS)",
    description:
      "Alcohol Use Disorders Identification Test, dezvoltat de Organizația Mondială a Sănătății (OMS), este standardul global de screening al consumului problematic de alcool. Acoperă frecvența consumului, dependența și consecințele negative, cu un scor de la 0 la 40.",
    meta: "10 întrebări · ~3 minute",
    link: "/teste/audit",
    nonCommercial: true,
  },
  {
    icon: <Zap className="w-6 h-6" />,
    title: "GAD-7",
    subtitle: "Chestionar pentru Tulburarea de Anxietate Generalizată",
    description:
      "Dezvoltat de Robert L. Spitzer și Kurt Kroenke (2006), GAD-7 este un instrument clinic standardizat de screening al anxietății generalizate, validat în populație generală și în mediul clinic. Evaluează frecvența a 7 simptome core de anxietate din ultimele 2 săptămâni, cu un scor de la 0 la 21.",
    meta: "7 întrebări · ~2 minute",
    link: "/teste/gad-7",
    nonCommercial: true,
  },
  {
    icon: <Brain className="w-6 h-6" />,
    title: "Mini-IPIP",
    subtitle: "Big Five Personality – 20 itemi",
    description:
      "Versiune scurtă (Donnellan et al., 2006) a International Personality Item Pool, cu 4 itemi per dimensiune Big Five. Evaluează Extraversia, Agreabilitatea, Conștiinciozitatea, Stabilitatea Emoțională și Deschiderea, cu o precizie bună pentru screeningul personalității.",
    meta: "20 întrebări · ~4 minute",
    link: "/teste/mini-ipip",
    nonCommercial: true,
  },
  {
    icon: <ClipboardList className="w-6 h-6" />,
    title: "QIDS-SR16",
    subtitle: "Inventar rapid de autoevaluare a simptomatologiei depresive",
    description:
      "Acest chestionar evaluează principalele simptome ale depresiei — tulburări de somn, modificări ale apetitului și greutății, nivel de energie, dispoziție, concentrare și gânduri negative — oferindu-ți o imagine orientativă asupra stării tale emoționale din ultima săptămână.",
    meta: "16 întrebări · ~5 minute",
    link: "/teste/qids-sr16",
    nonCommercial: true,
  },
  {
    icon: <Heart className="w-6 h-6" />,
    title: "Scala Relațională",
    subtitle: "Satisfacția în relație & Limbajele Iubirii",
    description:
      "Chestionar combinat care evaluează satisfacția generală în relația de cuplu (5 dimensiuni: apreciere, comunicare, siguranță emoțională, conexiune, timp de calitate) și identifică limbajul iubirii dominant — modul în care preferi să primești și să oferi afecțiune.",
    meta: "10 întrebări · ~3 minute",
    link: "/teste/scala-relationala",
    nonCommercial: true,
  },
  {
    icon: <HeartHandshake className="w-6 h-6" />,
    title: "Scala Rosenberg",
    subtitle: "Scala de autoevaluare a stimei de sine",
    description:
      "Dezvoltată de sociologul Morris Rosenberg, această scală măsoară nivelul global al stimei de sine — adică felul în care te percepi și te valorizezi ca persoană. Este unul dintre cele mai utilizate instrumente de evaluare psihologică la nivel mondial.",
    meta: "10 întrebări · ~3 minute",
    link: "/teste/rosenberg",
    nonCommercial: true,
  },
  {
    icon: <Users className="w-6 h-6" />,
    title: "TIPI",
    subtitle: "Ten-Item Personality Inventory – Big Five",
    description:
      "Inventarul de personalitate în 10 itemi (Gosling et al., 2003) oferă o estimare rapidă a celor 5 trăsături majore de personalitate: Extraversie, Agreabilitate, Conștiinciozitate, Stabilitate Emoțională și Deschidere. Ideal pentru o primă orientare în profilul tău de personalitate.",
    meta: "10 întrebări · ~2 minute",
    link: "/teste/tipi",
    nonCommercial: true,
  },
];

const TestsPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-32 pb-20">
        <div className="container mx-auto px-6 max-w-3xl">
          <h1 className="font-display text-3xl md:text-4xl font-semibold text-foreground mb-4">
            Teste Psihologice
          </h1>
          <p className="font-body text-muted-foreground mb-12 leading-relaxed">
            Completează online testele de mai jos pentru o autoevaluare orientativă.
            Rezultatele nu înlocuiesc consultul cu un specialist.
          </p>

          <div className="space-y-6">
            {tests.map((test) => (
              <div
                key={test.title}
                className="border border-border rounded-xl p-6 md:p-8 bg-card hover:shadow-md transition-shadow"
              >
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-lg bg-primary/10 text-primary shrink-0">
                    {test.icon}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <div className="flex flex-wrap items-center gap-2">
                      <h2 className="font-display text-xl font-semibold text-foreground">
                        {test.title}
                      </h2>
                      {test.nonCommercial && (
                        <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-muted text-muted-foreground border border-border">
                          Instrument Necomercial
                        </span>
                      )}
                      </div>
                      <ReportFlag itemTitle={test.title} itemType="test" />
                    </div>
                    <p className="font-body text-sm text-muted-foreground leading-relaxed mb-1">
                      {test.subtitle}
                    </p>
                    <p className="font-body text-sm text-muted-foreground/70 leading-relaxed mb-1">
                      {test.description}
                    </p>
                    <p className="font-body text-xs text-muted-foreground/50 mb-5">
                      {test.meta}
                    </p>
                    <Button asChild>
                      <Link to={test.link}>Începe testul</Link>
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Tipurile de teste psihologice */}
          <div className="mt-16">
            <h2 className="font-display text-2xl font-semibold text-foreground mb-4">
              Tipurile de teste psihologice
            </h2>
            <div className="font-body text-sm text-muted-foreground leading-relaxed space-y-3">
              <p>
                Testele psihologice sunt instrumente standardizate, validate științific, concepute pentru a evalua diverse aspecte ale funcționării psihice. Ele pot fi clasificate în mai multe categorii:
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li><strong className="text-foreground">Teste de screening</strong> — evaluări rapide care identifică prezența potențială a unor simptome (de exemplu, depresie, anxietate). Nu oferă un diagnostic, ci o orientare inițială.</li>
                <li><strong className="text-foreground">Teste de personalitate</strong> — explorează trăsăturile stabile ale personalității, stilul de relaționare și mecanismele de coping.</li>
                <li><strong className="text-foreground">Teste de autoevaluare</strong> — permit individului să-și evalueze percepțiile, atitudinile și starea emoțională într-un moment dat.</li>
                <li><strong className="text-foreground">Teste neuropsihologice</strong> — evaluează funcțiile cognitive: memorie, atenție, funcții executive, limbaj.</li>
              </ul>
            </div>
          </div>

          {/* Teste psihologice disponibile */}
          <div className="mt-12">
            <h2 className="font-display text-2xl font-semibold text-foreground mb-4">
              Teste psihologice disponibile
            </h2>
            <div className="font-body text-sm text-muted-foreground leading-relaxed space-y-3">
              <p>
                Pe platforma EVA Psihologie poți completa gratuit următoarele teste validate științific:
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li><strong className="text-foreground">AUDIT</strong> <span className="text-muted-foreground/60 text-xs">(Instrument Necomercial)</span> — Identificarea consumului problematic de alcool, 10 itemi, scor 0–40, dezvoltat de OMS.</li>
                <li><strong className="text-foreground">GAD-7</strong> <span className="text-muted-foreground/60 text-xs">(Instrument Necomercial)</span> — Screening al anxietății generalizate în 7 itemi, scor 0–21.</li>
                <li><strong className="text-foreground">Mini-IPIP</strong> <span className="text-muted-foreground/60 text-xs">(Instrument Necomercial)</span> — Big Five personalitate, 20 itemi, 4 per dimensiune.</li>
                <li><strong className="text-foreground">QIDS-SR16</strong> <span className="text-muted-foreground/60 text-xs">(Instrument Necomercial)</span> — Inventar rapid de autoevaluare a simptomatologiei depresive. Evaluează 9 domenii ale depresiei conform criteriilor DSM, cu un scor de la 0 la 27.</li>
                <li><strong className="text-foreground">Scala Relațională</strong> <span className="text-muted-foreground/60 text-xs">(Instrument Necomercial)</span> — Satisfacție în cuplu și limbajele iubirii, 10 itemi.</li>
                <li><strong className="text-foreground">Scala Rosenberg (RSES)</strong> <span className="text-muted-foreground/60 text-xs">(Instrument Necomercial)</span> — Scala de autoevaluare a stimei de sine. Măsoară percepția globală despre propria valoare, cu 10 itemi și un scor de la 0 la 30.</li>
                <li><strong className="text-foreground">TIPI</strong> <span className="text-muted-foreground/60 text-xs">(Instrument Necomercial)</span> — Profil rapid Big Five în 10 itemi.</li>
              </ul>
              <p className="text-muted-foreground/70 italic mt-4">
                Lista testelor disponibile este actualizată periodic. Rezultatele sunt trimise pe email și au un caracter strict orientativ.
              </p>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default TestsPage;
