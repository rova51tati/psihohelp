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
import {
  rosenbergQuestions,
  rosenbergOptions,
  calculateRosenbergScore,
} from "@/data/rosenberg-test";
import { cn } from "@/lib/utils";
const TOTAL_QUESTIONS = rosenbergQuestions.length;

const RosenbergTestPage = () => {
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
          <Link
            to="/teste"
            className="inline-flex items-center gap-2 font-body text-sm text-muted-foreground hover:text-primary transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            Înapoi la teste
          </Link>

          <div className="flex items-center justify-between mb-2">
            <h1 className="font-display text-2xl md:text-3xl font-semibold text-foreground">
              Scala Rosenberg
            </h1>
            <ReportFlag itemTitle="Scala Rosenberg" itemType="test" />
          </div>
          <p className="font-body text-muted-foreground mb-6 text-sm leading-relaxed">
            Scala de autoevaluare a stimei de sine
          </p>

          <div className="space-y-4 mb-10 rounded-xl border border-border bg-card p-5 md:p-6">
            <div>
              <h2 className="font-display text-base font-semibold text-foreground mb-1">Ce este Scala Rosenberg?</h2>
              <p className="font-body text-sm text-muted-foreground leading-relaxed">
                Scala de Stima de Sine Rosenberg (RSES) este unul dintre cele mai utilizate instrumente psihometrice la nivel mondial, dezvoltat de sociologul Morris Rosenberg în 1965. Măsoară nivelul global al stimei de sine — adică percepția generală pe care o ai despre propria valoare ca persoană.
              </p>
            </div>
            <div>
              <h2 className="font-display text-base font-semibold text-foreground mb-1">Cui se adresează?</h2>
              <p className="font-body text-sm text-muted-foreground leading-relaxed">
                Testul se adresează adolescenților și adulților care doresc să înțeleagă mai bine cum se raportează la propria persoană. Este recomandat persoanelor care se confruntă cu nesiguranță, autocritică excesivă sau care doresc o autoevaluare în contextul dezvoltării personale sau al consilierii psihologice.
              </p>
            </div>
            <div>
              <h2 className="font-display text-base font-semibold text-foreground mb-1">Particularități</h2>
              <p className="font-body text-sm text-muted-foreground leading-relaxed">
                Scala conține 10 afirmații, dintre care 5 sunt formulate pozitiv și 5 negativ (itemi cu punctare inversată: 2, 5, 6, 8, 9). Scorul total variază de la 0 la 30. Interpretarea: 0-14 (stimă de sine scăzută), 15-24 (stimă de sine normală), 25-30 (stimă de sine ridicată). Timpul de completare este de aproximativ 3 minute.
              </p>
            </div>
          </div>

          <p className="font-body text-muted-foreground/70 text-sm mb-8">
            Indicați măsura în care sunteți de acord cu fiecare afirmație de mai
            jos.
          </p>

          {step === "test" && (
            <>
              <div className="mb-10">
                <div className="flex justify-between text-xs font-body text-muted-foreground mb-2">
                  <span>
                    {answeredCount} din {TOTAL_QUESTIONS} întrebări
                  </span>
                  <span>{Math.round(progress)}%</span>
                </div>
                <Progress value={progress} className="h-2" />
              </div>

              <div className="space-y-10">
                {rosenbergQuestions.map((q) => (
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
                      onValueChange={(val) =>
                        handleAnswer(q.id, parseInt(val))
                      }
                    >
                      <div className="space-y-3">
                        {rosenbergOptions.map((option, idx) => (
                          <div key={idx} className="flex items-start gap-3">
                            <RadioGroupItem
                              value={idx.toString()}
                              id={`rq${q.id}-${idx}`}
                              className="mt-0.5"
                            />
                            <Label
                              htmlFor={`rq${q.id}-${idx}`}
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
                    onClick={() => {
                      setStep("sent");
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                    className="gap-2 border-dashed border-orange-400 text-orange-600 hover:bg-orange-50"
                  >
                    ⚡ Skip (dev)
                  </Button>
                )}
              </div>
            </>
          )}

          {step === "sent" && <DemoTestResult result={calculateRosenbergScore(answers)} onReset={handleReset} />}

        </div>
      </main>
      <Footer />
    </div>
  );
};

export default RosenbergTestPage;
