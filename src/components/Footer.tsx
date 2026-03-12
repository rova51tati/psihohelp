import { Facebook, Instagram } from "lucide-react";
import logoEva from "@/assets/logo-eva.png";

const TikTokIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
  </svg>
);

const Footer = () => {
  return <footer className="bg-foreground py-16">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="md:col-span-2 flex items-start gap-4">
            <img src={logoEva} alt="EVA Logo" className="h-24 w-auto flex-shrink-0" width="96" height="96" />
            <div>
              <a href="/" className="flex items-center gap-2 mb-2">
                <span className="font-display text-2xl font-semibold text-background tracking-wide">EVA</span>
                <span className="font-display text-lg text-[hsl(270,70%,70%)]">Psihologie</span>
              </a>
              <p className="font-body text-background/60 leading-relaxed max-w-sm mb-4">
                Un spațiu sigur pentru vindecare, creștere personală și descoperirea 
                resurselor tale interioare.
              </p>
              {/* Social */}
              <div className="flex gap-4">
                <a href="https://www.facebook.com/profile.php?id=61566326768824" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-background/10 flex items-center justify-center text-background/60 hover:bg-primary hover:text-background transition-all duration-300" aria-label="Facebook">
                  <Facebook className="w-5 h-5" />
                </a>
                <a href="https://www.instagram.com/scpp.eva/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-background/10 flex items-center justify-center text-background/60 hover:bg-primary hover:text-background transition-all duration-300" aria-label="Instagram">
                  <Instagram className="w-5 h-5" />
                </a>
                <a href="https://www.tiktok.com/@eva.psihologie?_r=1&_t=ZN-942yRa0QG1e" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-background/10 flex items-center justify-center text-background/60 hover:bg-primary hover:text-background transition-all duration-300" aria-label="TikTok">
                  <TikTokIcon className="w-5 h-5" />
                </a>
              </div>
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
            © {new Date().getFullYear()} EVA Psihologie. Toate drepturile rezervate.
          </p>
          <div className="flex gap-6">
            <a href="/politica-confidentialitate" className="font-body text-sm text-background/60 hover:text-primary transition-colors">
              Politica de confidențialitate
            </a>
            <a href="/termeni-si-conditii" className="font-body text-sm text-background/60 hover:text-primary transition-colors">
              Termeni și Condiții
            </a>
            <a href="/politica-confidentialitate#gdpr" className="font-body text-sm text-background/60 hover:text-primary transition-colors">
              GDPR
            </a>
          </div>
        </div>
      </div>
    </footer>;
};
export default Footer;