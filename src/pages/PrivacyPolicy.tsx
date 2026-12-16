import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function PrivacyPolicy() {
  return <div className="min-h-screen bg-background flex flex-col"><Header /><main className="flex-1 pt-32 pb-16"><div className="container mx-auto px-6 max-w-4xl">
    <h1 className="font-display text-4xl font-medium mb-6">Politica de Confidențialitate</h1>
    <p className="font-body text-muted-foreground mb-8">Ultima actualizare: 16 decembrie 2026</p>
    <div className="font-body space-y-8 leading-relaxed text-muted-foreground">
      <section><h2 className="font-display text-2xl text-foreground mb-3">1. Despre proiect</h2><p>PsihoHelp este un proiect educațional demonstrativ. Denumirea proiectului nu reprezintă o societate sau o formă juridică și nu indică o scutire de obligații legale.</p></section>
      <section><h2 className="font-display text-2xl text-foreground mb-3">2. Teste și calendar</h2><p>Testele se calculează doar în pagina deschisă. Răspunsurile și rezultatele nu sunt salvate pe server și nu sunt trimise prin email. La reîncărcarea paginii, răspunsurile se pierd.</p><p className="mt-3">Calendarul simulează selectarea unei zile și ore. Nu solicită nume, telefon sau email și nu creează programări reale. Data și ora selectate apar în adresa paginii pentru afișarea demonstrației.</p></section>
      <section><h2 className="font-display text-2xl text-foreground mb-3">3. Raportări și contact</h2><p>Butonul de raportare este demonstrativ: mesajul nu este trimis sau salvat. Nu introduceți date personale în câmpul de demonstrație. Contactul este disponibil doar telefonic; site-ul nu oferă un formular de contact.</p></section>
      <section><h2 className="font-display text-2xl text-foreground mb-3">4. Administrare și funcționare tehnică</h2><p>Zona de administrare rămâne protejată prin autentificare. Datele contului de administrator sunt folosite pentru acces. Funcționarea tehnică a găzduirii este distinctă de răspunsurile introduse în testele demonstrative.</p></section>
      <section id="gdpr" className="scroll-mt-32"><h2 className="font-display text-2xl text-foreground mb-3">5. Protecția datelor</h2><p>Înainte de transformarea proiectului într-un serviciu real care colectează date personale, trebuie stabilită identitatea operatorului responsabil și actualizată această informare pentru utilizarea reală. Această prezentare nu înlocuiește documentația necesară unui serviciu de psihologie.</p></section>
      <section><h2 className="font-display text-2xl text-foreground mb-3">6. Contact</h2><p>Ne puteți contacta la numărul <a className="text-primary underline" href="tel:+40784703645">0784703645</a>.</p></section>
    </div>
  </div></main><Footer /></div>;
}
