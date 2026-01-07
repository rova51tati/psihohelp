import { Facebook, Instagram, Linkedin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-foreground py-16">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <a href="#" className="flex items-center gap-2 mb-4">
              <span className="font-display text-2xl font-semibold text-background tracking-wide">
                Serenitate
              </span>
              <span className="font-display text-lg text-primary">Psihoterapie</span>
            </a>
            <p className="font-body text-background/60 leading-relaxed max-w-sm mb-6">
              Un spațiu sigur pentru vindecare, creștere personală și descoperirea 
              resurselor tale interioare.
            </p>
            {/* Social */}
            <div className="flex gap-4">
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-background/10 flex items-center justify-center text-background/60 hover:bg-primary hover:text-background transition-all duration-300"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-background/10 flex items-center justify-center text-background/60 hover:bg-primary hover:text-background transition-all duration-300"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-background/10 flex items-center justify-center text-background/60 hover:bg-primary hover:text-background transition-all duration-300"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display text-lg font-medium text-background mb-4">
              Navigare
            </h4>
            <ul className="space-y-3">
              {["Acasă", "Servicii", "Despre Mine", "Abordare", "Contact"].map((item) => (
                <li key={item}>
                  <a
                    href={`#${item.toLowerCase().replace(" ", "-")}`}
                    className="font-body text-background/60 hover:text-primary transition-colors"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-display text-lg font-medium text-background mb-4">
              Servicii
            </h4>
            <ul className="space-y-3">
              {[
                "Psihoterapie Individuală",
                "Terapie de Cuplu",
                "Terapie de Familie",
                "Ședințe Online",
                "Consiliere Parentală",
              ].map((item) => (
                <li key={item}>
                  <a
                    href="#servicii"
                    className="font-body text-background/60 hover:text-primary transition-colors"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-background/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="font-body text-sm text-background/40">
            © 2025 Serenitate Psihoterapie. Toate drepturile rezervate.
          </p>
          <div className="flex gap-6">
            <a href="#" className="font-body text-sm text-background/40 hover:text-primary transition-colors">
              Politica de confidențialitate
            </a>
            <a href="#" className="font-body text-sm text-background/40 hover:text-primary transition-colors">
              Termeni și condiții
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
