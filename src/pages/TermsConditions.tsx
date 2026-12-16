import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { teamCompetencies } from "@/data/team";

export default function TermsConditions() {
  return <div className="min-h-screen bg-background flex flex-col"><Header /><main className="flex-1 pt-32 pb-16"><div className="container mx-auto px-6 max-w-4xl">
    <h1 className="font-display text-4xl font-medium mb-6">Termeni și Condiții</h1>
    <p className="font-body text-muted-foreground mb-8">Ultima actualizare: 16 decembrie 2026</p>
    <div className="font-body space-y-8 leading-relaxed text-muted-foreground">
      <section><h2 className="font-display text-2xl text-foreground mb-3">1. Scopul proiectului</h2><p>PsihoHelp este un proiect educațional demonstrativ pentru explorarea unei platforme de psihologie și dezvoltare personală. Nu este prezentat ca societate înregistrată și nu oferă servicii sau programări reale prin această demonstrație.</p></section>
      <section><h2 className="font-display text-2xl text-foreground mb-3">2. Calendar și servicii</h2><p>Serviciile, tarifele și intervalele orare ilustrează funcționarea proiectului. Selectarea și confirmarea unei ore nu încheie un contract, nu rezervă o ședință reală și nu implică plata unei sume. Nu sunt solicitate date personale pentru demonstrație.</p></section>
      <section><h2 className="font-display text-2xl text-foreground mb-3">3. Teste și jocuri</h2><p>Testele și jocurile au rol informativ și educațional. Rezultatele se afișează numai în pagina deschisă, fără salvare sau emailuri. Nu constituie un diagnostic și nu înlocuiesc evaluarea ori sprijinul unui specialist. Pentru o urgență, apelați 112.</p></section>
      <section><h2 className="font-display text-2xl text-foreground mb-3">4. Psihologii noștri</h2><p className="mb-4">Prezentarea colectivă ilustrează competențele echipei din proiect, fără a oferi prin demonstrație o consultație reală.</p><ul className="list-disc pl-6 space-y-2">{teamCompetencies.map(competency => <li key={competency}>{competency}</li>)}</ul></section>
      <section><h2 className="font-display text-2xl text-foreground mb-3">5. Raportări demonstrative</h2><p>Formularul de raportare permite explorarea interfeței, dar nu trimite și nu salvează mesaje. Nu introduceți date personale.</p></section>
      <section><h2 className="font-display text-2xl text-foreground mb-3">6. Utilizare reală</h2><p>Transformarea proiectului într-un serviciu real necesită identificarea furnizorului și a operatorului de date, precum și respectarea cerințelor profesionale și legale aplicabile. Schimbarea denumirii nu elimină aceste cerințe.</p></section>
      <section><h2 className="font-display text-2xl text-foreground mb-3">7. Contact</h2><p>Ne puteți contacta la numărul <a className="text-primary underline" href="tel:+40784703645">0784703645</a>.</p></section>
    </div>
  </div></main><Footer /></div>;
}
