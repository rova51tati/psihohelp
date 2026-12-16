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
import { relationalQuestions, relationalOptions, calculateRelationalScore } from "@/data/relational-test";
import { cn } from "@/lib/utils";

const TOTAL_QUESTIONS = relationalQuestions.length;

const RelationalTestPage = () => {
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


  const satisfactionQuestions = relationalQuestions.filter((q) => q.type === "satisfaction");
  const loveLanguageQuestions = relationalQuestions.filter((q) => q.type === "love_language");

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
            <h1 className="font-display text-2xl md:text-3xl font-semibold text-foreground">Scala Relațională</h1>
            <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-muted text-muted-foreground border border-border">
              Instrument Necomercial
            </span>
            <div className="ml-auto"><ReportFlag itemTitle="Scala Relațională" itemType="test" /></div>
          </div>
          <p className="font-body text-muted-foreground mb-6 text-sm leading-relaxed">
            Satisfacția în relație & Limbajele Iubirii
          </p>

          <div className="space-y-4 mb-10 rounded-xl border border-border bg-card p-5 md:p-6">
            <div>
              <h2 className="font-display text-base font-semibold text-foreground mb-1">Ce este Scala Relațională?</h2>
              <p className="font-body text-sm text-muted-foreground leading-relaxed">
                Chestionar combinat, în versiune necomercială, care evaluează două aspecte complementare ale vieții relaționale: satisfacția generală în relația de cuplu (5 itemi) și limbajul iubirii dominant — modul în care preferi să primești și să oferi afecțiune (5 itemi, bazat pe modelul Dr. Gary Chapman).
              </p>
            </div>
            <div>
              <h2 className="font-display text-base font-semibold text-foreground mb-1">Cui se adresează?</h2>
              <p className="font-body text-sm text-muted-foreground leading-relaxed">
                Persoanelor aflate într-o relație de cuplu care doresc să înțeleagă mai bine dinamica relației lor și modul în care comunică afecțiunea. Util în consiliere de cuplu sau în explorarea personală.
              </p>
            </div>
            <div>
              <h2 className="font-display text-base font-semibold text-foreground mb-1">Particularități</h2>
              <p className="font-body text-sm text-muted-foreground leading-relaxed">
                10 itemi total. Prima parte (5 itemi) evaluează satisfacția relațională pe o scală 1–5. A doua parte (5 itemi) identifică limbajul iubirii dominant. Timp de completare: ~3 minute.
              </p>
            </div>
          </div>

          <p className="font-body text-muted-foreground/70 text-sm mb-8">
            Evaluează cât de adevărat este pentru tine fiecare enunț, pe o scală de la <strong>1 (Deloc)</strong> la <strong>5 (Complet)</strong>.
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

              {/* Satisfacție relațională */}
              <h3 className="font-display text-base font-semibold text-foreground mb-4">Partea I – Satisfacție relațională</h3>
              <div className="space-y-8 mb-10">
                {satisfactionQuestions.map((q) => (
                  <div key={q.id} className={cn("rounded-xl border p-5 md:p-6 transition-colors", answers[q.id] !== undefined ? "border-primary/30 bg-primary/5" : "border-border bg-card")}>
                    <p className="font-body text-sm font-semibold text-foreground mb-4">{q.id}. {q.text}</p>
                    <RadioGroup value={answers[q.id]?.toString()} onValueChange={(val) => handleAnswer(q.id, parseInt(val))}>
                      <div className="flex flex-wrap gap-3">
                        {relationalOptions.map((option, idx) => (
                          <div key={idx} className="flex items-center gap-2">
                            <RadioGroupItem value={idx.toString()} id={`rq${q.id}-${idx}`} />
                            <Label htmlFor={`rq${q.id}-${idx}`} className="font-body text-xs text-muted-foreground cursor-pointer">{option}</Label>
                          </div>
                        ))}
                      </div>
                    </RadioGroup>
                  </div>
                ))}
              </div>

              {/* Limbajele iubirii */}
              <h3 className="font-display text-base font-semibold text-foreground mb-4">Partea II – Limbajele iubirii</h3>
              <div className="space-y-8 mb-10">
                {loveLanguageQuestions.map((q) => (
                  <div key={q.id} className={cn("rounded-xl border p-5 md:p-6 transition-colors", answers[q.id] !== undefined ? "border-primary/30 bg-primary/5" : "border-border bg-card")}>
                    <p className="font-body text-sm font-semibold text-foreground mb-4">{q.id}. {q.text}</p>
                    <RadioGroup value={answers[q.id]?.toString()} onValueChange={(val) => handleAnswer(q.id, parseInt(val))}>
                      <div className="flex flex-wrap gap-3">
                        {relationalOptions.map((option, idx) => (
                          <div key={idx} className="flex items-center gap-2">
                            <RadioGroupItem value={idx.toString()} id={`rq${q.id}-${idx}`} />
                            <Label htmlFor={`rq${q.id}-${idx}`} className="font-body text-xs text-muted-foreground cursor-pointer">{option}</Label>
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

          {step === "sent" && <DemoTestResult result={calculateRelationalScore(answers)} onReset={handleReset} />}

        </div>
      </main>
      <Footer />
    </div>
  );
};

export default RelationalTestPage;
