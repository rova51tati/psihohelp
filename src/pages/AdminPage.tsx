import { useState, useMemo, useCallback } from "react";
import { format, addDays, startOfWeek, isBefore, isToday } from "date-fns";
import { ro } from "date-fns/locale";
import { ChevronLeft, ChevronRight, Clock, Calendar as CalendarIcon, Lock, Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { generateTimeSlots, getSlotEnd, psychologists } from "@/data/services";
import {
  getBookedSlotsForPsychologist,
  addBooking,
  removeBooking,
} from "@/lib/bookings-store";
import { toast } from "@/hooks/use-toast";

const ADMIN_PASSWORD = "eva2024";

const AdminPage = () => {
  const [authenticated, setAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  const [passwordError, setPasswordError] = useState(false);

  const [selectedPsychologist, setSelectedPsychologist] = useState(psychologists[0].id);
  const [weekStart, setWeekStart] = useState(() => {
    const now = new Date();
    const ws = startOfWeek(now, { weekStartsOn: 1 });
    return isBefore(addDays(ws, 4), now) ? addDays(ws, 7) : ws;
  });
  const [refreshKey, setRefreshKey] = useState(0);

  const timeSlots = useMemo(() => generateTimeSlots(), []);

  const bookedSlots = useMemo(
    () => getBookedSlotsForPsychologist(selectedPsychologist),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [selectedPsychologist, refreshKey]
  );

  const weekDays = useMemo(() => {
    const days: Date[] = [];
    for (let i = 0; i < 5; i++) days.push(addDays(weekStart, i));
    return days;
  }, [weekStart]);

  const canGoPrev = !isBefore(addDays(weekStart, -7), startOfWeek(new Date(), { weekStartsOn: 1 }));

  const isSlotBooked = useCallback(
    (date: Date, time: string) => {
      const key = format(date, "yyyy-MM-dd");
      return bookedSlots[key]?.includes(time) || false;
    },
    [bookedSlots]
  );

  const handleToggleSlot = (date: Date, time: string) => {
    const dateStr = format(date, "yyyy-MM-dd");
    const entry = { psychologistId: selectedPsychologist, date: dateStr, time };
    const booked = isSlotBooked(date, time);

    if (booked) {
      removeBooking(entry);
      toast({ title: "Programare ștearsă", description: `${dateStr} la ${time}` });
    } else {
      addBooking(entry);
      toast({ title: "Programare adăugată", description: `${dateStr} la ${time}` });
    }
    setRefreshKey((k) => k + 1);
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === ADMIN_PASSWORD) {
      setAuthenticated(true);
      setPasswordError(false);
    } else {
      setPasswordError(true);
    }
  };

  if (!authenticated) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center px-4">
        <div className="w-full max-w-sm">
          <div className="text-center mb-8">
            <Lock className="h-12 w-12 mx-auto mb-4 text-primary" />
            <h1 className="font-display text-2xl font-medium text-foreground mb-2">
              Panou Admin
            </h1>
            <p className="font-body text-sm text-muted-foreground">
              Introduceți parola pentru acces
            </p>
          </div>
          <form onSubmit={handleLogin} className="space-y-4">
            <Input
              type="password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setPasswordError(false);
              }}
              placeholder="Parolă"
              className="font-body"
              autoFocus
            />
            {passwordError && (
              <p className="text-sm text-destructive font-body">Parolă incorectă</p>
            )}
            <Button type="submit" className="w-full font-body">
              Accesează
            </Button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 md:px-6 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="font-display text-3xl font-medium text-foreground">
              Panou Admin — Programări
            </h1>
            <p className="font-body text-sm text-muted-foreground mt-1">
              Click pe un slot pentru a-l adăuga/șterge
            </p>
          </div>
          <Button variant="outline" onClick={() => setAuthenticated(false)} className="font-body">
            Deconectare
          </Button>
        </div>

        {/* Psychologist selector */}
        <div className="max-w-md mb-8">
          <label className="font-body text-sm text-muted-foreground mb-2 block">
            Psiholog
          </label>
          <RadioGroup
            value={selectedPsychologist}
            onValueChange={setSelectedPsychologist}
            className="grid grid-cols-1 sm:grid-cols-2 gap-3"
          >
            {psychologists.map((p) => (
              <Label
                key={p.id}
                htmlFor={`admin-${p.id}`}
                className={cn(
                  "flex items-center gap-3 rounded-xl border-2 p-4 cursor-pointer transition-all font-body",
                  selectedPsychologist === p.id
                    ? "border-primary bg-primary/5"
                    : "border-border hover:border-primary/40"
                )}
              >
                <RadioGroupItem value={p.id} id={`admin-${p.id}`} />
                <span className="font-medium text-foreground text-sm">{p.name}</span>
              </Label>
            ))}
          </RadioGroup>
        </div>

        {/* Week navigation */}
        <div className="flex items-center justify-between max-w-5xl mb-6">
          <Button variant="ghost" size="icon" onClick={() => setWeekStart((p) => addDays(p, -7))} disabled={!canGoPrev}>
            <ChevronLeft className="h-5 w-5" />
          </Button>
          <div className="flex items-center gap-2 text-foreground font-body font-medium">
            <CalendarIcon className="h-4 w-4 text-primary" />
            {format(weekDays[0], "d MMM", { locale: ro })} —{" "}
            {format(weekDays[4], "d MMM yyyy", { locale: ro })}
          </div>
          <Button variant="ghost" size="icon" onClick={() => setWeekStart((p) => addDays(p, 7))}>
            <ChevronRight className="h-5 w-5" />
          </Button>
        </div>

        {/* Legend */}
        <div className="flex items-center gap-6 mb-6 font-body text-sm">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded bg-primary/10 border border-primary/30" />
            <span className="text-muted-foreground">Disponibil — click pentru a ocupa</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded bg-destructive/20 border border-destructive/40" />
            <span className="text-muted-foreground">Ocupat — click pentru a elibera</span>
          </div>
        </div>

        {/* Calendar grid */}
        <div className="max-w-5xl overflow-x-auto">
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
                  return (
                    <button
                      key={`${day.toISOString()}-${time}`}
                      onClick={() => handleToggleSlot(day, time)}
                      className={cn(
                        "h-11 rounded-md text-xs font-body transition-all duration-200 cursor-pointer flex items-center justify-center gap-1",
                        booked
                          ? "bg-destructive/10 border border-destructive/30 text-destructive hover:bg-destructive/20"
                          : "bg-primary/5 border border-primary/20 text-primary hover:bg-primary/15"
                      )}
                    >
                      {booked ? (
                        <>
                          <Trash2 className="h-3 w-3" />
                          Ocupat
                        </>
                      ) : (
                        <>
                          <Plus className="h-3 w-3" />
                          {time} - {getSlotEnd(time)}
                        </>
                      )}
                    </button>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminPage;
