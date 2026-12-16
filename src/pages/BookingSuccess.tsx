import { useSearchParams, Link } from "react-router-dom";
import { useMemo } from "react";
import { format, parse } from "date-fns";
import { ro } from "date-fns/locale";
import { CalendarIcon, Clock, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { getSlotEnd, psychologists } from "@/data/services";
import { useDemoServices } from "@/hooks/use-demo-services";

const BookingSuccess = () => {
  const [searchParams] = useSearchParams();

  const serviceSlug = searchParams.get("serviciu") || "";
  const dateStr = searchParams.get("data") || "";
  const timeStr = searchParams.get("ora") || "";
  const psychologistId = searchParams.get("psiholog") || "";
  const sessionType = searchParams.get("tip") || "fizica";

  const psychologist = psychologists.find((p) => p.id === psychologistId);
  const { data: allServices = [] } = useDemoServices();

  const service = useMemo(
    () => allServices.find((s) => s.slug === serviceSlug),
    [serviceSlug, allServices]
  );

  const dateObj = useMemo(() => {
    try {
      return parse(dateStr, "yyyy-MM-dd", new Date());
    } catch {
      return null;
    }
  }, [dateStr]);

  if (!service || !dateObj || !timeStr) {
    return (
      <div className="min-h-screen bg-background flex flex-col">
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h1 className="font-display text-3xl font-medium text-foreground mb-4">
              Pagină invalidă
            </h1>
            <Button asChild>
              <Link to="/">Acasă</Link>
            </Button>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />
      <main className="flex-1 pt-24 pb-16">
        <div className="container mx-auto px-4 md:px-6 max-w-2xl text-center">
          <div className="flex justify-center mb-6">
            <CheckCircle2 className="h-16 w-16 text-primary" />
          </div>

          <h1 className="font-display text-3xl md:text-4xl font-medium text-foreground mb-4">
            Demonstrație confirmată!
          </h1>
          <p className="font-body text-muted-foreground mb-10">
            Ai explorat selectarea unei ședințe. Nu s-a creat o programare reală.
          </p>

          <div className="rounded-xl border border-border bg-card p-6 mb-8 shadow-sm text-left">
            <h2 className="font-display text-xl font-medium text-foreground mb-4 text-center">
              Detalii ședință
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 font-body text-sm">
              {psychologist && (
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="h-5 w-5 text-primary shrink-0" />
                  <div>
                    <p className="text-muted-foreground">Psiholog</p>
                    <p className="font-medium text-foreground">{psychologist.name}</p>
                  </div>
                </div>
              )}
              <div className="flex items-center gap-3">
                <CheckCircle2 className="h-5 w-5 text-primary shrink-0" />
                <div>
                  <p className="text-muted-foreground">Serviciu</p>
                  <p className="font-medium text-foreground">{service.title}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 className="h-5 w-5 text-primary shrink-0" />
                <div>
                  <p className="text-muted-foreground">Tip ședință</p>
                  <p className="font-medium text-foreground">
                    {sessionType === "online" ? "Ședință online" : "Ședință fizică"}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <CalendarIcon className="h-5 w-5 text-primary shrink-0" />
                <div>
                  <p className="text-muted-foreground">Data</p>
                  <p className="font-medium text-foreground">
                    {format(dateObj, "EEEE, d MMMM yyyy", { locale: ro })}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="h-5 w-5 text-primary shrink-0" />
                <div>
                  <p className="text-muted-foreground">Interval orar</p>
                  <p className="font-medium text-foreground">
                    {timeStr} — {getSlotEnd(timeStr)}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 className="h-5 w-5 text-primary shrink-0" />
                <div>
                  <p className="text-muted-foreground">Preț</p>
                  <p className="font-medium text-foreground">{service.price} RON</p>
                </div>
              </div>
            </div>
            <p className="text-center font-bold italic text-foreground mt-4">
              Nu se efectuează plăți și nu se trimit emailuri.
            </p>
          </div>

          <Button asChild size="lg" className="font-body">
            <Link to="/">Înapoi la pagina principală</Link>
          </Button>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default BookingSuccess;
