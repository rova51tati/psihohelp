import { Brain, Heart, Users, Sparkles, Baby, MessageCircle } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const services = [
  {
    icon: Brain,
    title: "Psihoterapie Individuală",
    description: "Explorează și înțelege tiparele de gândire, emoțiile și comportamentele care te afectează.",
  },
  {
    icon: Heart,
    title: "Terapie de Cuplu",
    description: "Îmbunătățește comunicarea și reconstruiește conexiunea emoțională în relația ta.",
  },
  {
    icon: Users,
    title: "Terapie de Familie",
    description: "Rezolvă conflictele familiale și dezvoltă relații mai sănătoase între membri.",
  },
  {
    icon: Sparkles,
    title: "Anxietate & Depresie",
    description: "Tehnici validate științific pentru gestionarea anxietății și depresiei.",
  },
  {
    icon: Baby,
    title: "Consiliere Parentală",
    description: "Suport pentru provocările parentingului și dezvoltarea unei relații sănătoase cu copilul.",
  },
  {
    icon: MessageCircle,
    title: "Ședințe Online",
    description: "Terapie accesibilă de oriunde, cu aceeași calitate și confidențialitate.",
  },
];

const Services = () => {
  return (
    <section id="servicii" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="font-body text-sm uppercase tracking-[0.3em] text-primary mb-4">
            Servicii
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-medium text-foreground mb-6">
            Cum te pot ajuta
          </h2>
          <p className="font-body text-muted-foreground leading-relaxed">
            Fiecare persoană este unică. Abordarea mea terapeutică este adaptată 
            nevoilor tale specifice, într-un mediu sigur și fără judecată.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <Card 
              key={service.title}
              className="group border-border/50 bg-card hover:shadow-card transition-all duration-500 cursor-pointer"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardHeader className="pb-4">
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors duration-300">
                  <service.icon className="w-7 h-7 text-primary" />
                </div>
                <CardTitle className="font-display text-xl font-medium text-foreground group-hover:text-primary transition-colors">
                  {service.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="font-body text-muted-foreground leading-relaxed">
                  {service.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
