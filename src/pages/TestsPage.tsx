import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { ClipboardList, Heart } from "lucide-react";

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
            {/* QIDS-SR16 Card */}
            <div className="border border-border rounded-xl p-6 md:p-8 bg-card hover:shadow-md transition-shadow">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-lg bg-primary/10 text-primary shrink-0">
                  <ClipboardList className="w-6 h-6" />
                </div>
                <div className="flex-1">
                  <h2 className="font-display text-xl font-semibold text-foreground mb-2">
                    QIDS-SR16
                  </h2>
                  <p className="font-body text-sm text-muted-foreground leading-relaxed mb-1">
                    Inventar rapid de autoevaluare a simptomatologiei depresive
                  </p>
                  <p className="font-body text-sm text-muted-foreground/70 leading-relaxed mb-1">
                    Acest chestionar evaluează principalele simptome ale depresiei — tulburări de somn, modificări ale apetitului și greutății, nivel de energie, dispoziție, concentrare și gânduri negative — oferindu-ți o imagine orientativă asupra stării tale emoționale din ultima săptămână.
                  </p>
                  <p className="font-body text-xs text-muted-foreground/50 mb-5">
                    16 întrebări · ~5 minute
                  </p>
                  <Button asChild>
                    <Link to="/teste/qids-sr16">Începe testul</Link>
                  </Button>
                </div>
              </div>
            </div>

            {/* Rosenberg Card */}
            <div className="border border-border rounded-xl p-6 md:p-8 bg-card hover:shadow-md transition-shadow">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-lg bg-primary/10 text-primary shrink-0">
                  <Heart className="w-6 h-6" />
                </div>
                <div className="flex-1">
                  <h2 className="font-display text-xl font-semibold text-foreground mb-2">
                    Scala Rosenberg
                  </h2>
                  <p className="font-body text-sm text-muted-foreground leading-relaxed mb-1">
                    Scala de autoevaluare a stimei de sine
                  </p>
                  <p className="font-body text-sm text-muted-foreground/70 leading-relaxed mb-1">
                    Dezvoltată de sociologul Morris Rosenberg, această scală măsoară nivelul global al stimei de sine — adică felul în care te percepi și te valorizezi ca persoană. Este unul dintre cele mai utilizate instrumente de evaluare psihologică la nivel mondial.
                  </p>
                  <p className="font-body text-xs text-muted-foreground/50 mb-5">
                    10 întrebări · ~3 minute
                  </p>
                  <Button asChild>
                    <Link to="/teste/rosenberg">Începe testul</Link>
                  </Button>
                </div>
              </div>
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
                <li><strong className="text-foreground">QIDS-SR16</strong> — Inventar rapid de autoevaluare a simptomatologiei depresive. Evaluează 9 domenii ale depresiei conform criteriilor DSM, cu un scor de la 0 la 27.</li>
                <li><strong className="text-foreground">Scala Rosenberg (RSES)</strong> — Scala de autoevaluare a stimei de sine. Măsoară percepția globală despre propria valoare, cu 10 itemi și un scor de la 0 la 30.</li>
              </ul>
              <p className="text-muted-foreground/70 italic mt-4">
                Lista testelor disponibile este actualizată periodic. Rezultatele sunt trimise pe email și au un caracter strict orientativ.
              </p>
            </div>
          </div>
        </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default TestsPage;
