import { useState } from "react";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { ArrowLeft, ArrowRight, Send, RotateCcw } from "lucide-react";
import { qidsQuestions, calculateQidsScore } from "@/data/qids-test";
import { cn } from "@/lib/utils";

const QidsTestPage = () => {
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [showResults, setShowResults] = useState(false);

  const answeredCount = Object.keys(answers).length;
  const allAnswered = answeredCount === 16;
  const progress = (answeredCount / 16) * 100;

  const handleAnswer = (questionId: number, optionIndex: number) => {
    setAnswers((prev) => ({ ...prev, [questionId]: optionIndex }));
  };

  const result = showResults ? calculateQidsScore(answers) : null;

  const handleSendEmail = () => {
    if (!result) return;
    const subject = encodeURIComponent("Rezultat QIDS-SR16");
    const body = encodeURIComponent(
      `Rezultat QIDS-SR16\n` +
        `────────────────────\n` +
        `Scor total: ${result.total}/27\n` +
        `Evaluare: ${result.severity}\n\n` +
        `Detalii scoruri:\n` +
        `• Somn: ${result.sleepScore}\n` +
        `• Tristețe: ${result.sadnessScore}\n` +
        `• Greutate/Apetit: ${result.weightScore}\n` +
        `• Cognitiv (concentrare, imagine de sine, gânduri, interes, energie): ${result.cognitiveScore}\n` +
        `• Modificări psihomotorii: ${result.psychomotorScore}\n\n` +
        `Notă: Acest rezultat este orientativ și nu înlocuiește consultul cu un specialist.`
    );
    window.open(`mailto:?subject=${subject}&body=${body}`, "_self");
  };

  const handleReset = () => {
    setAnswers({});
    setShowResults(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const getSeverityColor = (severity: string) => {
    if (severity.includes("ușoară")) return "text-yellow-600";
    if (severity.includes("moderată")) return "text-orange-600";
    if (severity.includes("severă") && !severity.includes("foarte")) return "text-red-600";
    if (severity.includes("foarte")) return "text-red-700";
    return "text-green-600";
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-32 pb-20">
        <div className="container mx-auto px-6 max-w-2xl">
          {/* Back link */}
          <Link
            to="/teste"
            className="inline-flex items-center gap-2 font-body text-sm text-muted-foreground hover:text-primary transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            Înapoi la teste
          </Link>

          <h1 className="font-display text-2xl md:text-3xl font-semibold text-foreground mb-2">
            QIDS-SR16
          </h1>
          <p className="font-body text-muted-foreground mb-2 text-sm leading-relaxed">
            Inventar rapid de autoevaluare a simptomatologiei depresive
          </p>
          <p className="font-body text-muted-foreground/70 text-sm mb-8">
            Alegeți pentru fiecare întrebare răspunsul care descrie cel mai bine starea dumneavoastră din ultimele 7 zile.
          </p>

          {/* Progress */}
          <div className="mb-10">
            <div className="flex justify-between text-xs font-body text-muted-foreground mb-2">
              <span>{answeredCount} din 16 întrebări</span>
              <span>{Math.round(progress)}%</span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>

          {!showResults ? (
            <>
              {/* Questions */}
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

              {/* Submit */}
              <div className="mt-10 flex justify-center">
                <Button
                  size="lg"
                  disabled={!allAnswered}
                  onClick={() => {
                    setShowResults(true);
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  className="gap-2"
                >
                  Vezi rezultatul
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </div>
            </>
          ) : (
            /* Results */
            result && (
              <div className="space-y-8 animate-fade-up">
                <div className="rounded-xl border border-border bg-card p-6 md:p-8 text-center">
                  <p className="font-body text-sm text-muted-foreground mb-2">Scorul tău total</p>
                  <p className="font-display text-5xl font-bold text-foreground mb-1">
                    {result.total}
                    <span className="text-lg text-muted-foreground font-normal">/27</span>
                  </p>
                  <p className={cn("font-body text-lg font-semibold mt-3", getSeverityColor(result.severity))}>
                    {result.severity}
                  </p>
                </div>

                <div className="rounded-xl border border-border bg-card p-6">
                  <h3 className="font-display text-base font-semibold text-foreground mb-4">
                    Detalii scoruri
                  </h3>
                  <div className="space-y-3 font-body text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Somn (max itemi 1-4)</span>
                      <span className="font-medium text-foreground">{result.sleepScore}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Tristețe (item 5)</span>
                      <span className="font-medium text-foreground">{result.sadnessScore}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Greutate/Apetit (max itemi 6-9)</span>
                      <span className="font-medium text-foreground">{result.weightScore}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Cognitiv (suma itemi 10-14)</span>
                      <span className="font-medium text-foreground">{result.cognitiveScore}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Psihomotor (max itemi 15-16)</span>
                      <span className="font-medium text-foreground">{result.psychomotorScore}</span>
                    </div>
                  </div>
                </div>

                <div className="rounded-xl border border-border bg-muted/30 p-5">
                  <p className="font-body text-xs text-muted-foreground leading-relaxed">
                    <strong>Notă:</strong> Acest rezultat este orientativ și nu înlocuiește consultul cu un specialist. 
                    Dacă rezultatele indică simptome de depresie, vă recomandăm să consultați un psiholog sau un psihiatru.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <Button onClick={handleSendEmail} className="gap-2">
                    <Send className="w-4 h-4" />
                    Trimite rezultatul pe email
                  </Button>
                  <Button variant="outline" onClick={handleReset} className="gap-2">
                    <RotateCcw className="w-4 h-4" />
                    Repetă testul
                  </Button>
                </div>
              </div>
            )
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default QidsTestPage;
