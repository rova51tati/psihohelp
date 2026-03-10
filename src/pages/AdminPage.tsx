import { useState, useMemo, useCallback, useEffect, lazy, Suspense } from "react";
import { format, addDays, startOfWeek, isBefore, isToday } from "date-fns";
import { ro } from "date-fns/locale";
import { ChevronLeft, ChevronRight, Clock, Calendar as CalendarIcon, Lock, Plus, Trash2, Save, DollarSign, LogOut, Mail, FileText } from "lucide-react";

const AdminPosts = lazy(() => import("@/components/AdminPosts"));
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { generateTimeSlots, getSlotEnd, psychologists } from "@/data/services";
import { useBookedSlots } from "@/hooks/use-booked-slots";
import { toast } from "@/hooks/use-toast";
import { useServicePrices } from "@/hooks/use-service-prices";
import { supabase } from "@/integrations/supabase/client";
import { useQueryClient } from "@tanstack/react-query";
import type { Session } from "@supabase/supabase-js";

const AdminPage = () => {
  const [session, setSession] = useState<Session | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [resetMode, setResetMode] = useState(false);
  const [resetSent, setResetSent] = useState(false);
  const [recoveryMode, setRecoveryMode] = useState(false);
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [selectedPsychologist, setSelectedPsychologist] = useState(psychologists[0].id);
  const [weekStart, setWeekStart] = useState(() => {
    const now = new Date();
    const ws = startOfWeek(now, { weekStartsOn: 1 });
    return isBefore(addDays(ws, 4), now) ? addDays(ws, 7) : ws;
  });
  

  // Price management state
  const { data: servicePrices, isLoading: pricesLoading } = useServicePrices();
  const queryClient = useQueryClient();
  const [editedPrices, setEditedPrices] = useState<Record<string, number>>({});
  const [savingPrice, setSavingPrice] = useState<string | null>(null);

  // Email template state
  const [emailTemplate, setEmailTemplate] = useState({
    subject: "",
    heading: "",
    disclaimer: "",
    cta_text: "",
    cta_url: "",
  });
  const [originalTemplate, setOriginalTemplate] = useState(emailTemplate);
  const [templateLoading, setTemplateLoading] = useState(true);
  const [savingTemplate, setSavingTemplate] = useState(false);

  // Load email template
  useEffect(() => {
    const loadTemplate = async () => {
      const { data } = await supabase
        .from("email_templates" as any)
        .select("*")
        .eq("id", "test-results")
        .maybeSingle();
      if (data) {
        const t = {
          subject: (data as any).subject || "",
          heading: (data as any).heading || "",
          disclaimer: (data as any).disclaimer || "",
          cta_text: (data as any).cta_text || "",
          cta_url: (data as any).cta_url || "",
        };
        setEmailTemplate(t);
        setOriginalTemplate(t);
      }
      setTemplateLoading(false);
    };
    if (isAdmin) loadTemplate();
  }, [isAdmin]);

  const templateChanged = JSON.stringify(emailTemplate) !== JSON.stringify(originalTemplate);

  const handleSaveTemplate = async () => {
    setSavingTemplate(true);
    try {
      const { error } = await supabase
        .from("email_templates" as any)
        .update({
          subject: emailTemplate.subject,
          heading: emailTemplate.heading,
          disclaimer: emailTemplate.disclaimer,
          cta_text: emailTemplate.cta_text,
          cta_url: emailTemplate.cta_url,
          updated_at: new Date().toISOString(),
        } as any)
        .eq("id", "test-results");
      if (error) throw error;
      setOriginalTemplate(emailTemplate);
      toast({ title: "Salvat", description: "Template-ul email a fost actualizat" });
    } catch {
      toast({ title: "Eroare", description: "Nu s-a putut salva template-ul", variant: "destructive" });
    } finally {
      setSavingTemplate(false);
    }
  };

  const timeSlots = useMemo(() => generateTimeSlots(), []);

  // Auth state listener
  useEffect(() => {
    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (_event, session) => {
      if (_event === "PASSWORD_RECOVERY") {
        setRecoveryMode(true);
      }
      setSession(session);
      if (session?.user) {
        // Check admin role
        const { data } = await supabase
          .from("user_roles")
          .select("role")
          .eq("user_id", session.user.id)
          .eq("role", "admin")
          .maybeSingle();
        setIsAdmin(!!data);
      } else {
        setIsAdmin(false);
      }
      setLoading(false);
    });

    supabase.auth.getSession().then(async ({ data: { session } }) => {
      setSession(session);
      if (session?.user) {
        const { data } = await supabase
          .from("user_roles")
          .select("role")
          .eq("user_id", session.user.id)
          .eq("role", "admin")
          .maybeSingle();
        setIsAdmin(!!data);
      }
      setLoading(false);
    });

    return () => subscription.unsubscribe();
  }, []);

  const { data: bookedSlots = {}, refetch: refetchSlots } = useBookedSlots(selectedPsychologist);

  // Fetch full booking details for admin view
  const [bookingDetails, setBookingDetails] = useState<Record<string, Record<string, { client_first_name: string; client_last_name: string; client_phone: string; client_email: string; service_slug: string; session_type: string }>>>({});

  const fetchBookingDetails = useCallback(async () => {
    if (!isAdmin) return;
    const { data, error } = await supabase
      .from("bookings")
      .select("booking_date, booking_time, client_first_name, client_last_name, client_phone, client_email, service_slug, session_type")
      .eq("psychologist_id", selectedPsychologist);
    if (!error && data) {
      const details: typeof bookingDetails = {};
      for (const row of data) {
        if (!details[row.booking_date]) details[row.booking_date] = {};
        details[row.booking_date][row.booking_time] = {
          client_first_name: row.client_first_name,
          client_last_name: row.client_last_name,
          client_phone: row.client_phone,
          client_email: row.client_email,
          service_slug: row.service_slug,
          session_type: row.session_type,
        };
      }
      setBookingDetails(details);
    }
  }, [isAdmin, selectedPsychologist]);

  useEffect(() => {
    fetchBookingDetails();
  }, [fetchBookingDetails]);

  const getBookingInfo = (date: Date, time: string) => {
    const key = format(date, "yyyy-MM-dd");
    return bookingDetails[key]?.[time] || null;
  };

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

  const handleToggleSlot = async (date: Date, time: string) => {
    const dateStr = format(date, "yyyy-MM-dd");
    const booked = isSlotBooked(date, time);

    if (booked) {
      const { error } = await supabase
        .from("bookings")
        .delete()
        .eq("psychologist_id", selectedPsychologist)
        .eq("booking_date", dateStr)
        .eq("booking_time", time);

      if (error) {
        toast({ title: "Eroare", description: "Nu s-a putut șterge programarea", variant: "destructive" });
        return;
      }
      toast({ title: "Programare ștearsă", description: `${dateStr} la ${time}` });
    } else {
      const { error } = await supabase
        .from("bookings")
        .insert({
          psychologist_id: selectedPsychologist,
          booking_date: dateStr,
          booking_time: time,
          service_slug: "manual",
          session_type: "fizica",
          client_last_name: "Admin",
          client_first_name: "Manual",
          client_phone: "0000000000",
          client_email: "admin@manual.local",
          payment_method: "card",
        });

      if (error) {
        toast({ title: "Eroare", description: "Nu s-a putut adăuga programarea", variant: "destructive" });
        return;
      }
      toast({ title: "Programare adăugată", description: `${dateStr} la ${time}` });
    }
    refetchSlots();
    fetchBookingDetails();
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError("");
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) {
      setLoginError("Email sau parolă incorectă");
    }
  };

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError("");
    if (!email) {
      setLoginError("Introduceți adresa de email");
      return;
    }
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: window.location.origin + "/admin",
    });
    if (error) {
      setLoginError("Eroare la trimiterea emailului de resetare");
    } else {
      setResetSent(true);
    }
  };

  const handleUpdatePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError("");
    if (newPassword.length < 6) {
      setLoginError("Parola trebuie să aibă minim 6 caractere");
      return;
    }
    if (newPassword !== confirmPassword) {
      setLoginError("Parolele nu coincid");
      return;
    }
    const { error } = await supabase.auth.updateUser({ password: newPassword });
    if (error) {
      setLoginError("Eroare la actualizarea parolei");
    } else {
      setRecoveryMode(false);
      setNewPassword("");
      setConfirmPassword("");
      toast({ title: "Succes", description: "Parola a fost schimbată cu succes" });
    }
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
  };

  const handleSavePrice = async (slug: string) => {
    const newPrice = editedPrices[slug];
    if (newPrice === undefined) return;

    setSavingPrice(slug);
    try {
      const { data, error } = await supabase.functions.invoke("update-service-price", {
        body: { slug, price: newPrice },
      });

      if (error || !data?.success) {
        toast({ title: "Eroare", description: data?.error || "Nu s-a putut salva", variant: "destructive" });
      } else {
        toast({ title: "Salvat", description: `Prețul a fost actualizat la ${newPrice} RON` });
        queryClient.invalidateQueries({ queryKey: ["service-prices"] });
        setEditedPrices((prev) => {
          const next = { ...prev };
          delete next[slug];
          return next;
        });
      }
    } catch {
      toast({ title: "Eroare", description: "Eroare de rețea", variant: "destructive" });
    } finally {
      setSavingPrice(null);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p className="font-body text-muted-foreground">Se încarcă...</p>
      </div>
    );
  }

  if (recoveryMode && session) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center px-4">
        <div className="w-full max-w-sm">
          <div className="text-center mb-8">
            <Lock className="h-12 w-12 mx-auto mb-4 text-primary" />
            <h1 className="font-display text-2xl font-medium text-foreground mb-2">
              Schimbă parola
            </h1>
            <p className="font-body text-sm text-muted-foreground">
              Introduceți noua parolă
            </p>
          </div>
          <form onSubmit={handleUpdatePassword} className="space-y-4">
            <Input
              type="password"
              value={newPassword}
              onChange={(e) => { setNewPassword(e.target.value); setLoginError(""); }}
              placeholder="Parola nouă"
              className="font-body"
              autoFocus
            />
            <Input
              type="password"
              value={confirmPassword}
              onChange={(e) => { setConfirmPassword(e.target.value); setLoginError(""); }}
              placeholder="Confirmă parola"
              className="font-body"
            />
            {loginError && (
              <p className="text-sm text-destructive font-body">{loginError}</p>
            )}
            <Button type="submit" className="w-full font-body">
              Salvează parola
            </Button>
          </form>
        </div>
      </div>
    );
  }

  if (!session || !isAdmin) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center px-4">
        <div className="w-full max-w-sm">
          <div className="text-center mb-8">
            <Lock className="h-12 w-12 mx-auto mb-4 text-primary" />
            <h1 className="font-display text-2xl font-medium text-foreground mb-2">
              Panou Admin
            </h1>
            <p className="font-body text-sm text-muted-foreground">
              Autentificați-vă pentru acces
            </p>
          </div>
          {resetMode ? (
            <form onSubmit={handleResetPassword} className="space-y-4">
              {resetSent ? (
                <div className="text-center space-y-3">
                  <p className="font-body text-sm text-foreground">
                    Un email de resetare a fost trimis la <strong>{email}</strong>. Verifică inbox-ul.
                  </p>
                  <Button
                    type="button"
                    variant="outline"
                    className="w-full font-body"
                    onClick={() => { setResetMode(false); setResetSent(false); }}
                  >
                    Înapoi la autentificare
                  </Button>
                </div>
              ) : (
                <>
                  <Input
                    type="email"
                    value={email}
                    onChange={(e) => { setEmail(e.target.value); setLoginError(""); }}
                    placeholder="Email"
                    className="font-body"
                    autoFocus
                  />
                  {loginError && (
                    <p className="text-sm text-destructive font-body">{loginError}</p>
                  )}
                  <Button type="submit" className="w-full font-body">
                    Trimite link de resetare
                  </Button>
                  <button
                    type="button"
                    className="w-full text-sm text-muted-foreground hover:text-primary font-body transition-colors"
                    onClick={() => { setResetMode(false); setLoginError(""); }}
                  >
                    Înapoi la autentificare
                  </button>
                </>
              )}
            </form>
          ) : (
            <form onSubmit={handleLogin} className="space-y-4">
              <Input
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setLoginError("");
                }}
                placeholder="Email"
                className="font-body"
                autoFocus
              />
              <Input
                type="password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setLoginError("");
                }}
                placeholder="Parolă"
                className="font-body"
              />
              {loginError && (
                <p className="text-sm text-destructive font-body">{loginError}</p>
              )}
              {session && !isAdmin && (
                <p className="text-sm text-destructive font-body">
                  Contul nu are permisiuni de administrator.
                </p>
              )}
              <Button type="submit" className="w-full font-body">
                Accesează
              </Button>
              <button
                type="button"
                className="w-full text-sm text-muted-foreground hover:text-primary font-body transition-colors"
                onClick={() => { setResetMode(true); setLoginError(""); }}
              >
                Am uitat parola
              </button>
            </form>
          )}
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
              Panou Admin
            </h1>
            <p className="font-body text-sm text-muted-foreground mt-1">
              {session.user.email}
            </p>
          </div>
          <Button variant="outline" onClick={handleLogout} className="font-body">
            <LogOut className="h-4 w-4 mr-2" />
            Deconectare
          </Button>
        </div>

        <Tabs defaultValue="programari" className="w-full">
          <TabsList className="mb-8">
            <TabsTrigger value="programari" className="font-body">
              <CalendarIcon className="h-4 w-4 mr-2" />
              Programări
            </TabsTrigger>
            <TabsTrigger value="preturi" className="font-body">
              <DollarSign className="h-4 w-4 mr-2" />
              Prețuri Servicii
            </TabsTrigger>
            <TabsTrigger value="email" className="font-body">
              <Mail className="h-4 w-4 mr-2" />
              Email Teste
            </TabsTrigger>
            <TabsTrigger value="postari" className="font-body">
              <FileText className="h-4 w-4 mr-2" />
              Postări
            </TabsTrigger>
          </TabsList>

          {/* Programari Tab */}
          <TabsContent value="programari">
            <p className="font-body text-sm text-muted-foreground mb-6">
              Click pe un slot pentru a-l adăuga/șterge
            </p>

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
                      const info = booked ? getBookingInfo(day, time) : null;
                      return (
                        <button
                          key={`${day.toISOString()}-${time}`}
                          onClick={() => handleToggleSlot(day, time)}
                          title={info ? `${info.client_first_name} ${info.client_last_name}\n${info.client_phone}\n${info.client_email}\n${info.service_slug} (${info.session_type})` : undefined}
                          className={cn(
                            "rounded-md text-xs font-body transition-all duration-200 cursor-pointer flex flex-col items-center justify-center gap-0.5",
                            booked
                              ? "bg-destructive/10 border border-destructive/30 text-destructive hover:bg-destructive/20 h-16 py-1"
                              : "bg-primary/5 border border-primary/20 text-primary hover:bg-primary/15 h-11"
                          )}
                        >
                          {booked && info ? (
                            <>
                              <span className="font-semibold truncate max-w-full px-1">
                                {info.client_first_name} {info.client_last_name}
                              </span>
                              <span className="text-[10px] opacity-70 truncate max-w-full px-1">
                                {info.client_phone}
                              </span>
                            </>
                          ) : booked ? (
                            <>
                              <Trash2 className="h-3 w-3" />
                              <span>Ocupat</span>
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
          </TabsContent>

          {/* Preturi Tab */}
          <TabsContent value="preturi">
            <p className="font-body text-sm text-muted-foreground mb-6">
              Modifică prețurile serviciilor. Schimbările se salvează în baza de date.
            </p>

            {pricesLoading ? (
              <p className="font-body text-muted-foreground">Se încarcă...</p>
            ) : (
              <div className="max-w-lg space-y-4">
                {servicePrices?.map((service) => {
                  const currentValue = editedPrices[service.slug] ?? service.price;
                  const isChanged = editedPrices[service.slug] !== undefined && editedPrices[service.slug] !== service.price;
                  return (
                    <div key={service.slug} className="flex items-center gap-4 p-4 rounded-xl border border-border bg-card">
                      <div className="flex-1">
                        <p className="font-body font-medium text-foreground text-sm">{service.title}</p>
                        <p className="font-body text-xs text-muted-foreground">{service.duration} minute</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <Input
                          type="number"
                          min={0}
                          max={10000}
                          value={currentValue}
                          onChange={(e) =>
                            setEditedPrices((prev) => ({
                              ...prev,
                              [service.slug]: parseInt(e.target.value) || 0,
                            }))
                          }
                          className="w-24 font-body text-right"
                        />
                        <span className="font-body text-sm text-muted-foreground">RON</span>
                        <Button
                          size="sm"
                          variant={isChanged ? "default" : "ghost"}
                          disabled={!isChanged || savingPrice === service.slug}
                          onClick={() => handleSavePrice(service.slug)}
                        >
                          <Save className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </TabsContent>

          {/* Email Template Tab */}
          <TabsContent value="email">
            <div className="flex flex-col lg:flex-row gap-8">
              {/* Edit fields */}
              <div className="w-full lg:w-80 shrink-0 space-y-4">
                <p className="font-body text-sm text-muted-foreground">
                  Editează câmpurile pentru a personaliza emailul. Previzualizarea se actualizează în timp real.
                  Folosește <code className="bg-muted px-1 rounded text-xs">{"{{testName}}"}</code>, <code className="bg-muted px-1 rounded text-xs">{"{{score}}"}</code>, <code className="bg-muted px-1 rounded text-xs">{"{{maxScore}}"}</code>.
                </p>

                <div>
                  <Label className="font-body text-sm mb-1.5 block">Subiect email</Label>
                  <Input
                    value={emailTemplate.subject}
                    onChange={(e) => setEmailTemplate((p) => ({ ...p, subject: e.target.value }))}
                    placeholder="Rezultat {{testName}}"
                    className="font-body"
                  />
                </div>
                <div>
                  <Label className="font-body text-sm mb-1.5 block">Titlu din email</Label>
                  <Input
                    value={emailTemplate.heading}
                    onChange={(e) => setEmailTemplate((p) => ({ ...p, heading: e.target.value }))}
                    placeholder="Rezultat {{testName}}"
                    className="font-body"
                  />
                </div>
                <div>
                  <Label className="font-body text-sm mb-1.5 block">Disclaimer / Notă</Label>
                  <Textarea
                    value={emailTemplate.disclaimer}
                    onChange={(e) => setEmailTemplate((p) => ({ ...p, disclaimer: e.target.value }))}
                    rows={3}
                    className="font-body"
                  />
                </div>
                <div>
                  <Label className="font-body text-sm mb-1.5 block">Text buton</Label>
                  <Input
                    value={emailTemplate.cta_text}
                    onChange={(e) => setEmailTemplate((p) => ({ ...p, cta_text: e.target.value }))}
                    className="font-body"
                  />
                </div>
                <div>
                  <Label className="font-body text-sm mb-1.5 block">Link buton</Label>
                  <Input
                    value={emailTemplate.cta_url}
                    onChange={(e) => setEmailTemplate((p) => ({ ...p, cta_url: e.target.value }))}
                    className="font-body"
                  />
                </div>

                <Button
                  onClick={handleSaveTemplate}
                  disabled={!templateChanged || savingTemplate}
                  className="font-body w-full"
                >
                  <Save className="h-4 w-4 mr-2" />
                  {savingTemplate ? "Se salvează..." : "Salvează template"}
                </Button>
              </div>

              {/* Live email preview */}
              <div className="flex-1 min-w-0">
                <p className="font-body text-xs text-muted-foreground mb-2 uppercase tracking-wider">Previzualizare email</p>
                <div className="border border-border rounded-xl overflow-hidden bg-white shadow-sm max-h-[80vh] overflow-y-auto">
                  <div style={{ fontFamily: "Georgia, serif", maxWidth: 600, margin: "0 auto", padding: 32, color: "#3a3a3a" }}>
                    {/* Header */}
                    <div style={{ textAlign: "center", marginBottom: 32 }}>
                      <h1 style={{ fontSize: 24, color: "#5c6b5e", margin: 0 }}>EVA Psihologie</h1>
                      <p style={{ fontSize: 14, color: "#8a8a8a", marginTop: 4 }}>Servicii profesionale de psihologie</p>
                    </div>

                    {/* Intro */}
                    <p style={{ fontSize: 15, color: "#555", lineHeight: 1.6, marginBottom: 8 }}>
                      Îți mulțumim că ai completat testul <em>{"{{testName}}"}</em> pe site-ul nostru. Sperăm că acest test te va ajuta să înveți mai multe despre tine.
                    </p>
                    <p style={{ fontSize: 15, color: "#555", lineHeight: 1.6, marginBottom: 24 }}>
                      Mai jos găsești detaliat rezultatul.
                    </p>

                    {/* Heading */}
                    <h2 style={{ fontSize: 20, fontWeight: "bold", color: "#5c6b5e", textAlign: "center", margin: "0 0 16px 0" }}>
                      {emailTemplate.heading || "Rezultat {{testName}}"}
                    </h2>

                    {/* Rezultate Generale */}
                    <div style={{ background: "#f8f7f4", borderRadius: 12, padding: 28, marginBottom: 24 }}>
                      <h3 style={{ fontSize: 18, fontWeight: "bold", color: "#5c6b5e", margin: "0 0 12px 0" }}>Rezultate Generale</h3>

                      <div style={{ background: "white", borderRadius: 8, padding: 20, marginBottom: 16 }}>
                        <p style={{ fontSize: 14, color: "#666", margin: "0 0 8px 0" }}>Scor total</p>
                        <p style={{ fontSize: 28, fontWeight: "bold", color: "#5c6b5e", margin: 0 }}>{"{{score}}"}/{"{{maxScore}}"}</p>
                      </div>

                      <div style={{ background: "white", borderRadius: 8, padding: 20, marginBottom: 16 }}>
                        <p style={{ fontSize: 14, color: "#666", margin: "0 0 8px 0" }}>Evaluare</p>
                        <p style={{ fontSize: 18, fontWeight: 600, color: "#5c6b5e", margin: 0 }}>Exemplu de interpretare</p>
                      </div>

                      <p style={{ fontSize: 14, color: "#4a4a4a", lineHeight: 1.7, margin: "12px 0 0 0" }}>
                        Ai obținut X puncte din maximum Y. Descrierea generală a rezultatului bazată pe interpretare.
                      </p>
                    </div>

                    {/* Concluzii Cheie */}
                    <div style={{ marginBottom: 24 }}>
                      <h3 style={{ fontSize: 18, fontWeight: "bold", color: "#5c6b5e", margin: "0 0 12px 0" }}>Concluzii Cheie</h3>
                      <ul style={{ paddingLeft: 20, margin: 0 }}>
                        <li style={{ fontSize: 14, color: "#4a4a4a", marginBottom: 8, lineHeight: 1.6 }}>Concluzie personalizată bazată pe scorul obținut</li>
                        <li style={{ fontSize: 14, color: "#4a4a4a", marginBottom: 8, lineHeight: 1.6 }}>Observație relevantă despre starea evaluată</li>
                        <li style={{ fontSize: 14, color: "#4a4a4a", marginBottom: 8, lineHeight: 1.6 }}>Aspecte pozitive sau puncte de atenție identificate</li>
                        <li style={{ fontSize: 14, color: "#4a4a4a", marginBottom: 8, lineHeight: 1.6 }}>Perspectivă generală asupra rezultatului</li>
                      </ul>
                    </div>

                    {/* Recomandări */}
                    <div style={{ marginBottom: 24 }}>
                      <h3 style={{ fontSize: 18, fontWeight: "bold", color: "#5c6b5e", margin: "0 0 12px 0" }}>Recomandări</h3>
                      <p style={{ fontSize: 14, color: "#555", lineHeight: 1.6, margin: "0 0 12px 0" }}>
                        Având în vedere rezultatul tău, îți recomandăm următoarele strategii:
                      </p>
                      <ul style={{ paddingLeft: 20, margin: 0 }}>
                        <li style={{ fontSize: 14, color: "#4a4a4a", marginBottom: 8, lineHeight: 1.6 }}>Recomandare personalizată 1</li>
                        <li style={{ fontSize: 14, color: "#4a4a4a", marginBottom: 8, lineHeight: 1.6 }}>Recomandare personalizată 2</li>
                        <li style={{ fontSize: 14, color: "#4a4a4a", marginBottom: 8, lineHeight: 1.6 }}>Recomandare personalizată 3</li>
                        <li style={{ fontSize: 14, color: "#4a4a4a", marginBottom: 8, lineHeight: 1.6 }}>Recomandare personalizată 4</li>
                      </ul>
                    </div>

                    {/* Pașii Următori */}
                    <div style={{ marginBottom: 24 }}>
                      <h3 style={{ fontSize: 18, fontWeight: "bold", color: "#5c6b5e", margin: "0 0 12px 0" }}>Pașii Următori</h3>
                      <p style={{ fontSize: 14, color: "#555", lineHeight: 1.6, margin: "0 0 12px 0" }}>
                        Iată ce poți face în continuare:
                      </p>
                      <ul style={{ paddingLeft: 20, margin: 0 }}>
                        <li style={{ fontSize: 14, color: "#4a4a4a", marginBottom: 8, lineHeight: 1.6 }}>Pas următor personalizat 1</li>
                        <li style={{ fontSize: 14, color: "#4a4a4a", marginBottom: 8, lineHeight: 1.6 }}>Pas următor personalizat 2</li>
                        <li style={{ fontSize: 14, color: "#4a4a4a", marginBottom: 8, lineHeight: 1.6 }}>Pas următor personalizat 3</li>
                      </ul>
                    </div>

                    {/* CTA Button */}
                    <div style={{ textAlign: "center", margin: "32px 0" }}>
                      <span
                        style={{
                          display: "inline-block",
                          background: "#5c6b5e",
                          color: "white",
                          padding: "14px 32px",
                          borderRadius: 8,
                          textDecoration: "none",
                          fontSize: 15,
                          fontWeight: 600,
                          letterSpacing: 0.5,
                        }}
                      >
                        {emailTemplate.cta_text || "Rezervă o ședință →"}
                      </span>
                    </div>

                    {/* Disclaimer */}
                    <div style={{ background: "#fff9e6", borderLeft: "3px solid #d4a843", padding: 16, borderRadius: "0 8px 8px 0", marginBottom: 24 }}>
                      <p style={{ fontSize: 13, color: "#666", margin: 0, lineHeight: 1.6, fontStyle: "italic", textAlign: "center" }}>
                        {emailTemplate.disclaimer || "Acest test are un rol strict informativ și educațional. Rezultatele obținute nu reprezintă un diagnostic psihologic."}
                      </p>
                    </div>

                    {/* Signature */}
                    <hr style={{ border: "none", borderTop: "1px solid #e5e5e5", margin: "32px 0 16px 0" }} />
                    <div style={{ textAlign: "center", marginBottom: 16 }}>
                      <img src="https://qytcatscrbvsoazfsvuw.supabase.co/storage/v1/object/public/email-assets/logo-eva.png" alt="EVA Psihologie" style={{ height: 72, width: "auto", margin: "0 auto 12px auto", display: "block" }} />
                      <p style={{ fontSize: 13, color: "#5c6b5e", margin: "0 0 4px 0", fontWeight: 600 }}>Cu drag,</p>
                      <p style={{ fontSize: 13, color: "#5c6b5e", margin: "0 0 2px 0" }}>Echipa EVA Psihologie</p>
                      <p style={{ fontSize: 12, color: "#8a8a8a", margin: 0, fontStyle: "italic" }}>Servicii profesionale de psihologie</p>
                    </div>
                    <p style={{ fontSize: 11, color: "#aaa", textAlign: "center", margin: 0 }}>
                      © EVA Psihologie • contact@evapsihologie.vip
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </TabsContent>

          {/* Postări Tab */}
          <TabsContent value="postari">
            <Suspense fallback={<p className="font-body text-muted-foreground">Se încarcă...</p>}>
              <AdminPosts />
            </Suspense>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default AdminPage;
