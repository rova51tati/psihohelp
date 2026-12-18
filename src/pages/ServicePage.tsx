import { useParams, Link } from "react-router-dom";
import { useEffect } from "react";
import { BrainCircuit, MessagesSquare, Sprout, HandHeart, ShieldCheck, ArrowLeft, BookOpen, FlaskConical, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useServicePosts } from "@/hooks/use-service-posts";
import psihologieClinicaImage from "@/assets/psihologie-clinica.png";
import ateliereDezvolareImage from "@/assets/ateliere-dezvoltare.png";
import consiliere1la1Image from "@/assets/consiliere-1-la-1.png";
import grupuriSuportImage from "@/assets/grupuri-suport.png";
import consiliereDependenteImage from "@/assets/consiliere-dependente.png";

const servicesData: Record<string, {
  icon: typeof BrainCircuit;
  title: string;
  description: string;
  fullDescription: string;
  image?: string;
}> = {
  "psihologie-clinica": {
    icon: BrainCircuit,
    title: "Psihologie clinică",
    description: "Evaluare și testare psihologică cu teste validate științific.",
    fullDescription: "Oferim servicii complete de evaluare și testare psihologică, utilizând instrumente validate științific pentru a înțelege mai bine nevoile tale.\n\nEvaluarea psihologică clinică ajută la identificarea dificultăților emoționale, cognitive și comportamentale, oferind o bază solidă pentru un plan de intervenție personalizat.\n\nPoți parcurge testele de autoevaluare din pagina {TESTE_LINK} sau ne poți contacta pentru o evaluare completă.",
    image: psihologieClinicaImage
  },
  "consiliere-1-la-1": {
    icon: MessagesSquare,
    title: "Consiliere 1 la 1",
    description: "Explorează și înțelege tiparele de gândire, emoțiile, comportamentele și conflictele interioare.",
    fullDescription: "Consilierea individuală îți oferă un spațiu sigur și confidențial pentru a explora tiparele de gândire, emoțiile și comportamentele care îți influențează viața.\n\nÎmpreună, vom lucra la dezvoltarea relațiilor sănătoase, autocunoaștere și rezolvarea conflictelor interioare, într-un ritm care ți se potrivește.",
    image: consiliere1la1Image
  },
  "ateliere-dezvoltare-personala": {
    icon: Sprout,
    title: "Ateliere de dezvoltare personală",
    description: "Îmbunătățirea comunicării, înțelegerea și gestionarea emoțiilor, creșterea stimei de sine.",
    fullDescription: "Atelierele noastre de dezvoltare personală sunt concepute pentru copii și adolescenți, oferind instrumente practice pentru îmbunătățirea comunicării, înțelegerea și gestionarea emoțiilor, creșterea stimei de sine și organizarea timpului.\n\nÎntr-un mediu interactiv și suportiv, participanții învață abilități esențiale pentru viață.",
    image: ateliereDezvolareImage
  },
  "grupuri-suport-adulti": {
    icon: HandHeart,
    title: "Grupuri Suport Adulți",
    description: "Comunicare. Gestionarea timpului și a emoțiilor. Dezvoltarea de relații sănătoase.",
    fullDescription: "Grupurile de suport pentru adulți oferă un spațiu de conectare cu alți oameni care trec prin experiențe similare.\n\nTemele abordate includ comunicarea eficientă, gestionarea timpului și a emoțiilor, dezvoltarea de relații sănătoase și găsirea vocației profesionale.\n\nBeneficiezi de puterea comunității și de suportul grupului.",
    image: grupuriSuportImage
  },
  "consiliere-dependente": {
    icon: ShieldCheck,
    title: "Consiliere în dependențe",
    description: "Consiliere în dependențele de substanțe și comportamente autodistructive.",
    fullDescription: "Oferim consiliere specializată pentru persoanele care se confruntă cu dependențe de substanțe sau comportamente autodistructive.\n\nAbordarea noastră este empatică și fără judecată, concentrându-se pe înțelegerea cauzelor profunde și dezvoltarea strategiilor de recuperare și menținere a unui stil de viață sănătos.",
    image: consiliereDependenteImage
  }
};

const ServicePage = () => {
  const { slug } = useParams<{ slug: string }>();
  const service = slug ? servicesData[slug] : null;
  const { data: posts = [] } = useServicePosts(slug, true);

  // Scroll to top when page loads
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [slug]);

  if (!service) {
    return (
      <div className="min-h-screen bg-background flex flex-col">
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h1 className="font-display text-4xl font-medium text-foreground mb-4">
              Serviciu negăsit
            </h1>
            <Button asChild>
              <Link to="/">Înapoi la pagina principală</Link>
            </Button>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const IconComponent = service.icon;

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />
      <main className="flex-1">
        {/* Hero Section with Image */}
        <section className="relative min-h-[60vh] flex items-center overflow-hidden">
          {/* Background Image or Gradient */}
          <div className="absolute inset-0">
            {service.image ? (
              <>
                <img 
                  src={service.image} 
                  alt={service.title} 
                  className="w-full h-full object-cover object-center" 
                />
                <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/70 to-transparent" />
              </>
            ) : (
              <div className="w-full h-full bg-secondary/30" />
            )}
          </div>

          <div className="container mx-auto px-6 relative z-10 pt-24">
            <a 
              href="/#servicii" 
              className="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors mb-8 font-body"
            >
              <ArrowLeft className="w-4 h-4" />
              Înapoi la servicii
            </a>
            
            <div className="max-w-3xl">
              <div className="w-20 h-20 rounded-2xl bg-primary/10 backdrop-blur-sm flex items-center justify-center mb-8">
                <IconComponent aria-hidden="true" strokeWidth={1.7} className="w-10 h-10 text-primary" />
              </div>
              
              <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-medium text-foreground mb-6">
                {service.title}
              </h1>
              
              <p className="font-body text-xl text-muted-foreground leading-relaxed">
                {service.description}
              </p>
            </div>
          </div>
        </section>

        {/* Content Section */}
        <section className="py-24">
          <div className="container mx-auto px-6">
            <div className="max-w-3xl">
              <h2 className="font-display text-2xl md:text-3xl font-medium text-foreground mb-6">
                Despre acest serviciu
              </h2>
              
              <div className="font-body text-muted-foreground leading-relaxed text-lg mb-12 space-y-4">
                {service.fullDescription.split("\n\n").map((paragraph, i) => {
                  if (paragraph.includes("{TESTE_LINK}")) {
                    const parts = paragraph.split("{TESTE_LINK}");
                    return (
                      <p key={i}>
                        {parts[0]}
                        <Link to="/teste" className="text-primary hover:text-primary/80 underline transition-colors">
                          Teste Psihologice
                        </Link>
                        {parts[1]}
                      </p>
                    );
                  }
                  return <p key={i}>{paragraph}</p>;
                })}
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="font-body" asChild>
                  <a href={`/rezervare?serviciu=${slug}`}>
                    Rezervă o ședință
                  </a>
                </Button>
                <Button variant="outline" size="lg" className="font-body" asChild>
                  <a href="/#servicii">
                    Vezi toate serviciile
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </section>
        {/* Posts Section */}
        {posts.length > 0 && (
          <section className="py-16 bg-secondary/20">
            <div className="container mx-auto px-6">
              <div className="max-w-3xl">
                <h2 className="font-display text-2xl md:text-3xl font-medium text-foreground mb-8">
                  Articole & Resurse
                </h2>
                <div className="space-y-6">
                  {posts.map((post) => {
                    const typeIcon = post.post_type === "study" ? FlaskConical : post.post_type === "case-study" ? FileText : BookOpen;
                    const TypeIcon = typeIcon;
                    const typeLabel = post.post_type === "study" ? "Studiu" : post.post_type === "case-study" ? "Studiu de caz" : "Articol";
                    const preview = post.content.split("\n\n")[0]?.slice(0, 200) || "";
                    return (
                      <Link key={post.id} to={`/servicii/${slug}/${post.id}`} className="block">
                        <article className="bg-card rounded-xl border border-border/50 p-6 hover:shadow-md transition-shadow cursor-pointer group">
                          <div className="flex items-center gap-2 mb-3">
                            <TypeIcon className="h-4 w-4 text-primary" />
                            <span className="font-body text-xs uppercase tracking-wider text-primary">{typeLabel}</span>
                            <span className="font-body text-xs text-muted-foreground ml-auto">
                              {new Date(post.created_at).toLocaleDateString("ro-RO", { day: "numeric", month: "long", year: "numeric" })}
                            </span>
                          </div>
                          <h3 className="font-display text-lg font-medium text-foreground mb-2 group-hover:text-primary transition-colors">{post.title}</h3>
                          <p className="font-body text-muted-foreground leading-relaxed line-clamp-2">
                            {preview}{preview.length >= 200 ? "…" : ""}
                          </p>
                        </article>
                      </Link>
                    );
                  })}
                </div>
              </div>
            </div>
          </section>
        )}
      </main>
      <Footer />
    </div>
  );
};

export default ServicePage;
