import { useSearchParams, Link, useNavigate } from "react-router-dom";
import { useEffect, useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { format, parse } from "date-fns";
import { ro } from "date-fns/locale";
import { ArrowLeft, CreditCard, Building2, CalendarIcon, Clock, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { getSlotEnd, psychologists } from "@/data/services";
import { useServicePrices } from "@/hooks/use-service-prices";
import { toast } from "@/hooks/use-toast";

const confirmationSchema = z.object({
  lastName: z.string().trim().min(1, "Numele este obligatoriu").max(100),
  firstName: z.string().trim().min(1, "Prenumele este obligatoriu").max(100),
  phone: z
    .string()
    .trim()
    .min(1, "Numărul de telefon este obligatoriu")
    .regex(/^(\+?4)?0[0-9]{9}$/, "Introduceți un număr de telefon valid"),
  email: z.string().trim().email("Introduceți o adresă de email validă").max(255),
  paymentMethod: z.enum(["card", "transfer"], {
    required_error: "Selectați metoda de plată",
  }),
  gdprConsent: z.literal(true, {
    errorMap: () => ({ message: "Trebuie să acceptați politica de confidențialitate" }),
  }),
  termsConsent: z.literal(true, {
    errorMap: () => ({ message: "Trebuie să acceptați termenii și condițiile" }),
  }),
});

type ConfirmationForm = z.infer<typeof confirmationSchema>;

const BookingConfirmation = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const serviceSlug = searchParams.get("serviciu") || "";
  const dateStr = searchParams.get("data") || "";
  const timeStr = searchParams.get("ora") || "";
  const psychologistId = searchParams.get("psiholog") || "";
  const sessionType = searchParams.get("tip") || "fizica";

  const psychologist = psychologists.find((p) => p.id === psychologistId);
  const { data: allServices = [] } = useServicePrices();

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

  const form = useForm<ConfirmationForm>({
    resolver: zodResolver(confirmationSchema),
    defaultValues: {
      lastName: "",
      firstName: "",
      phone: "",
      email: "",
      paymentMethod: undefined,
      gdprConsent: undefined,
      termsConsent: undefined,
    },
  });

  const [submitting, setSubmitting] = useState(false);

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


  const onSubmit = async (formData: ConfirmationForm) => {
    setSubmitting(true);
    try {
      const url = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/create-booking`;
      const response = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          apikey: import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY,
        },
        body: JSON.stringify({
          psychologistId,
          bookingDate: dateStr,
          bookingTime: timeStr,
          serviceSlug,
          sessionType,
          lastName: formData.lastName,
          firstName: formData.firstName,
          phone: formData.phone,
          email: formData.email,
          paymentMethod: formData.paymentMethod,
        }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        toast({
          title: "Eroare",
          description: result.error || "Nu s-a putut salva rezervarea",
          variant: "destructive",
        });
        return;
      }

      toast({
        title: "Rezervare trimisă!",
        description: `Ședința de ${service.title} a fost rezervată cu succes pentru ${format(dateObj, "d MMMM yyyy", { locale: ro })} la ora ${timeStr}.`,
      });
    } catch {
      toast({
        title: "Eroare",
        description: "Eroare de rețea. Vă rugăm încercați din nou.",
        variant: "destructive",
      });
    } finally {
      setSubmitting(false);
    }
  };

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
                <CreditCard className="h-5 w-5 text-primary shrink-0" />
                <div>
                  <p className="text-muted-foreground">Preț</p>
                  <p className="font-medium text-foreground">{service.price} RON</p>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              {/* Personal info */}
              <div className="space-y-6">
                <h2 className="font-display text-xl font-medium text-foreground">
                  Date personale
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="lastName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="font-body">Nume</FormLabel>
                        <FormControl>
                          <Input placeholder="Ciorean" {...field} className="font-body" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="firstName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="font-body">Prenume</FormLabel>
                        <FormControl>
                          <Input placeholder="Denise" {...field} className="font-body" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="phone"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="font-body">Telefon</FormLabel>
                        <FormControl>
                          <Input
                            type="tel"
                            placeholder="07XX XXX XXX"
                            {...field}
                            className="font-body"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="font-body">Email</FormLabel>
                        <FormControl>
                          <Input
                            type="email"
                            placeholder="denise@exemplu.ro"
                            {...field}
                            className="font-body"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              </div>

              {/* Payment method */}
              <div className="space-y-4">
                <h2 className="font-display text-xl font-medium text-foreground">
                  Metodă de plată
                </h2>
                <FormField
                  control={form.control}
                  name="paymentMethod"
                  render={({ field }) => (
                    <FormItem>
                      <FormControl>
                        <RadioGroup
                          onValueChange={field.onChange}
                          value={field.value}
                          className="grid grid-cols-1 sm:grid-cols-2 gap-4"
                        >
                          <Label
                            htmlFor="card"
                            className={`flex items-center gap-4 rounded-xl border-2 p-5 cursor-pointer transition-all ${
                              field.value === "card"
                                ? "border-primary bg-primary/5"
                                : "border-border hover:border-primary/40"
                            }`}
                          >
                            <RadioGroupItem value="card" id="card" />
                            <div className="flex items-center gap-3">
                              <CreditCard className="h-5 w-5 text-primary" />
                              <div>
                                <p className="font-body font-medium text-foreground">
                                  Card online
                                </p>
                                <p className="font-body text-xs text-muted-foreground">
                                  Plată securizată cu cardul
                                </p>
                              </div>
                            </div>
                          </Label>
                          <Label
                            htmlFor="transfer"
                            className={`flex items-center gap-4 rounded-xl border-2 p-5 cursor-pointer transition-all ${
                              field.value === "transfer"
                                ? "border-primary bg-primary/5"
                                : "border-border hover:border-primary/40"
                            }`}
                          >
                            <RadioGroupItem value="transfer" id="transfer" />
                            <div className="flex items-center gap-3">
                              <Building2 className="h-5 w-5 text-primary" />
                              <div>
                                <p className="font-body font-medium text-foreground">
                                  Transfer bancar
                                </p>
                                <p className="font-body text-xs text-muted-foreground">
                                  Plată prin ordin de plată
                                </p>
                              </div>
                            </div>
                          </Label>
                        </RadioGroup>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {form.watch("paymentMethod") === "transfer" && (
                  <div className="rounded-lg bg-accent/50 p-4 font-body text-sm text-foreground">
                    <p className="font-medium mb-2">Date pentru transfer bancar:</p>
                    <p>Beneficiar: SCP de Psihologie Voica și Ciorean</p>
                    <p className="font-mono text-xs mt-1">IBAN: RO77 BTRL RONC RT0C X330 6301</p>
                    <p>Bancă: Banca Transilvania</p>
                    <p className="mt-2 font-medium text-primary">Sumă de transferat: {service.price} RON</p>
                    <p className="mt-2 text-muted-foreground text-xs">
                      * Vă rugăm să includeți numele și data ședinței în descrierea plății.
                    </p>
                  </div>
                )}
              </div>

              {/* Consents */}
              <div className="space-y-4">
                <FormField
                  control={form.control}
                  name="gdprConsent"
                  render={({ field }) => (
                    <FormItem className="flex items-start gap-3">
                      <FormControl>
                        <Checkbox
                          checked={field.value}
                          onCheckedChange={field.onChange}
                          className="mt-1"
                        />
                      </FormControl>
                      <div className="leading-relaxed">
                        <FormLabel className="font-body text-sm text-foreground">
                          Am citit și sunt de acord cu{" "}
                          <Link
                            to="/politica-confidentialitate"
                            target="_blank"
                            className="text-primary underline hover:text-primary/80"
                          >
                            Politica de confidențialitate
                          </Link>{" "}
                          și prelucrarea datelor conform{" "}
                          <Link
                            to="/politica-confidentialitate#gdpr"
                            target="_blank"
                            className="text-primary underline hover:text-primary/80"
                          >
                            GDPR
                          </Link>
                          .
                        </FormLabel>
                        <FormMessage />
                      </div>
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="termsConsent"
                  render={({ field }) => (
                    <FormItem className="flex items-start gap-3">
                      <FormControl>
                        <Checkbox
                          checked={field.value}
                          onCheckedChange={field.onChange}
                          className="mt-1"
                        />
                      </FormControl>
                      <div className="leading-relaxed">
                        <FormLabel className="font-body text-sm text-foreground">
                          Am citit și sunt de acord cu{" "}
                          <Link
                            to="/termeni-si-conditii"
                            target="_blank"
                            className="text-primary underline hover:text-primary/80"
                          >
                            Termenii și condițiile
                          </Link>
                          .
                        </FormLabel>
                        <FormMessage />
                      </div>
                    </FormItem>
                  )}
                />
              </div>

              {/* Submit */}
              <Button type="submit" size="lg" className="w-full font-body text-base" disabled={submitting}>
                {submitting ? "Se trimite..." : `Confirmă rezervarea — ${service.price} RON`}
              </Button>

              <p className="text-center text-xs text-muted-foreground font-body">
                Factura va fi trimisă pe adresa de email introdusă.
              </p>
            </form>
          </Form>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default BookingConfirmation;
