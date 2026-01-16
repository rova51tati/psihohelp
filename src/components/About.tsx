import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import therapistImage from "@/assets/therapist-portrait.jpg";

const teamMembers = [
  {
    name: "Psiholog Clinician Voica Denise",
    title: "Psihoterapeut & Psiholog Clinician",
    image: therapistImage,
    experience: "1+",
    credentials: [
      "Licență în Psihologie Clinică",
      "Master în Psihologie Clinică și Tehnici de Intervenție prin Consiliere și Psihoterapie",
      "Membru al Colegiului Psihologilor din România",
      "Curs Intensiv de Consiliere Psihologică: structură, metode eclectice, strategie de intervenție",
      "Tehnici Creative în Consilierea Copiilor",
    ],
  },
  {
    name: "Psiholog Clinician Ciorean Vasile",
    title: "Psihoterapeut & Psiholog Clinician",
    image: therapistImage,
    experience: "1+",
    credentials: [
      "Licență în Psihologie Clinică",
      "Master în Psihologie Clinică și Tehnici de Intervenție prin Consiliere și Psihoterapie",
      "Membru al Colegiului Psihologilor din România",
      "Curs Intensiv de Consiliere Psihologică: structură, metode eclectice, strategie de intervenție",
      "Curs Intervenţia Psihoterapeutică în Dependenţele de Substanţe şi Comportamente Autodistructive",
      "Formare Adicții și Adolescenți",
    ],
  },
];

const About = () => {
  return (
    <section id="despre" className="py-24">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="font-body text-sm uppercase tracking-[0.3em] text-primary mb-4">
            Despre Noi
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-medium text-foreground mb-6">
            Echipa Noastră
          </h2>
          <p className="font-body text-muted-foreground leading-relaxed">
            Cu experiență în domeniul sănătății mintale, avem privilegiul de a însoți persoane în călătoria lor spre vindecare și dezvoltare personală.
          </p>
        </div>

        {/* Team Members Grid */}
        <div className="grid lg:grid-cols-2 gap-16">
          {teamMembers.map((member, index) => (
            <div key={member.name} className="relative">
              {/* Image */}
              <div className="relative mb-8">
                <div className="absolute -inset-4 bg-primary/5 rounded-2xl -rotate-3" />
                <div className="absolute -inset-4 bg-accent/10 rounded-2xl rotate-3" />
                <div className="relative overflow-hidden rounded-2xl shadow-elevated">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-[400px] object-cover object-top"
                  />
                </div>
                
                {/* Floating Card */}
                <div className="absolute -right-4 -bottom-6 bg-card p-4 rounded-xl shadow-card border border-border/50 max-w-[200px]">
                  <p className="font-display text-3xl font-semibold text-primary mb-1">{member.experience}</p>
                  <p className="font-body text-xs text-muted-foreground">
                    Ani de experiență în psihoterapie și consiliere
                  </p>
                </div>
              </div>

              {/* Content */}
              <div>
                <p className="font-body text-sm uppercase tracking-[0.3em] text-primary mb-3">
                  Despre Mine
                </p>
                <h3 className="font-display text-2xl md:text-3xl font-medium text-foreground mb-3">
                  {member.name}
                </h3>
                <p className="font-display text-lg text-accent italic mb-6">
                  {member.title}
                </p>

                {/* Credentials */}
                <div className="space-y-2">
                  {member.credentials.map((credential) => (
                    <div key={credential} className="flex items-start gap-3">
                      <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0 mt-1" />
                      <span className="font-body text-sm text-foreground">{credential}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
