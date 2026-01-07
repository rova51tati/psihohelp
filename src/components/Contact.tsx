import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const contactInfo = [
  {
    icon: MapPin,
    label: "Adresă",
    value: "Str. Primăverii 42, București",
  },
  {
    icon: Phone,
    label: "Telefon",
    value: "+40 721 123 456",
  },
  {
    icon: Mail,
    label: "Email",
    value: "contact@serenitate.ro",
  },
  {
    icon: Clock,
    label: "Program",
    value: "Luni - Vineri: 9:00 - 19:00",
  },
];

const Contact = () => {
  return (
    <section id="contact" className="py-24">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Left Side - Info */}
          <div>
            <p className="font-body text-sm uppercase tracking-[0.3em] text-primary mb-4">
              Contact
            </p>
            <h2 className="font-display text-4xl md:text-5xl font-medium text-foreground mb-6">
              Să discutăm
            </h2>
            <p className="font-body text-muted-foreground leading-relaxed mb-10 max-w-md">
              Primul pas este cel mai important. Ia legătura cu mine pentru o 
              discuție inițială gratuită de 15 minute.
            </p>

            {/* Contact Info */}
            <div className="space-y-6">
              {contactInfo.map((item) => (
                <div key={item.label} className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <item.icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-body text-sm text-muted-foreground mb-1">
                      {item.label}
                    </p>
                    <p className="font-body font-medium text-foreground">
                      {item.value}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Side - Form */}
          <div className="bg-card p-8 md:p-10 rounded-2xl border border-border/50 shadow-card">
            <h3 className="font-display text-2xl font-medium text-foreground mb-6">
              Trimite un mesaj
            </h3>
            
            <form className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="font-body text-sm text-foreground mb-2 block">
                    Nume
                  </label>
                  <Input 
                    placeholder="Numele tău" 
                    className="font-body bg-background"
                  />
                </div>
                <div>
                  <label className="font-body text-sm text-foreground mb-2 block">
                    Telefon
                  </label>
                  <Input 
                    placeholder="+40..." 
                    className="font-body bg-background"
                  />
                </div>
              </div>
              
              <div>
                <label className="font-body text-sm text-foreground mb-2 block">
                  Email
                </label>
                <Input 
                  type="email"
                  placeholder="email@exemplu.ro" 
                  className="font-body bg-background"
                />
              </div>
              
              <div>
                <label className="font-body text-sm text-foreground mb-2 block">
                  Mesaj
                </label>
                <Textarea 
                  placeholder="Spune-mi pe scurt motivul pentru care cauți ajutor..." 
                  className="font-body bg-background min-h-[150px]"
                />
              </div>

              <p className="font-body text-xs text-muted-foreground">
                Informațiile tale sunt confidențiale și protejate conform GDPR.
              </p>
              
              <Button type="submit" size="lg" className="w-full font-body">
                Trimite mesajul
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
