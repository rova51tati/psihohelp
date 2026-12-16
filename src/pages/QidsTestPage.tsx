import DemoTestResult from "@/components/DemoTestResult";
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
import { ArrowLeft, ArrowRight, Send, RotateCcw, CheckCircle2, Loader2 } from "lucide-react";
import { qidsQuestions, calculateQidsScore } from "@/data/qids-test";
import { cn } from "@/lib/utils";



const QidsTestPage = () => {
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [step, setStep] = useState<"test" | "sent">("test");

  const answeredCount = Object.keys(answers).length;
  const allAnswered = answeredCount === 16;
  const progress = (answeredCount / 16) * 100;

  const handleAnswer = (questionId: number, optionIndex: number) => {
    setAnswers((prev) => ({ ...prev, [questionId]: optionIndex }));
  };

  const handleSubmitTest = () => {
    setStep("sent");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleReset = () => {
    setAnswers({});
    setStep("test");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };


  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-32 pb-20">
        <div className="container mx-auto px-6 max-w-2xl">
          <Link
            to="/teste"
            className="inline-flex items-center gap-2 font-body text-sm text-muted-foreground hover:text-primary transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            Înapoi la teste
          </Link>

          <div className="flex items-center justify-between mb-2">
            <h1 className="font-display text-2xl md:text-3xl font-semibold text-foreground">
              QIDS-SR16
            </h1>
            <ReportFlag itemTitle="QIDS-SR16" itemType="test" />
          </div>
          <p className="font-body text-muted-foreground mb-6 text-sm leading-relaxed">
            Inventar rapid de autoevaluare a simptomatologiei depresive
          </p>

          <div className="space-y-4 mb-10 rounded-xl border border-border bg-card p-5 md:p-6">
            <div>
              <h2 className="font-display text-base font-semibold text-foreground mb-1">Ce este QIDS-SR16?</h2>
              <p className="font-body text-sm text-muted-foreground leading-relaxed">
                Quick Inventory of Depressive Symptomatology – Self Report (QIDS-SR16) este un chestionar clinic standardizat, dezvoltat de echipa Dr. A. John Rush, care evaluează cele 9 domenii principale ale depresiei conform criteriilor DSM: tulburări de somn, dispoziție tristă, modificări ale apetitului și greutății, concentrare, autocritică, ideație suicidară, interes general, nivel de energie și agitație/retard psihomotor.
              </p>
            </div>
            <div>
              <h2 className="font-display text-base font-semibold text-foreground mb-1">Cui se adresează?</h2>
              <p className="font-body text-sm text-muted-foreground leading-relaxed">
                Testul se adresează adulților (18+) care doresc o evaluare orientativă a simptomelor depresive din ultima săptămână. Este util atât pentru persoanele care suspectează că ar putea traversa un episod depresiv, cât și pentru monitorizarea evoluției în timp.
              </p>
            </div>
            <div>
              <h2 className="font-display text-base font-semibold text-foreground mb-1">Particularități</h2>
              <p className="font-body text-sm text-muted-foreground leading-relaxed">
                Scorul total variază de la 0 la 27 de puncte. Evaluarea acoperă 16 itemi, dar scorul final se calculează selectând valoarea maximă din fiecare domeniu de simptome, rezultând 9 scoruri de domeniu. Interpretarea: 0-5 (fără depresie), 6-10 (depresie ușoară), 11-15 (depresie moderată), 16-20 (depresie severă), 21-27 (depresie foarte severă).
              </p>
            </div>
          </div>

          <p className="font-body text-muted-foreground/70 text-sm mb-8">
            Alegeți pentru fiecare întrebare răspunsul care descrie cel mai bine starea dumneavoastră din ultimele 7 zile.
          </p>

          {step === "test" && (
            <>
              <div className="mb-10">
                <div className="flex justify-between text-xs font-body text-muted-foreground mb-2">
                  <span>{answeredCount} din 16 întrebări</span>
                  <span>{Math.round(progress)}%</span>
                </div>
                <Progress value={progress} className="h-2" />
              </div>

              <div className="space-y-10">
                {qidsQuestions.map((q) => (
                  <div
                    key={q.id}
                    className={cn(
                      "rounded-xl border p-5 md:p-6 transition-colors",
                      answers[q.id] !== undefined
                        ? "border-primary/30 bg-primary/5"
                        : "border-border bg-card"
                    )}
                  >
                    <p className="font-body text-sm font-semibold text-foreground mb-4">
                      {q.id}. {q.text}
                    </p>
                    <RadioGroup
                      value={answers[q.id]?.toString()}
                      onValueChange={(val) => handleAnswer(q.id, parseInt(val))}
                    >
                      <div className="space-y-3">
                        {q.options.map((option, idx) => (
                          <div key={idx} className="flex items-start gap-3">
                            <RadioGroupItem
                              value={idx.toString()}
                              id={`q${q.id}-${idx}`}
                              className="mt-0.5"
                            />
                            <Label
                              htmlFor={`q${q.id}-${idx}`}
                              className="font-body text-sm text-muted-foreground leading-relaxed cursor-pointer"
                            >
                              {option}
                            </Label>
                          </div>
                        ))}
                      </div>
                    </RadioGroup>
                  </div>
                ))}
              </div>

              <div className="mt-10 flex justify-center gap-4">
                <Button
                  size="lg"
                  disabled={!allAnswered}
                  onClick={handleSubmitTest}
                  className="gap-2"
                >
                  Finalizează testul
                  <ArrowRight className="w-4 h-4" />
                </Button>
                {import.meta.env.DEV && (
                  <Button
                    size="lg"
                    variant="outline"
                    onClick={() => { setStep("sent"); window.scrollTo({ top: 0, behavior: "smooth" }); }}
                    className="gap-2 border-dashed border-orange-400 text-orange-600 hover:bg-orange-50"
                  >
                    ⚡ Skip (dev)
                  </Button>
                )}
              </div>
            </>
          )}

          {step === "sent" && <DemoTestResult result={calculateQidsScore(answers)} onReset={handleReset} />}

        </div>
      </main>
      <Footer />
    </div>
  );
};

export default QidsTestPage;
