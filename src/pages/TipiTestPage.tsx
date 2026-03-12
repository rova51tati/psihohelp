import { useState } from "react";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ReportFlag from "@/components/ReportFlag";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { ArrowLeft, ArrowRight, RotateCcw, CheckCircle2, Loader2 } from "lucide-react";
import { tipiQuestions, tipiOptions, traitNames, calculateTipiScore } from "@/data/tipi-test";
import { cn } from "@/lib/utils";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

const TOTAL_QUESTIONS = tipiQuestions.length;

const TipiTestPage = () => {
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [step, setStep] = useState<"test" | "email" | "sent">("test");
  const [clientEmail, setClientEmail] = useState("");
  const [sending, setSending] = useState(false);

  const answeredCount = Object.keys(answers).length;
  const allAnswered = answeredCount === TOTAL_QUESTIONS;
  const progress = (answeredCount / TOTAL_QUESTIONS) * 100;

  const handleAnswer = (questionId: number, optionIndex: number) => {
    setAnswers((prev) => ({ ...prev, [questionId]: optionIndex }));
  };

  const handleSubmitTest = () => {
    setStep("email");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSendEmail = async () => {
    setSending(true);
    try {
      const result = calculateTipiScore(answers);
      const traitSummary = Object.entries(result.traits)
        .map(([t, v]) => `${traitNames[t]}: ${v}/7`)
        .join(", ");
      const { error } = await supabase.functions.invoke("send-test-results", {
        body: {
          clientEmail,
          testName: "TIPI – Big Five",
          score: null,
          maxScore: null,
          interpretation: `${result.interpretation}. Scoruri detaliate: ${traitSummary}`,
          nonCommercial: true,
        },
      });
      if (error) throw error;
      setStep("sent");
    } catch (err) {
      console.error("Send email error:", err);
      toast.error("Nu am putut trimite emailul. Te rugăm să încerci din nou.");
    } finally {
      setSending(false);
    }
  };

  const handleReset = () => {
    setAnswers({});
    setStep("test");
    setClientEmail("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clientEmail.trim());

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-32 pb-20">
        <div className="container mx-auto px-6 max-w-2xl">
          <Link to="/teste" className="inline-flex items-center gap-2 font-body text-sm text-muted-foreground hover:text-primary transition-colors mb-8">
            <ArrowLeft className="w-4 h-4" />
            Înapoi la teste
          </Link>

          <div className="flex flex-wrap items-center gap-3 mb-2">
            <h1 className="font-display text-2xl md:text-3xl font-semibold text-foreground">TIPI</h1>
            <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-muted text-muted-foreground border border-border">
              Instrument Necomercial
            </span>
            <div className="ml-auto"><ReportFlag itemTitle="TIPI" itemType="test" /></div>
          </div>
          <p className="font-body text-muted-foreground mb-6 text-sm leading-relaxed">
            Ten-Item Personality Inventory – Profil Big Five
          </p>

          <div className="space-y-4 mb-10 rounded-xl border border-border bg-card p-5 md:p-6">
            <div>
              <h2 className="font-display text-base font-semibold text-foreground mb-1">Ce este TIPI?</h2>
              <p className="font-body text-sm text-muted-foreground leading-relaxed">
                Ten-Item Personality Inventory (TIPI), dezvoltat de Gosling, Rentfrow & Swann (2003), este un instrument de screening rapid al celor 5 dimensiuni majore ale personalității (modelul Big Five): Extraversie, Agreabilitate, Conștiinciozitate, Stabilitate Emoțională și Deschidere la experiențe.
              </p>
            </div>
            <div>
              <h2 className="font-display text-base font-semibold text-foreground mb-1">Cui se adresează?</h2>
              <p className="font-body text-sm text-muted-foreground leading-relaxed">
                Oricui dorește o orientare rapidă asupra profilului propriu de personalitate. Util în contexte de dezvoltare personală, coaching sau ca punct de plecare înainte de o evaluare psihologică mai detaliată.
              </p>
            </div>
            <div>
              <h2 className="font-display text-base font-semibold text-foreground mb-1">Particularități</h2>
              <p className="font-body text-sm text-muted-foreground leading-relaxed">
                10 itemi (câte 2 per dimensiune), scala Likert 1–7. Fiecare dimensiune primește un scor mediu de la 1 la 7. Unii itemi sunt formulați inversat. Timp de completare: ~2 minute.
              </p>
            </div>
          </div>

          <p className="font-body text-muted-foreground/70 text-sm mb-8">
            Evaluează cât de bine te descrie fiecare afirmație, pe o scală de la <strong>1 (Deloc caracteristic)</strong> la <strong>7 (Extrem de caracteristic)</strong>.
          </p>

          {step === "test" && (
            <>
              <div className="mb-10">
                <div className="flex justify-between text-xs font-body text-muted-foreground mb-2">
                  <span>{answeredCount} din {TOTAL_QUESTIONS} întrebări</span>
                  <span>{Math.round(progress)}%</span>
                </div>
                <Progress value={progress} className="h-2" />
              </div>
              <div className="space-y-10">
                {tipiQuestions.map((q) => (
                  <div key={q.id} className={cn("rounded-xl border p-5 md:p-6 transition-colors", answers[q.id] !== undefined ? "border-primary/30 bg-primary/5" : "border-border bg-card")}>
                    <p className="font-body text-sm font-semibold text-foreground mb-4">{q.id}. {q.text}</p>
                    <RadioGroup value={answers[q.id]?.toString()} onValueChange={(val) => handleAnswer(q.id, parseInt(val))}>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {tipiOptions.map((option, idx) => (
                          <div key={idx} className="flex items-start gap-3">
                            <RadioGroupItem value={idx.toString()} id={`tq${q.id}-${idx}`} className="mt-0.5" />
                            <Label htmlFor={`tq${q.id}-${idx}`} className="font-body text-sm text-muted-foreground leading-relaxed cursor-pointer">
                              <span className="font-semibold text-foreground/60 mr-1">{idx + 1}.</span> {option}
                            </Label>
                          </div>
                        ))}
                      </div>
                    </RadioGroup>
                  </div>
                ))}
              </div>
              <div className="mt-10 flex justify-center">
                <Button size="lg" disabled={!allAnswered} onClick={handleSubmitTest} className="gap-2">
                  Finalizează testul <ArrowRight className="w-4 h-4" />
                </Button>
              </div>
            </>
          )}

          {step === "email" && (
            <div className="space-y-6 animate-fade-up">
              <div className="rounded-xl border border-border bg-card p-6 md:p-8">
                <p className="font-body text-sm text-primary leading-relaxed mb-6">
                  Felicitări! Profilul tău de personalitate este gata. Introdu adresa ta de email mai jos pentru a primi rezultatele detaliate.
                </p>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="client-email" className="font-body text-sm font-semibold text-foreground mb-1.5 block">Email</Label>
                    <Input id="client-email" type="email" placeholder="adresa@email.com" value={clientEmail} onChange={(e) => setClientEmail(e.target.value)} />
                  </div>
                  <p className="font-body text-sm text-primary/70 italic leading-relaxed text-center">
                    Datele tale vor fi păstrate doar de EVA Psihologie<br />
                    100% Confidențial, fără spam.
                  </p>
                  <div className="flex gap-4 pt-2">
                    <Button variant="default" onClick={() => { setStep("test"); window.scrollTo({ top: 0, behavior: "smooth" }); }} className="flex-1">Pasul precedent</Button>
                    <Button variant="default" onClick={handleSendEmail} disabled={!isValidEmail || sending} className="flex-1">
                      {sending ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : null}
                      Trimite-mi rezultatele
                    </Button>
                  </div>
                </div>
              </div>
              <div className="text-center">
                <p className="font-body text-xs text-muted-foreground leading-relaxed italic">
                  Acest test are un rol strict informativ și educațional. Rezultatele obținute nu reprezintă un diagnostic psihologic și nu pot substitui o evaluare clinică sau o consultație realizată de un specialist în sănătate mintală. Pentru o evaluare adecvată vă rugăm să ne <Link to="/contact" className="underline hover:text-primary">contactați</Link> sau să faceți o <Link to="/rezervare" className="underline hover:text-primary">rezervare</Link>.
                </p>
              </div>
            </div>
          )}

          {step === "sent" && (
            <div className="space-y-6 animate-fade-up">
              <div className="rounded-xl border border-border bg-card p-6 md:p-8 text-center">
                <div className="flex justify-center mb-4">
                  <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center animate-scale-in">
                    <CheckCircle2 className="w-8 h-8 text-primary animate-fade-in" />
                  </div>
                </div>
                <p className="font-body text-sm text-primary leading-relaxed mb-4">
                  Rezultatele au fost trimise la <strong>{clientEmail}</strong>.<br />
                  Asigură-te că verifici și folderul de spam dacă nu vezi emailul în câteva minute.
                </p>
                <p className="font-body text-sm text-primary/70 italic leading-relaxed mb-6 text-center">
                  Datele tale vor fi păstrate doar de EVA Psihologie<br />
                  100% Confidențial, fără spam.
                </p>
                <Button variant="outline" onClick={handleReset} className="gap-2">
                  <RotateCcw className="w-4 h-4" /> Reia testul
                </Button>
              </div>
              <div className="text-center">
                <p className="font-body text-xs text-muted-foreground leading-relaxed italic">
                  Acest test are un rol strict informativ și educațional. Rezultatele obținute nu reprezintă un diagnostic psihologic și nu pot substitui o evaluare clinică sau o consultație realizată de un specialist în sănătate mintală. Pentru o evaluare adecvată vă rugăm să ne <Link to="/contact" className="underline hover:text-primary">contactați</Link> sau să faceți o <Link to="/rezervare" className="underline hover:text-primary">rezervare</Link>.
                </p>
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default TipiTestPage;
