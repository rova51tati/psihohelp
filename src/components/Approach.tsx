const approaches = [
  {
    number: "01",
    title: "Terapie Cognitiv-Comportamentală",
    description: "Identificăm și modificăm tiparele de gândire negative care afectează emoțiile și comportamentele tale.",
  },
  {
    number: "02", 
    title: "Psihoterapie Psihodinamică",
    description: "Explorăm rădăcinile profunde ale dificultăților actuale pentru o înțelegere și vindecare de durată.",
  },
  {
    number: "03",
    title: "Terapie Centrată pe Persoană",
    description: "Un spațiu empatic și fără judecată unde ești ascultat și înțeles în întregime.",
  },
  {
    number: "04",
    title: "Tehnici de Mindfulness",
    description: "Instrumente practice pentru gestionarea stresului și cultivarea prezenței în momentul prezent.",
  },
];

const Approach = () => {
  return (
    <section id="abordare" className="py-24 bg-foreground">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="font-body text-sm uppercase tracking-[0.3em] text-primary mb-4">
            Abordare Terapeutică
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-medium text-background mb-6">
            O abordare integrativă
          </h2>
          <p className="font-body text-background/70 leading-relaxed">
            Combin cele mai eficiente tehnici terapeutice validate științific, 
            adaptate nevoilor și obiectivelor tale unice.
          </p>
        </div>

        {/* Approaches Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {approaches.map((approach) => (
            <div
              key={approach.number}
              className="group p-8 rounded-xl border border-background/10 hover:border-primary/50 hover:bg-background/5 transition-all duration-500"
            >
              <span className="font-display text-5xl font-light text-primary/40 group-hover:text-primary transition-colors">
                {approach.number}
              </span>
              <h3 className="font-display text-2xl font-medium text-background mt-4 mb-3 group-hover:text-primary transition-colors">
                {approach.title}
              </h3>
              <p className="font-body text-background/60 leading-relaxed">
                {approach.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Approach;
