import { useState } from "react";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import logoEva from "@/assets/logo-eva.png";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

const contactInfo = [
  {
    icon: MapPin,
    label: "Adresă",
    value: "Str. Avram Iancu nr. 7, Bistrița",
    link: "https://share.google/J6v42EkHYrmA9Jpby",
  },
  {
    icon: Phone,
    label: "Telefon",
    value: "0755 913 803",
  },
  {
    icon: Mail,
    label: "Email",
    value: "contact@evapsihologie.vip",
  },
  {
    icon: Clock,
    label: "Program",
    value: "Luni - Vineri: 9:00 - 20:00",
  },
];

const Contact = () => {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!name.trim() || !email.trim() || !message.trim()) {
      toast.error("Câmpurile nume, email și mesaj sunt obligatorii.");
      return;
    }

    setLoading(true);
    try {
      const { data, error } = await supabase.functions.invoke("send-contact-message", {
        body: { name: name.trim(), phone: phone.trim(), email: email.trim(), message: message.trim() },
      });

      if (error || !data?.success) {
        throw new Error(error?.message || data?.error || "Eroare la trimitere");
      }

      toast.success("Mesajul a fost trimis cu succes! Vă vom contacta în curând.");
      setName("");
      setPhone("");
      setEmail("");
      setMessage("");
    } catch (err: any) {
      toast.error("A apărut o eroare. Vă rugăm să încercați din nou sau să ne contactați direct.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Left Side - Info */}
          <div className="relative overflow-hidden">
            {/* Background Logo - centered in contact info */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <img 
                src={logoEva} 
                alt="" 
                className="w-[80%] max-h-[90%] object-contain opacity-[0.05]"
                width="510"
                height="510"
                loading="lazy"
              />
            </div>
            <p className="font-body text-sm uppercase tracking-[0.3em] text-primary mb-4">
              Contact
            </p>
            <h2 className="font-display text-4xl md:text-5xl font-medium text-foreground mb-6">
              Să discutăm
            </h2>
            <p className="font-body text-muted-foreground leading-relaxed mb-10 max-w-md">
              Primul pas este cel mai important!!!
              <br />
              Rezervă ACUM o discuție gratuită, de 50 minute, să vedem dacă putem crea o compatibilitate terapeutică!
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
                    {item.link ? (
                      <a 
                        href={item.link} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="font-body font-medium text-foreground hover:text-primary transition-colors"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <p className="font-body font-medium text-foreground">
                        {item.value}
                      </p>
                    )}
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
            
            <form className="space-y-6" onSubmit={handleSubmit}>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="font-body text-sm text-foreground mb-2 block">
                    Nume <span className="text-destructive">*</span>
                  </label>
                  <Input 
                    placeholder="Numele tău" 
                    className="font-body bg-background"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>
                <div>
                  <label className="font-body text-sm text-foreground mb-2 block">
                    Telefon
                  </label>
                  <Input 
                    placeholder="+40..." 
                    className="font-body bg-background"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                  />
                </div>
              </div>
              
              <div>
                <label className="font-body text-sm text-foreground mb-2 block">
                  Email <span className="text-destructive">*</span>
                </label>
                <Input 
                  type="email"
                  placeholder="email@exemplu.ro" 
                  className="font-body bg-background"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
              
              <div>
                <label className="font-body text-sm text-foreground mb-2 block">
                  Mesaj <span className="text-destructive">*</span>
                </label>
                <Textarea 
                  placeholder="Acest spațiu este pentru tine, poți începe de oriunde simți. Te invit să notezi, pe scurt, ce anume ai dori să discutăm..." 
                  className="font-body bg-background min-h-[150px]"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  required
                />
              </div>

              <p className="font-body text-xs text-muted-foreground">
                Informațiile tale sunt confidențiale și protejate conform GDPR.
              </p>
              
              <Button type="submit" size="lg" className="w-full font-body" disabled={loading}>
                {loading ? "Se trimite..." : "Trimite mesajul"}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
