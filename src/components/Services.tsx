import { Brain, Heart, Users, Sparkles, ShieldAlert, MessageCircle } from "lucide-react";
import { Link } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const services = [{
  icon: Brain,
  title: "Psihologie clinică",
  slug: "psihologie-clinica",
  description: "Evaluare și testare psihologică cu teste validate științific."
}, {
  icon: Users,
  title: "Consiliere 1 la 1",
  slug: "consiliere-1-la-1",
  description: "Explorează și înțelege tiparele de gândire, emoțiile, comportamentele și conflictele interioare. Dezvoltă relații sănătoase. Autocunoaștere..."
}, {
  icon: Heart,
  title: "Ateliere de dezvoltare personală",
  slug: "ateliere-dezvoltare-personala",
  description: "Îmbunătățirea comunicării, înțelegerea și gestionarea emoțiilor, creșterea stimei de sine, organizarea timpului, pentru copii și adolescenți."
}, {
  icon: Sparkles,
  title: "Grupuri Suport Adulți",
  slug: "grupuri-suport-adulti",
  description: "Comunicare. Gestionarea timpului și a emoțiilor. Dezvoltarea de relații sănătoase. Găsirea vocației profesionale."
}, {
  icon: ShieldAlert,
  title: "Consiliere în dependențe",
  slug: "consiliere-dependente",
  description: "Consiliere în dependențele de substanțe și comportamente autodistructive."
}, {
  icon: MessageCircle,
  title: "Ședințe Online",
  slug: null,
  description: "Consiliere accesibilă de oriunde, cu aceeași calitate și confidențialitate."
}];

const Services = () => {
  return <section id="servicii" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="font-body text-sm uppercase tracking-[0.3em] text-primary mb-4">
            Servicii
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-medium text-foreground mb-6">Cum te putem ajuta</h2>
          <p className="font-body text-muted-foreground leading-relaxed">Fiecare persoană este unică. Abordarea noastră este adaptată nevoilor tale specifice, într-un mediu confidențial, sigur și fără judecată.</p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const isOnline = service.title === "Ședințe Online";
            
            const cardContent = (
              <Card className="group border-border/50 bg-card hover:shadow-card transition-all duration-500 cursor-pointer h-full" style={{
                animationDelay: `${index * 0.1}s`
              }}>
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
            );

            if (isOnline) {
              return (
                <a key={service.title} href="#contact">
                  {cardContent}
                </a>
              );
            }

            return (
              <Link key={service.title} to={`/servicii/${service.slug}`}>
                {cardContent}
              </Link>
            );
          })}
        </div>
      </div>
    </section>;
};

export default Services;