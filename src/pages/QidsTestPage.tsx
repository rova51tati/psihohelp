import { useState } from "react";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { ArrowLeft, ArrowRight, Send, RotateCcw, CheckCircle2 } from "lucide-react";
import { qidsQuestions, calculateQidsScore } from "@/data/qids-test";
import { cn } from "@/lib/utils";

const ADMIN_EMAIL = "contact@evapsihologie.ro";

const QidsTestPage = () => {
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [step, setStep] = useState<"test" | "email" | "sent">("test");
  const [clientEmail, setClientEmail] = useState("");

  const answeredCount = Object.keys(answers).length;
  const allAnswered = answeredCount === 16;
  const progress = (answeredCount / 16) * 100;

  const handleAnswer = (questionId: number, optionIndex: number) => {
    setAnswers((prev) => ({ ...prev, [questionId]: optionIndex }));
  };

  const handleSubmitTest = () => {
    setStep("email");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSendEmail = () => {
    const result = calculateQidsScore(answers);
    const subject = encodeURIComponent(`Rezultat QIDS-SR16 – ${clientEmail}`);
    const body = encodeURIComponent(
      `Rezultat QIDS-SR16\n` +
        `────────────────────\n` +
        `Email client: ${clientEmail}\n\n` +
        `Scor total: ${result.total}/27\n` +
        `Evaluare: ${result.severity}\n\n` +
        `Detalii scoruri:\n` +
        `• Somn: ${result.sleepScore}\n` +
        `• Tristețe: ${result.sadnessScore}\n` +
        `• Greutate/Apetit: ${result.weightScore}\n` +
        `• Cognitiv (concentrare, imagine de sine, gânduri, interes, energie): ${result.cognitiveScore}\n` +
        `• Modificări psihomotorii: ${result.psychomotorScore}\n`
    );
    window.open(`mailto:${ADMIN_EMAIL}?subject=${subject}&body=${body}`, "_self");
    setStep("sent");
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

              <div className="mt-10 flex justify-center">
                <Button
                  size="lg"
                  disabled={!allAnswered}
                  onClick={handleSubmitTest}
                  className="gap-2"
                >
                  Finalizează testul
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </div>
            </>
          )}

          {step === "email" && (
            <div className="space-y-6 animate-fade-up">
              <div className="rounded-xl border border-border bg-card p-6 md:p-8 text-center">
                <CheckCircle2 className="w-12 h-12 text-primary mx-auto mb-4" />
                <h2 className="font-display text-xl font-semibold text-foreground mb-2">
                  Test finalizat!
                </h2>
                <p className="font-body text-sm text-muted-foreground leading-relaxed mb-6">
                  Introduceți adresa de email pentru a primi rezultatele evaluate de un specialist.
                </p>
                <div className="max-w-sm mx-auto space-y-4">
                  <Input
                    type="email"
                    placeholder="adresa@email.com"
                    value={clientEmail}
                    onChange={(e) => setClientEmail(e.target.value)}
                    className="text-center"
                  />
                  <Button
                    onClick={handleSendEmail}
                    disabled={!isValidEmail}
                    className="w-full gap-2"
                  >
                    <Send className="w-4 h-4" />
                    Trimite rezultatele
                  </Button>
                </div>
              </div>

              <div className="rounded-xl border border-border bg-muted/30 p-5">
                <p className="font-body text-xs text-muted-foreground leading-relaxed">
                  <strong>Notă:</strong> Rezultatele vor fi analizate de un specialist și vă vor fi comunicate pe adresa de email introdusă.
                  Acest test este orientativ și nu înlocuiește consultul cu un profesionist.
                </p>
              </div>
            </div>
          )}

          {step === "sent" && (
            <div className="space-y-6 animate-fade-up">
              <div className="rounded-xl border border-border bg-card p-6 md:p-8 text-center">
                <CheckCircle2 className="w-12 h-12 text-primary mx-auto mb-4" />
                <h2 className="font-display text-xl font-semibold text-foreground mb-2">
                  Mulțumim!
                </h2>
                <p className="font-body text-sm text-muted-foreground leading-relaxed">
                  Rezultatele au fost pregătite pentru trimitere. Vă rugăm să confirmați trimiterea emailului din aplicația dumneavoastră de email.
                </p>
                <p className="font-body text-sm text-muted-foreground leading-relaxed mt-2">
                  Un specialist va analiza rezultatele și vă va contacta pe adresa <strong>{clientEmail}</strong>.
                </p>
              </div>

              <div className="flex justify-center">
                <Button variant="outline" onClick={handleReset} className="gap-2">
                  <RotateCcw className="w-4 h-4" />
                  Repetă testul
                </Button>
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default QidsTestPage;
