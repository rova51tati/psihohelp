import { BrandLogo } from "@/components/BrandLogo";

const Footer = () => {
  return <footer className="bg-foreground py-16">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="md:col-span-2 flex items-start gap-4">
            <div>
              <a href="/" className="flex items-center gap-2 mb-2">
                <BrandLogo light />
              </a>
              <p className="font-body text-background/60 leading-relaxed max-w-sm mb-4">
                Un spațiu sigur pentru vindecare, creștere personală și descoperirea 
                resurselor tale interioare.
              </p>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display text-lg font-medium text-background mb-4">
              Navigare
            </h4>
            <ul className="space-y-3">
              {[
                { label: "Despre Noi", href: "/despre" },
                { label: "Servicii", href: "/servicii" },
                { label: "Teste Psihologice", href: "/teste" },
                { label: "Jocuri Psihologice", href: "/jocuri-psihologice" },
                { label: "Contact", href: "/contact" }
              ].map(item => <li key={item.label}>
                  <a href={item.href} className="font-body text-background/60 hover:text-primary transition-colors">
                    {item.label}
                  </a>
                </li>)}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-display text-lg font-medium text-background mb-4">
              Servicii
            </h4>
            <ul className="space-y-3">
              {[
                { label: "Psihologie clinică", href: "/servicii/psihologie-clinica" },
                { label: "Consiliere 1 la 1", href: "/servicii/consiliere-1-la-1" },
                { label: "Ateliere de dezvoltare personală", href: "/servicii/ateliere-dezvoltare-personala" },
                { label: "Grupuri Suport Adulți", href: "/servicii/grupuri-suport-adulti" },
                { label: "Consiliere în dependențe", href: "/servicii/consiliere-dependente" },
                { label: "Ședințe Online", href: "/contact" }
              ].map(item => <li key={item.label}>
                  <a href={item.href} className="font-body text-background/60 hover:text-primary transition-colors">
                    {item.label}
                  </a>
                </li>)}
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-background/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="font-body text-sm text-background/60">
            © {new Date().getFullYear()} PsihoHelp. Toate drepturile rezervate.
          </p>
          <div className="flex flex-wrap justify-center gap-6">
            <a href="/politica-confidentialitate" className="font-body text-sm text-background/60 hover:text-primary transition-colors">
              Politica de confidențialitate
            </a>
            <a href="/termeni-si-conditii" className="font-body text-sm text-background/60 hover:text-primary transition-colors">
              Termeni și Condiții
            </a>
            <a href="/politica-confidentialitate#gdpr" className="font-body text-sm text-background/60 hover:text-primary transition-colors">
              GDPR
            </a>
            <a href="/licenses/" className="font-body text-sm text-background/60 hover:text-background transition-colors">
              Licențe icoane
            </a>
          </div>
        </div>
      </div>
    </footer>;
};
export default Footer;