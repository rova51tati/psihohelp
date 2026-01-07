import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Ana M.",
    role: "Terapie individuală",
    content: "După ani de anxietate, am găsit în sfâșit pe cineva care m-a înțeles cu adevărat. Abordarea caldă și profesionistă a doamnei doctor mi-a schimbat viața.",
    rating: 5,
  },
  {
    name: "Alexandru și Elena",
    role: "Terapie de cuplu",
    content: "Am reușit să ne reconstruim relația după ce credeam că totul este pierdut. Sesiunile de terapie ne-au ajutat să comunicăm și să ne înțelegem din nou.",
    rating: 5,
  },
  {
    name: "Cristina D.",
    role: "Consiliere parentală",
    content: "Sfaturile primite m-au ajutat să devin o mamă mai bună și să înțeleg mai bine nevoile copilului meu. Recomand cu căldură!",
    rating: 5,
  },
];

const Testimonials = () => {
  return (
    <section className="py-24 bg-secondary/30">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="font-body text-sm uppercase tracking-[0.3em] text-primary mb-4">
            Testimoniale
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-medium text-foreground mb-6">
            Ce spun clienții
          </h2>
          <p className="font-body text-muted-foreground leading-relaxed">
            Fiecare poveste de transformare mă inspiră să continuu această muncă.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-card p-8 rounded-xl border border-border/50 shadow-soft hover:shadow-card transition-all duration-500"
            >
              <Quote className="w-10 h-10 text-primary/20 mb-4" />
              
              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-accent text-accent" />
                ))}
              </div>
              
              <p className="font-body text-muted-foreground leading-relaxed mb-6 italic">
                "{testimonial.content}"
              </p>
              
              <div>
                <p className="font-display text-lg font-medium text-foreground">
                  {testimonial.name}
                </p>
                <p className="font-body text-sm text-primary">
                  {testimonial.role}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
