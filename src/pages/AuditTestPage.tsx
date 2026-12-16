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
import { auditQuestions, calculateAuditScore } from "@/data/audit-test";
import { cn } from "@/lib/utils";

const TOTAL_QUESTIONS = auditQuestions.length;

const AuditTestPage = () => {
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
            <h1 className="font-display text-2xl md:text-3xl font-semibold text-foreground">AUDIT</h1>
            <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-muted text-muted-foreground border border-border">
              Instrument Necomercial
            </span>
            <div className="ml-auto"><ReportFlag itemTitle="AUDIT" itemType="test" /></div>
          </div>
          <p className="font-body text-muted-foreground mb-6 text-sm leading-relaxed">
            Chestionar pentru consumul de alcool — Organizația Mondială a Sănătății
          </p>

          <div className="space-y-4 mb-10 rounded-xl border border-border bg-card p-5 md:p-6">
            <div>
              <h2 className="font-display text-base font-semibold text-foreground mb-1">Ce este AUDIT?</h2>
              <p className="font-body text-sm text-muted-foreground leading-relaxed">
                Alcohol Use Disorders Identification Test (AUDIT) a fost dezvoltat de Organizația Mondială a Sănătății (OMS) ca instrument de screening pentru identificarea consumului nociv și a dependenței de alcool. Este validat în multiple studii internaționale și recomandat în practica medicală primară ca metodă eficientă și rapidă de evaluare.
              </p>
            </div>
            <div>
              <h2 className="font-display text-base font-semibold text-foreground mb-1">Cui se adresează?</h2>
              <p className="font-body text-sm text-muted-foreground leading-relaxed">
                Testul se adresează adulților care doresc o evaluare obiectivă a tiparelor proprii de consum de alcool din ultimele 12 luni. Poate fi util și pentru identificarea riscului înainte de consultul medical sau psihologic.
              </p>
            </div>
            <div>
              <h2 className="font-display text-base font-semibold text-foreground mb-1">Particularități</h2>
              <p className="font-body text-sm text-muted-foreground leading-relaxed">
                10 întrebări grupate în 3 domenii: consum (Q1–Q3), simptome de dependență (Q4–Q6) și consecințe nocive (Q7–Q10). Scor total: 0–40. Interpretare: 0–7 (risc scăzut), 8–15 (consum riscant), 16–19 (consum nociv), 20+ (posibilă dependență).<br />
                <span className="font-medium text-foreground/80">1 drink = 1 unitate = 12 g alcool pur = 1 bere (350 ml) = 1 pahar vin (150 ml) = 1 shot de tărie (40 ml).</span>
              </p>
            </div>
          </div>

          <p className="font-body text-muted-foreground/70 text-sm mb-8">
            Alege răspunsul care te descrie cel mai bine în <strong>ultimele 12 luni</strong>.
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
                {auditQuestions.map((q) => (
                  <div key={q.id} className={cn("rounded-xl border p-5 md:p-6 transition-colors", answers[q.id] !== undefined ? "border-primary/30 bg-primary/5" : "border-border bg-card")}>
                    <p className="font-body text-sm font-semibold text-foreground mb-4">{q.id}. {q.text}</p>
                    <RadioGroup value={answers[q.id]?.toString()} onValueChange={(val) => handleAnswer(q.id, parseInt(val))}>
                      <div className="space-y-3">
                        {q.options.map((option, idx) => (
                          <div key={idx} className="flex items-start gap-3">
                            <RadioGroupItem value={idx.toString()} id={`aq${q.id}-${idx}`} className="mt-0.5" />
                            <Label htmlFor={`aq${q.id}-${idx}`} className="font-body text-sm text-muted-foreground leading-relaxed cursor-pointer">{option}</Label>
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

          {step === "sent" && <DemoTestResult result={calculateAuditScore(answers)} onReset={handleReset} />}

        </div>
      </main>
      <Footer />
    </div>
  );
};

export default AuditTestPage;
