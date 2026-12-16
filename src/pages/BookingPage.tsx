import { useState, useMemo, useEffect } from "react";
import { useNavigate, useSearchParams, Link } from "react-router-dom";
import { format, addDays, startOfWeek, isBefore, startOfDay, isToday, parse } from "date-fns";
import { ro } from "date-fns/locale";
import { ChevronLeft, ChevronRight, Clock, Calendar as CalendarIcon, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  generateTimeSlots,
  getSlotEnd,
  psychologists,
  getMockBookedSlots,
} from "@/data/services";
import { useDemoServices } from "@/hooks/use-demo-services";

const BookingPage = () => {
  const { data: bookableServices = [] } = useDemoServices();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const initialService = searchParams.get("serviciu") || "";
  const initialPsychologist = searchParams.get("psiholog") || "";
  const initialSessionType = (searchParams.get("tip") || "") as "fizica" | "online" | "";
  const isConfirmed = searchParams.get("confirmat") === "1";
  const confirmedDate = searchParams.get("data") || "";
  const confirmedTime = searchParams.get("ora") || "";

  const [selectedPsychologist, setSelectedPsychologist] = useState(initialPsychologist);
  const [selectedService, setSelectedService] = useState(initialService);
  const [sessionType, setSessionType] = useState<"fizica" | "online" | "">(initialSessionType);
  const [showConfirmation, setShowConfirmation] = useState(isConfirmed);

  const [weekStart, setWeekStart] = useState(() => {
    if (isConfirmed && confirmedDate) {
      try {
        const d = parse(confirmedDate, "yyyy-MM-dd", new Date());
        return startOfWeek(d, { weekStartsOn: 1 });
      } catch { /* fall through */ }
    }
    const now = new Date();
    const ws = startOfWeek(now, { weekStartsOn: 1 });
    return isBefore(addDays(ws, 4), now) ? addDays(ws, 7) : ws;
  });

  useEffect(() => {
    if (showConfirmation) {
      const timer = setTimeout(() => setShowConfirmation(false), 8000);
      return () => clearTimeout(timer);
    }
  }, [showConfirmation]);

  const bookedSlots = useMemo(() => getMockBookedSlots(selectedPsychologist), [selectedPsychologist]);
  const timeSlots = useMemo(() => generateTimeSlots(), []);
  const allSelected = selectedPsychologist && selectedService && sessionType;

  const weekDays = useMemo(() => {
    const days: Date[] = [];
    for (let i = 0; i < 5; i++) {
      days.push(addDays(weekStart, i));
    }
    return days;
  }, [weekStart]);

  const handlePrevWeek = () => setWeekStart((prev) => addDays(prev, -7));
  const handleNextWeek = () => setWeekStart((prev) => addDays(prev, 7));

  const canGoPrev = !isBefore(addDays(weekStart, -7), startOfWeek(new Date(), { weekStartsOn: 1 }));

  const isSlotBooked = (date: Date, time: string) => {
    const key = format(date, "yyyy-MM-dd");
    return bookedSlots[key]?.includes(time) || false;
  };

  const isSlotPast = (date: Date, time: string) => {
    if (!isToday(date)) return isBefore(date, startOfDay(new Date()));
    const [h] = time.split(":").map(Number);
    return h <= new Date().getHours();
  };

  const handleSlotClick = (date: Date, time: string) => {
    const dateStr = format(date, "yyyy-MM-dd");
    navigate(
      `/rezervare/confirmare?serviciu=${selectedService}&data=${dateStr}&ora=${time}&psiholog=${selectedPsychologist}&tip=${sessionType}`
    );
  };

  // In confirmed mode, check if the confirmed slot is the one being rendered
  const isConfirmedSlot = (date: Date, time: string) => {
    if (!isConfirmed) return false;
    return format(date, "yyyy-MM-dd") === confirmedDate && time === confirmedTime;
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />
      <main className="flex-1 pt-24 pb-16">
        <div className="container mx-auto px-4 md:px-6">
          <p className="text-center font-body text-sm text-muted-foreground mb-6">Calendar demonstrativ — selecțiile nu creează programări reale.</p>

          {isConfirmed ? (
            <>
              {/* Confirmed view: banner + calendar only */}
              <div className="max-w-2xl mx-auto mb-10 rounded-xl border-2 border-primary bg-primary/5 p-6 text-center animate-in fade-in slide-in-from-top-4 duration-500">
                <CheckCircle2 className="h-10 w-10 text-primary mx-auto mb-3" />
                <h2 className="font-display text-2xl font-medium text-foreground mb-2">
                  Demonstrație confirmată!
                </h2>
                <p className="font-body text-muted-foreground">
                  Ai selectat în calendarul demonstrativ{" "}
                  <span className="font-semibold text-foreground">
                    {(() => {
                      try {
                        const d = parse(confirmedDate, "yyyy-MM-dd", new Date());
                        return format(d, "EEEE, d MMMM yyyy", { locale: ro });
                      } catch {
                        return confirmedDate;
                      }
                    })()}
                  </span>{" "}
                  la ora{" "}
                  <span className="font-semibold text-foreground">
                    {confirmedTime} — {getSlotEnd(confirmedTime)}
                  </span>
                </p>
                <p className="font-body text-sm font-bold italic text-foreground mt-3">
                  Nu este o programare reală și nu se efectuează plăți.
                </p>
                <p className="font-body text-xs text-muted-foreground mt-2">
                  Nu se salvează date personale și nu se trimit emailuri.
                </p>
              </div>

              {/* Week navigation */}
              <div className="flex items-center justify-between max-w-5xl mx-auto mb-6">
                <Button variant="ghost" size="icon" onClick={handlePrevWeek} disabled={!canGoPrev}>
                  <ChevronLeft className="h-5 w-5" />
                </Button>
                <div className="flex items-center gap-2 text-foreground font-body font-medium">
                  <CalendarIcon className="h-4 w-4 text-primary" />
                  {format(weekDays[0], "d MMM", { locale: ro })} —{" "}
                  {format(weekDays[4], "d MMM yyyy", { locale: ro })}
                </div>
                <Button variant="ghost" size="icon" onClick={handleNextWeek}>
                  <ChevronRight className="h-5 w-5" />
                </Button>
              </div>

              {/* Legend with confirmed indicator */}
              <div className="flex items-center justify-center gap-6 mb-6 font-body text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded bg-primary/10 border border-primary/30" />
                  <span className="text-muted-foreground">Disponibil</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded bg-muted border border-border" />
                  <span className="text-muted-foreground">Rezervat</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded bg-primary border border-primary" />
                  <span className="text-muted-foreground">Rezervarea ta</span>
                </div>
              </div>

              {/* Calendar grid */}
              <div className="max-w-5xl mx-auto overflow-x-auto">
                <div className="min-w-[640px]">
                  <div className="grid grid-cols-[80px_repeat(5,1fr)] gap-1 mb-2">
                    <div />
                    {weekDays.map((day) => (
                      <div
                        key={day.toISOString()}
                        className={cn(
                          "text-center py-3 rounded-lg font-body",
                          format(day, "yyyy-MM-dd") === confirmedDate
                            ? "bg-primary/10 text-primary font-semibold"
                            : isToday(day)
                              ? "bg-primary/5 text-primary font-semibold"
                              : "text-foreground"
                        )}
                      >
                        <div className="text-xs uppercase tracking-wider text-muted-foreground">
                          {format(day, "EEE", { locale: ro })}
                        </div>
                        <div className="text-lg font-medium">{format(day, "d")}</div>
                      </div>
                    ))}
                  </div>

                  {timeSlots.map((time) => (
                    <div key={time} className="grid grid-cols-[80px_repeat(5,1fr)] gap-1 mb-1">
                      <div className="flex items-center justify-end pr-3 font-body text-xs text-muted-foreground">
                        <Clock className="h-3 w-3 mr-1" />
                        {time}
                      </div>
                      {weekDays.map((day) => {
                        const confirmed = isConfirmedSlot(day, time);
                        const booked = isSlotBooked(day, time);
                        const past = isSlotPast(day, time);
                        const disabled = booked || past || confirmed;
                        return (
                          <button
                            key={`${day.toISOString()}-${time}`}
                            disabled={disabled}
                            className={cn(
                              "h-11 rounded-md text-xs font-body transition-all duration-200",
                              confirmed
                                ? "bg-primary text-primary-foreground font-semibold border-2 border-primary shadow-md"
                                : disabled
                                  ? "bg-muted/50 text-muted-foreground/40 cursor-not-allowed border border-border/50"
                                  : "bg-primary/5 border border-primary/20 text-primary cursor-default"
                            )}
                          >
                            {confirmed
                              ? `✓ ${time} - ${getSlotEnd(time)}`
                              : booked
                                ? "Rezervat"
                                : past
                                  ? "—"
                                  : `${time} - ${getSlotEnd(time)}`}
                          </button>
                        );
                      })}
                    </div>
                  ))}
                </div>
              </div>

              {/* Back button */}
              <div className="text-center mt-10">
                <Button asChild variant="outline" size="lg" className="font-body">
                  <Link to="/">Înapoi la pagina principală</Link>
                </Button>
              </div>
            </>
          ) : (
            <>
              {/* Normal booking view */}
              <div className="text-center mb-10">
                <h1 className="font-display text-3xl md:text-4xl lg:text-5xl font-medium text-foreground mb-3">
                  Rezervă o ședință
                </h1>
                <p className="font-body text-muted-foreground text-lg max-w-2xl mx-auto mb-2">
                  Alege serviciul dorit, data și ora care ți se potrivesc
                </p>
                <p className="font-body text-muted-foreground text-base max-w-2xl mx-auto">
                  Pentru rezervarea unei discuții gratuite de 50 minute — Prima Ședință, vă rugăm să completați formularul din pagina de{" "}
                  <Link to="/#contact" className="text-primary underline hover:text-primary/80 font-medium">
                    Contact
                  </Link>
                  .
                </p>
              </div>

              {/* Psychologist selector */}
              <div className="max-w-md mx-auto mb-6">
                <label className="font-body text-sm text-muted-foreground mb-2 block">
                  Selectează psihologul
                </label>
                <RadioGroup
                  value={selectedPsychologist}
                  onValueChange={setSelectedPsychologist}
                  className="grid grid-cols-1 sm:grid-cols-2 gap-3"
                >
                  {psychologists.map((p) => (
                    <Label
                      key={p.id}
                      htmlFor={p.id}
                      className={cn(
                        "flex items-center gap-3 rounded-xl border-2 p-4 cursor-pointer transition-all font-body",
                        selectedPsychologist === p.id
                          ? "border-primary bg-primary/5"
                          : "border-border hover:border-primary/40"
                      )}
                    >
                      <RadioGroupItem value={p.id} id={p.id} />
                      <span className="font-medium text-foreground text-sm">{p.name}</span>
                    </Label>
                  ))}
                </RadioGroup>
              </div>

              {/* Service selector */}
              <div className="max-w-md mx-auto mb-6">
                <label className="font-body text-sm text-muted-foreground mb-2 block">
                  Selectează serviciul
                </label>
                <Select value={selectedService} onValueChange={setSelectedService}>
                  <SelectTrigger className="font-body">
                    <SelectValue placeholder="Alege un serviciu" />
                  </SelectTrigger>
                  <SelectContent>
                    {bookableServices.map((s) => (
                      <SelectItem key={s.slug} value={s.slug} className="font-body">
                        {s.title} — {s.price} RON
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Session type selector */}
              <div className="max-w-md mx-auto mb-10">
                <label className="font-body text-sm text-muted-foreground mb-2 block">
                  Tipul ședinței
                </label>
                <RadioGroup
                  value={sessionType}
                  onValueChange={(v) => setSessionType(v as "fizica" | "online")}
                  className="grid grid-cols-2 gap-3"
                >
                  <Label
                    htmlFor="session-fizica"
                    className={cn(
                      "flex items-center gap-3 rounded-xl border-2 p-4 cursor-pointer transition-all font-body",
                      sessionType === "fizica"
                        ? "border-primary bg-primary/5"
                        : "border-border hover:border-primary/40"
                    )}
                  >
                    <RadioGroupItem value="fizica" id="session-fizica" />
                    <span className="font-medium text-foreground text-sm">Ședință fizică</span>
                  </Label>
                  <Label
                    htmlFor="session-online"
                    className={cn(
                      "flex items-center gap-3 rounded-xl border-2 p-4 cursor-pointer transition-all font-body",
                      sessionType === "online"
                        ? "border-primary bg-primary/5"
                        : "border-border hover:border-primary/40"
                    )}
                  >
                    <RadioGroupItem value="online" id="session-online" />
                    <span className="font-medium text-foreground text-sm">Ședință online</span>
                  </Label>
                </RadioGroup>
              </div>

              {/* Calendar section */}
              {allSelected ? (
                <>
                  <div className="flex items-center justify-between max-w-5xl mx-auto mb-6">
                    <Button variant="ghost" size="icon" onClick={handlePrevWeek} disabled={!canGoPrev}>
                      <ChevronLeft className="h-5 w-5" />
                    </Button>
                    <div className="flex items-center gap-2 text-foreground font-body font-medium">
                      <CalendarIcon className="h-4 w-4 text-primary" />
                      {format(weekDays[0], "d MMM", { locale: ro })} —{" "}
                      {format(weekDays[4], "d MMM yyyy", { locale: ro })}
                    </div>
                    <Button variant="ghost" size="icon" onClick={handleNextWeek}>
                      <ChevronRight className="h-5 w-5" />
                    </Button>
                  </div>

                  <div className="flex items-center justify-center gap-6 mb-6 font-body text-sm">
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 rounded bg-primary/10 border border-primary/30" />
                      <span className="text-muted-foreground">Disponibil</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 rounded bg-muted border border-border" />
                      <span className="text-muted-foreground">Rezervat</span>
                    </div>
                  </div>

                  <div className="max-w-5xl mx-auto overflow-x-auto">
                    <div className="min-w-[640px]">
                      <div className="grid grid-cols-[80px_repeat(5,1fr)] gap-1 mb-2">
                        <div />
                        {weekDays.map((day) => (
                          <div
                            key={day.toISOString()}
                            className={cn(
                              "text-center py-3 rounded-lg font-body",
                              isToday(day) ? "bg-primary/10 text-primary font-semibold" : "text-foreground"
                            )}
                          >
                            <div className="text-xs uppercase tracking-wider text-muted-foreground">
                              {format(day, "EEE", { locale: ro })}
                            </div>
                            <div className="text-lg font-medium">{format(day, "d")}</div>
                          </div>
                        ))}
                      </div>

                      {timeSlots.map((time) => (
                        <div key={time} className="grid grid-cols-[80px_repeat(5,1fr)] gap-1 mb-1">
                          <div className="flex items-center justify-end pr-3 font-body text-xs text-muted-foreground">
                            <Clock className="h-3 w-3 mr-1" />
                            {time}
                          </div>
                          {weekDays.map((day) => {
                            const booked = isSlotBooked(day, time);
                            const past = isSlotPast(day, time);
                            const disabled = booked || past;
                            return (
                              <button
                                key={`${day.toISOString()}-${time}`}
                                disabled={disabled}
                                onClick={() => handleSlotClick(day, time)}
                                className={cn(
                                  "h-11 rounded-md text-xs font-body transition-all duration-200",
                                  disabled
                                    ? "bg-muted/50 text-muted-foreground/40 cursor-not-allowed border border-border/50"
                                    : "bg-primary/5 border border-primary/20 text-primary hover:bg-primary hover:text-primary-foreground hover:shadow-md cursor-pointer"
                                )}
                              >
                                {booked ? "Rezervat" : past ? "—" : `${time} - ${getSlotEnd(time)}`}
                              </button>
                            );
                          })}
                        </div>
                      ))}
                    </div>
                  </div>
                </>
              ) : (
                <div className="text-center py-16 font-body text-muted-foreground">
                  <CalendarIcon className="h-12 w-12 mx-auto mb-4 text-muted-foreground/40" />
                  <p className="text-lg">Selectează psihologul, serviciul și tipul ședinței pentru a vedea calendarul disponibil.</p>
                </div>
              )}
            </>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default BookingPage;
