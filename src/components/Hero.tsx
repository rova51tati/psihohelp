import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import heroImage from "@/assets/psihohelp-calm-path.webp.asset.json";
const Hero = () => {
  return <section id="acasa" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img src={heroImage.url} alt="Cărare luminoasă prin natură, simbol al echilibrului și dezvoltării personale" width="1792" height="1008" fetchPriority="high" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/70 to-transparent" />
      </div>

      {/* Content */}
      <div className="container mx-auto px-6 relative z-10 pt-20">
        <div className="max-w-2xl">
          <p className="font-body text-sm uppercase tracking-[0.3em] text-primary mb-4 animate-fade-up">PSIHOLOGIE CLINICĂ, CONSILIERE & DEZVOLTARE PERSONALĂ</p>
          
          <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-medium text-foreground leading-tight mb-6 animate-fade-up" style={{
          animationDelay: "0.1s"
        }}>
            Călătoria ta spre
            <span className="block text-primary">vindecare</span>
            începe aici
          </h1>
          
          <p className="font-body text-lg text-muted-foreground leading-relaxed mb-8 max-w-xl animate-fade-up" style={{
          animationDelay: "0.2s"
        }}>Într-un spațiu sigur, cald și empatic, te susținem să-ți descoperi resursele interioare, să depășești provocările vieții și să te vindeci cu mai multă claritate și încredere.</p>

          <div className="flex flex-col sm:flex-row gap-4 animate-fade-up" style={{
          animationDelay: "0.3s"
        }}>
            <Button size="lg" className="font-body group" asChild>
              <a href="/rezervare">
                Rezervă o ședință
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </a>
            </Button>
            <Button variant="outline" size="lg" className="font-body whitespace-normal h-auto py-3 leading-tight text-center flex items-center justify-center" asChild>
              <a href="#servicii" className="text-center">
                Vreau să aflu mai multe
              </a>
            </Button>
          </div>

          {/* Trust Indicators */}
          <div className="flex items-center justify-center sm:justify-start gap-6 sm:gap-8 mt-12 pt-8 border-t border-border/50 animate-fade-up" style={{
          animationDelay: "0.4s"
        }}>
            <div className="text-center sm:text-left">
              <p className="font-display text-2xl sm:text-3xl font-semibold text-foreground">1+</p>
              <p className="font-body text-xs sm:text-sm text-muted-foreground">Ani experiență</p>
            </div>
            <div className="w-px h-12 bg-border" />
            <div className="text-center sm:text-left">
              <p className="font-display text-2xl sm:text-3xl font-semibold text-foreground">70+</p>
              <p className="font-body text-xs sm:text-sm text-muted-foreground">Clienți ajutați</p>
            </div>
            <div className="w-px h-12 bg-border" />
            <div className="text-center sm:text-left">
              <p className="font-display text-2xl sm:text-3xl font-semibold text-foreground">Online</p>
              <p className="font-body text-xs sm:text-sm text-muted-foreground">& în cabinet</p>
            </div>
          </div>
        </div>
      </div>
    </section>;
};
export default Hero;