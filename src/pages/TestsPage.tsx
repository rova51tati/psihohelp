import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { ClipboardList } from "lucide-react";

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
                <p className="font-body text-sm text-muted-foreground/70 mb-5">
                  16 întrebări · ~5 minute
                </p>
                <Button asChild>
                  <Link to="/teste/qids-sr16">Începe testul</Link>
                </Button>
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
