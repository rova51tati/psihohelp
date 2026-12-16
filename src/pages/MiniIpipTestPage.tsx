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
import { miniIpipQuestions, miniIpipOptions, traitNames, calculateMiniIpipScore } from "@/data/mini-ipip-test";
import { cn } from "@/lib/utils";

const TOTAL_QUESTIONS = miniIpipQuestions.length;

const MiniIpipTestPage = () => {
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
            <h1 className="font-display text-2xl md:text-3xl font-semibold text-foreground">Mini-IPIP</h1>
            <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-muted text-muted-foreground border border-border">
              Instrument Necomercial
            </span>
            <div className="ml-auto"><ReportFlag itemTitle="Mini-IPIP" itemType="test" /></div>
          </div>
          <p className="font-body text-muted-foreground mb-6 text-sm leading-relaxed">
            Big Five Personalitate – 20 itemi
          </p>

          <div className="space-y-4 mb-10 rounded-xl border border-border bg-card p-5 md:p-6">
            <div>
              <h2 className="font-display text-base font-semibold text-foreground mb-1">Ce este Mini-IPIP?</h2>
              <p className="font-body text-sm text-muted-foreground leading-relaxed">
                Mini-IPIP (Donnellan et al., 2006) este o versiune scurtă a International Personality Item Pool, cu 20 de itemi (4 per dimensiune Big Five). Evaluează Extraversia, Agreabilitatea, Conștiinciozitatea, Stabilitatea Emoțională și Deschiderea, cu proprietăți psihometrice bune chiar și în format redus.
              </p>
            </div>
            <div>
              <h2 className="font-display text-base font-semibold text-foreground mb-1">Cui se adresează?</h2>
              <p className="font-body text-sm text-muted-foreground leading-relaxed">
                Adulților și adolescenților care doresc o evaluare mai detaliată a personalității lor Big Five, cu o balanță bună între acuratețe și timp de completare.
              </p>
            </div>
            <div>
              <h2 className="font-display text-base font-semibold text-foreground mb-1">Particularități</h2>
              <p className="font-body text-sm text-muted-foreground leading-relaxed">
                20 itemi, scala Likert 1–5 (Foarte fals → Foarte adevărat). Scor per dimensiune: media celor 4 itemi (cu inversare unde este cazul), de la 1 la 5. Timp de completare: ~4 minute.
              </p>
            </div>
          </div>

          <p className="font-body text-muted-foreground/70 text-sm mb-8">
            Răspunde de la <strong>1 = Foarte fals</strong> la <strong>5 = Foarte adevărat</strong> pentru fiecare afirmație.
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
                {miniIpipQuestions.map((q) => (
                  <div key={q.id} className={cn("rounded-xl border p-5 md:p-6 transition-colors", answers[q.id] !== undefined ? "border-primary/30 bg-primary/5" : "border-border bg-card")}>
                    <p className="font-body text-sm font-semibold text-foreground mb-4">{q.id}. {q.text}</p>
                    <RadioGroup value={answers[q.id]?.toString()} onValueChange={(val) => handleAnswer(q.id, parseInt(val))}>
                      <div className="flex flex-wrap gap-3">
                        {miniIpipOptions.map((option, idx) => (
                          <div key={idx} className="flex items-center gap-2">
                            <RadioGroupItem value={idx.toString()} id={`mq${q.id}-${idx}`} />
                            <Label htmlFor={`mq${q.id}-${idx}`} className="font-body text-xs text-muted-foreground cursor-pointer">
                              <span className="font-semibold text-foreground/70 mr-1">{idx + 1}.</span>{option}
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

          {step === "sent" && <DemoTestResult result={calculateMiniIpipScore(answers)} onReset={handleReset} />}

        </div>
      </main>
      <Footer />
    </div>
  );
};

export default MiniIpipTestPage;
