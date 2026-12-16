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
import { ArrowLeft, ArrowRight, RotateCcw, CheckCircle2, Loader2 } from "lucide-react";
import { gad7Questions, gad7Options, calculateGad7Score } from "@/data/gad7-test";
import { cn } from "@/lib/utils";

const TOTAL_QUESTIONS = gad7Questions.length;

const Gad7TestPage = () => {
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [step, setStep] = useState<"test" | "sent">("test");

  const answeredCount = Object.keys(answers).length;
  const allAnswered = answeredCount === TOTAL_QUESTIONS;
  const progress = (answeredCount / TOTAL_QUESTIONS) * 100;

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
          <Link to="/teste" className="inline-flex items-center gap-2 font-body text-sm text-muted-foreground hover:text-primary transition-colors mb-8">
            <ArrowLeft className="w-4 h-4" />
            Înapoi la teste
          </Link>

          <div className="flex flex-wrap items-center gap-3 mb-2">
            <h1 className="font-display text-2xl md:text-3xl font-semibold text-foreground">GAD-7</h1>
            <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-muted text-muted-foreground border border-border">
              Instrument Necomercial
            </span>
            <div className="ml-auto"><ReportFlag itemTitle="GAD-7" itemType="test" /></div>
          </div>
          <p className="font-body text-muted-foreground mb-6 text-sm leading-relaxed">
            Chestionar pentru Tulburarea de Anxietate Generalizată
          </p>

          <div className="space-y-4 mb-10 rounded-xl border border-border bg-card p-5 md:p-6">
            <div>
              <h2 className="font-display text-base font-semibold text-foreground mb-1">Ce este GAD-7?</h2>
              <p className="font-body text-sm text-muted-foreground leading-relaxed">
                Generalized Anxiety Disorder-7 (GAD-7) este un chestionar clinic standardizat, dezvoltat de Robert L. Spitzer, Kurt Kroenke, Janet B.W. Williams și Bernd Löwe (2006), bazat pe criteriile DSM-IV pentru tulburarea de anxietate generalizată. Este validat atât în mediul clinic, cât și în populația generală, cu o sensibilitate de 89% și specificitate de 82%.
              </p>
            </div>
            <div>
              <h2 className="font-display text-base font-semibold text-foreground mb-1">Cui se adresează?</h2>
              <p className="font-body text-sm text-muted-foreground leading-relaxed">
                Testul se adresează adulților care doresc o evaluare orientativă a simptomelor de anxietate generalizată din ultimele 2 săptămâni. Este util ca screening inițial sau pentru monitorizarea evoluției în timp.
              </p>
            </div>
            <div>
              <h2 className="font-display text-base font-semibold text-foreground mb-1">Particularități</h2>
              <p className="font-body text-sm text-muted-foreground leading-relaxed">
                7 itemi, fiecare notat de la 0 (deloc) la 3 (aproape în fiecare zi). Scorul total: 0–21. Interpretare: 0–4 (anxietate minimă), 5–9 (ușoară), 10–14 (moderată), 15–21 (severă). Timp de completare: ~2 minute.
              </p>
            </div>
          </div>

          <p className="font-body text-muted-foreground/70 text-sm mb-8">
            Pentru fiecare afirmație, indică cât de des ai fost deranjat/ă în <strong>ultimele 2 săptămâni</strong>.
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
                {gad7Questions.map((q) => (
                  <div key={q.id} className={cn("rounded-xl border p-5 md:p-6 transition-colors", answers[q.id] !== undefined ? "border-primary/30 bg-primary/5" : "border-border bg-card")}>
                    <p className="font-body text-sm font-semibold text-foreground mb-4">{q.id}. {q.text}</p>
                    <RadioGroup value={answers[q.id]?.toString()} onValueChange={(val) => handleAnswer(q.id, parseInt(val))}>
                      <div className="space-y-3">
                        {gad7Options.map((option, idx) => (
                          <div key={idx} className="flex items-start gap-3">
                            <RadioGroupItem value={idx.toString()} id={`gq${q.id}-${idx}`} className="mt-0.5" />
                            <Label htmlFor={`gq${q.id}-${idx}`} className="font-body text-sm text-muted-foreground leading-relaxed cursor-pointer">{option}</Label>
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

          {step === "sent" && <DemoTestResult result={calculateGad7Score(answers)} onReset={handleReset} />}

        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Gad7TestPage;
