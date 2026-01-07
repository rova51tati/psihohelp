import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import therapistImage from "@/assets/therapist-portrait.jpg";

const credentials = [
  "Licență în Psihologie Clinică",
  "Master în Psihoterapie Integrativă", 
  "Membru al Colegiului Psihologilor din România",
  "Formare în Terapie Cognitiv-Comportamentală",
  "Specializare în Terapie de Cuplu și Familie",
];

const About = () => {
  return (
    <section id="despre" className="py-24">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <div className="relative">
            <div className="absolute -inset-4 bg-primary/5 rounded-2xl -rotate-3" />
            <div className="absolute -inset-4 bg-accent/10 rounded-2xl rotate-3" />
            <div className="relative overflow-hidden rounded-2xl shadow-elevated">
              <img
                src={therapistImage}
                alt="Dr. Maria Ionescu - Psihoterapeut"
                className="w-full h-[600px] object-cover object-top"
              />
            </div>
            
            {/* Floating Card */}
            <div className="absolute -right-8 -bottom-8 bg-card p-6 rounded-xl shadow-card border border-border/50 max-w-[280px]">
              <p className="font-display text-4xl font-semibold text-primary mb-1">10+</p>
              <p className="font-body text-sm text-muted-foreground">
                Ani de experiență în psihoterapie și consiliere psihologică
              </p>
            </div>
          </div>

          {/* Content */}
          <div>
            <p className="font-body text-sm uppercase tracking-[0.3em] text-primary mb-4">
              Despre Mine
            </p>
            <h2 className="font-display text-4xl md:text-5xl font-medium text-foreground mb-6">
              Dr. Maria Ionescu
            </h2>
            <p className="font-display text-xl text-accent italic mb-6">
              Psihoterapeut & Psiholog Clinician
            </p>
            
            <div className="space-y-4 font-body text-muted-foreground leading-relaxed mb-8">
              <p>
                Cu o experiență de peste un deceniu în domeniul sănătății mintale, 
                am avut privilegiul de a însoți sute de persoane în călătoria lor 
                spre vindecare și dezvoltare personală.
              </p>
              <p>
                Cred cu tărie că fiecare persoană are în sine resursele necesare 
                pentru a depăși provocările vieții. Rolul meu este să te ajut 
                să le descoperi și să le folosești.
              </p>
            </div>

            {/* Credentials */}
            <div className="space-y-3 mb-8">
              {credentials.map((credential) => (
                <div key={credential} className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" />
                  <span className="font-body text-foreground">{credential}</span>
                </div>
              ))}
            </div>

            <Button size="lg" className="font-body">
              Citește mai mult
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
