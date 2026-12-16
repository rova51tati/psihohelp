import { useSearchParams, Link, useNavigate } from "react-router-dom";
import { useEffect, useMemo } from "react";
import { format, parse } from "date-fns";
import { ro } from "date-fns/locale";
import { ArrowLeft, CalendarIcon, Clock, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { getSlotEnd, psychologists } from "@/data/services";
import { useDemoServices } from "@/hooks/use-demo-services";

const BookingConfirmation = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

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

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  if (!service || !dateObj || !timeStr) {
    return (
      <div className="min-h-screen bg-background flex flex-col">
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h1 className="font-display text-3xl font-medium text-foreground mb-4">
              Rezervare invalidă
            </h1>
            <Button asChild>
              <Link to="/rezervare">Înapoi la calendar</Link>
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
        <div className="container mx-auto px-4 md:px-6 max-w-3xl">
          {/* Back link */}
          <Link
            to={`/rezervare?serviciu=${serviceSlug}`}
            className="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors mb-8 font-body"
          >
            <ArrowLeft className="w-4 h-4" />
            Înapoi la calendar
          </Link>

          <h1 className="font-display text-3xl md:text-4xl font-medium text-foreground mb-8">
            Confirmă rezervarea
          </h1>

          {/* Booking summary card */}
          <div className="rounded-xl border border-border bg-card p-6 mb-10 shadow-sm">
            <h2 className="font-display text-xl font-medium text-foreground mb-4">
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
              Demonstrație — nu se efectuează nicio plată.
            </p>
          </div>

          <div className="bg-card rounded-xl border border-border p-6 text-center space-y-5">
            <h2 className="font-display text-xl">Confirmare demonstrativă</h2>
            <p className="font-body text-muted-foreground">Nu introduci date personale. Ora va fi evidențiată doar în calendarul acestei demonstrații; nu se creează o programare reală, nu se efectuează plăți și nu se trimite email.</p>
            <Button onClick={() => navigate(`/rezervare?serviciu=${serviceSlug}&psiholog=${psychologistId}&tip=${sessionType}&confirmat=1&data=${dateStr}&ora=${timeStr}`)}>Confirmă demonstrația</Button>
          </div>

        </div>
      </main>
      <Footer />
    </div>
  );
};

export default BookingConfirmation;
