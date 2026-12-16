import { Phone } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";

const Contact = () => (
  <section id="contact" className="py-24 bg-secondary/30">
    <div className="container mx-auto px-6 text-center">
      <p className="font-body text-sm uppercase tracking-[0.3em] text-primary mb-4">Contact</p>
      <h2 className="font-display text-4xl md:text-5xl font-medium text-foreground mb-6">Să discutăm</h2>
      <div className="max-w-xl mx-auto bg-card rounded-2xl border border-border/50 shadow-card p-8 md:p-12">
        <div className="flex justify-center mb-6"><BrandLogo className="h-16" /></div>
        <p className="font-body text-muted-foreground mb-6">Ne puteți contacta la numărul:</p>
        <a href="tel:+40784703645" className="inline-flex items-center gap-3 text-primary font-body text-2xl md:text-3xl font-semibold underline-offset-4 hover:underline"><Phone className="w-6 h-6" />0784703645</a>
      </div>
    </div>
  </section>
);
export default Contact;
