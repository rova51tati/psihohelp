import { useState, useMemo } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { format, addDays, startOfWeek, isWeekend, isBefore, startOfDay, isToday } from "date-fns";
import { ro } from "date-fns/locale";
import { ChevronLeft, ChevronRight, Clock, Calendar as CalendarIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  bookableServices,
  generateTimeSlots,
  getSlotEnd,
  getMockBookedSlots,
} from "@/data/services";

const BookingPage = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const initialService = searchParams.get("serviciu") || bookableServices[0].slug;

  const [selectedService, setSelectedService] = useState(initialService);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [weekStart, setWeekStart] = useState(() => {
    const now = new Date();
    const ws = startOfWeek(now, { weekStartsOn: 1 });
    // If we're on weekend, jump to next week
    return isBefore(addDays(ws, 4), now) ? addDays(ws, 7) : ws;
  });

  const bookedSlots = useMemo(() => getMockBookedSlots(), []);
  const timeSlots = useMemo(() => generateTimeSlots(), []);
  const service = bookableServices.find((s) => s.slug === selectedService)!;

  // Generate weekdays for current week view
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
      `/rezervare/confirmare?serviciu=${selectedService}&data=${dateStr}&ora=${time}`
    );
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />
      <main className="flex-1 pt-24 pb-16">
        <div className="container mx-auto px-4 md:px-6">
          {/* Title */}
          <div className="text-center mb-10">
            <h1 className="font-display text-3xl md:text-4xl lg:text-5xl font-medium text-foreground mb-3">
              Rezervă o ședință
            </h1>
            <p className="font-body text-muted-foreground text-lg max-w-2xl mx-auto">
              Alege serviciul dorit, data și ora care ți se potrivesc
            </p>
          </div>

          {/* Service selector */}
          <div className="max-w-md mx-auto mb-10">
            <label className="font-body text-sm text-muted-foreground mb-2 block">
              Selectează serviciul
            </label>
            <Select value={selectedService} onValueChange={setSelectedService}>
              <SelectTrigger className="font-body">
                <SelectValue />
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

          {/* Week navigation */}
          <div className="flex items-center justify-between max-w-5xl mx-auto mb-6">
            <Button
              variant="ghost"
              size="icon"
              onClick={handlePrevWeek}
              disabled={!canGoPrev}
            >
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

          {/* Legend */}
          <div className="flex items-center justify-center gap-6 mb-6 font-body text-sm">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded bg-primary/10 border border-primary/30" />
              <span className="text-muted-foreground">Disponibil</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded bg-muted border border-border" />
              <span className="text-muted-foreground">Ocupat</span>
            </div>
          </div>

          {/* Calendar grid */}
          <div className="max-w-5xl mx-auto overflow-x-auto">
            <div className="min-w-[640px]">
              {/* Day headers */}
              <div className="grid grid-cols-[80px_repeat(5,1fr)] gap-1 mb-2">
                <div /> {/* empty corner */}
                {weekDays.map((day) => (
                  <div
                    key={day.toISOString()}
                    className={cn(
                      "text-center py-3 rounded-lg font-body",
                      isToday(day)
                        ? "bg-primary/10 text-primary font-semibold"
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

              {/* Time slots */}
              {timeSlots.map((time) => (
                <div
                  key={time}
                  className="grid grid-cols-[80px_repeat(5,1fr)] gap-1 mb-1"
                >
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
                        {booked ? "Ocupat" : past ? "—" : `${time} - ${getSlotEnd(time)}`}
                      </button>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default BookingPage;
