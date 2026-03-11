import { CheckCircle2, ChevronDown } from "lucide-react";
import deniseImage from "@/assets/denise-portrait.webp";
import vasileImage from "@/assets/vasile-portrait.webp";
import logoEva from "@/assets/logo-eva.png";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { useState } from "react";

const START_YEAR = 2025;
const getExperienceYears = () => `${new Date().getFullYear() - START_YEAR}+`;

const teamMembers = [{
  name: "Psiholog Clinician Voica Denise",
  title: "Psihoterapeut & Psiholog Clinician",
  image: deniseImage,
  imagePosition: "top center",
  imageScale: 1,
  experience: getExperienceYears(),
  credentials: ["Licență în Psihologie Clinică", "Master în Psihologie Clinică și Tehnici de Intervenție prin Consiliere și Psihoterapie", "Membru al Colegiului Psihologilor din România", "Curs Intensiv de Consiliere Psihologică: structură, metode eclectice, strategie de intervenție", "Tehnici Creative în Consilierea Copiilor"],
  bio: `Psiholog Clinician și Consilier în Dezvoltare Personală.
Sunt pasionată de tot ce înseamnă evoluție umană și îmi dedic carierei mele sprijinirea celor care își doresc să se cunoască mai bine și să își atingă potențialul maxim.

În timpul meu liber, îmi place să mă bucur de momente de calitate, fie prin lectură, relaxare sau plimbări în natură.

Cel mai mult îmi place să petrec timp cu persoanele dragi, să împărtășim momente de autenticitate și să creștem împreună.

De asemenea, în fiecare zi încerc să mă dezvolt continuu, să învăț și să aplic cunoștințele dobândite pentru a fi cea mai bună versiune a mea.`
}, {
  name: "Psiholog Clinician Ciorean Vasile",
  title: "Psihoterapeut & Psiholog Clinician",
  image: vasileImage,
  imagePosition: "center 15%",
  imageScale: 1,
  experience: getExperienceYears(),
  credentials: ["Licență în Psihologie Clinică", "Master în Psihologie Clinică și Tehnici de Intervenție prin Consiliere și Psihoterapie", "Membru al Colegiului Psihologilor din România", "Curs Intensiv de Consiliere Psihologică: structură, metode eclectice, strategie de intervenție", "Curs Intervenţia Psihoterapeutică în Dependenţele de Substanţe şi Comportamente Autodistructive", "Formare Adicții și Adolescenți"],
  bio: `Psiholog Clinician și Consilier în Dezvoltare Personală.
Sunt o persoană creativă, ambițioasă, îmi place să ajut oamenii, am putea spune că uneori chiar depășind așteptările acestora.

În timpul liber îmi place să practic sport (volei și exerciții fizice pentru menținere), să studiez și să petrec timpul cu familia.

Din experiența de viață, am observat faptul că sunt puține persoane care doresc să aducă un aport pozitiv, lucru pe care îl consideră greu de făcut și se rezumă mai degrabă la aspecte din aria de confort „De ce să fac un bine dacă pentru mine nu iese nimic?".

Prin contribuția mea, doresc să ajut la conștientizarea și dezvoltarea gândirii umane și a imaginii de sine pozitivă, astfel încât să ne putem descurca mult mai ușor în viață, un minim de efort pentru maximă performanță.

Vă încurajez să întrebați despre orice aspect pe care nu îl înțelegeți sau sunteți curioși să îl descoperiți.`
}];

const About = () => {
  const [openStates, setOpenStates] = useState<boolean[]>(teamMembers.map(() => false));

  const toggleOpen = (index: number) => {
    setOpenStates(prev => {
      const newStates = [...prev];
      newStates[index] = !newStates[index];
      return newStates;
    });
  };

  return <section id="despre" className="py-24">
      <div className="container mx-auto px-6">
        {/* Logo */}
        <div className="flex justify-center mb-8">
          <img src={logoEva} alt="EVA Logo" className="h-24 md:h-32 w-auto" />
        </div>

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

        {/* Motto */}
        <div className="text-center mb-12">
          <blockquote className="font-display text-xl md:text-2xl italic text-foreground/80 max-w-4xl mx-auto border-l-4 lg:border-l-4 border-transparent lg:border-primary pl-0 lg:pl-6 text-center lg:text-left">
            <span className="hidden lg:inline">"Comportamentele pe care nu le modifici, sunt de fapt alegeri pe care le accepți!!!"</span>
            <span className="hidden md:inline lg:hidden">"Comportamentele pe care nu le modifici,<br />sunt de fapt alegeri pe care le accepți!!!"</span>
            <span className="md:hidden">"Comportamentele pe care nu le modifici, sunt de fapt alegeri pe care le accepți!!!"</span>
          </blockquote>
        </div>

        {/* Team Members Grid */}
        <div className="grid lg:grid-cols-2 gap-16">
          {teamMembers.map((member, index) => <div key={member.name} className="relative">
              {/* Image */}
              <div className="relative mb-8">
                <div className="absolute -inset-4 bg-primary/5 rounded-2xl -rotate-3" />
                <div className="absolute -inset-4 bg-accent/10 rounded-2xl rotate-3" />
                <div className="relative overflow-hidden rounded-2xl shadow-elevated">
                  <img src={member.image} alt={member.name} className="w-full h-[400px] object-cover" style={{ objectPosition: member.imagePosition, transform: `scale(${member.imageScale || 1})` }} />
                </div>
                
                {/* Floating Card */}
                <div className="absolute -right-4 -bottom-6 bg-card p-4 rounded-xl shadow-card border border-border/50 max-w-[200px]">
                  <p className="font-display text-3xl font-semibold text-primary mb-1">{member.experience}</p>
                  <p className="font-body text-xs text-muted-foreground">
                    Ani de experiență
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
                

                {/* Credentials */}
                <div className="space-y-2 mb-4">
                  {member.credentials.map(credential => <div key={credential} className="flex items-start gap-3">
                      <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0 mt-1" />
                      <span className="font-body text-sm text-foreground">{credential}</span>
                    </div>)}
                </div>

                {/* Mai multe dropdown */}
                <Collapsible open={openStates[index]} onOpenChange={() => toggleOpen(index)}>
                  <CollapsibleTrigger className="flex items-center gap-2 text-primary hover:text-primary/80 transition-colors font-body text-sm font-medium cursor-pointer">
                    Mai multe...
                    <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${openStates[index] ? 'rotate-180' : ''}`} />
                  </CollapsibleTrigger>
                  <CollapsibleContent className="mt-4">
                    <div className="bg-muted/30 rounded-lg p-4 border border-border/30">
                      <p className="font-body text-sm text-foreground leading-relaxed whitespace-pre-line">
                        {member.bio}
                      </p>
                    </div>
                  </CollapsibleContent>
                </Collapsible>
              </div>
            </div>)}
        </div>
      </div>
    </section>;
};
export default About;