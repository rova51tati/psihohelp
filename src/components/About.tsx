import { CheckCircle2, Users } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { teamCompetencies } from "@/data/team";

const START_YEAR = 2025;

const About = () => (
  <section id="despre" className="py-24">
    <div className="container mx-auto px-6">
      <div className="flex justify-center mb-8"><BrandLogo className="h-24 md:h-32" /></div>
      <div className="text-center max-w-2xl mx-auto mb-12">
        <p className="font-body text-sm uppercase tracking-[0.3em] text-primary mb-4">Despre Noi</p>
        <h2 className="font-display text-4xl md:text-5xl font-medium text-foreground mb-6">Echipa Noastră</h2>
        <p className="font-body text-muted-foreground leading-relaxed">Psihologii noștri te însoțesc cu empatie, respect și grijă în călătoria spre autocunoaștere și dezvoltare personală.</p>
      </div>
      <blockquote className="font-display text-xl md:text-2xl italic text-foreground/80 max-w-4xl mx-auto text-center mb-12">„Comportamentele pe care nu le modifici, sunt de fapt alegeri pe care le accepți!!!”</blockquote>
      <div className="max-w-4xl mx-auto bg-card rounded-2xl border border-border/50 shadow-card p-6 md:p-10">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 mb-8">
          <div className="flex items-center gap-4">
            <div className="rounded-xl bg-primary/10 p-4"><Users className="w-7 h-7 text-primary" /></div>
            <div><h3 className="font-display text-2xl md:text-3xl font-medium">Psihologii noștri</h3><p className="font-body text-muted-foreground text-sm mt-1">Psihologie clinică, consiliere și dezvoltare personală</p></div>
          </div>
          <div className="rounded-xl bg-primary/5 p-4 shrink-0"><p className="font-display text-3xl font-semibold text-primary">{new Date().getFullYear() - START_YEAR}+</p><p className="font-body text-xs text-muted-foreground">Ani de experiență</p></div>
        </div>
        <p className="font-body text-muted-foreground leading-relaxed mb-8">Reunim pregătirea și competențele echipei pentru a oferi sprijin adaptat nevoilor tale. Lucrăm cu copii, adolescenți și adulți, într-un cadru bazat pe ascultare, confidențialitate și comunicare clară.</p>
        <h4 className="font-display text-xl font-medium mb-5">Pregătirea și competențele echipei</h4>
        <ul className="grid md:grid-cols-2 gap-5">{teamCompetencies.map(competency => <li key={competency} className="flex items-start gap-3"><CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" /><span className="font-body text-sm leading-relaxed">{competency}</span></li>)}</ul>
      </div>
    </div>
  </section>
);
export default About;
