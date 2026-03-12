import { useState, useRef, useCallback } from "react";
import { games, themes, type PsychologicalGame } from "@/data/psychological-games";
import {
  MessageCircle, Heart, Target, ChevronDown, ChevronUp, Printer,
  Users, Clock, Package, Brain, Sparkles, BookOpen, ArrowDown,
  Handshake, Eye, Flame, SmilePlus } from
"lucide-react";
import { Button } from "@/components/ui/button";
import ReportFlag from "@/components/ReportFlag";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const themeIcons = {
  comunicare: MessageCircle,
  emotii: Heart,
  motivatie: Target
};

const themeStyles = {
  comunicare: {
    border: "border-[hsl(210_60%_85%)]",
    accent: "bg-[hsl(210_60%_95%)]",
    text: "text-[hsl(210_60%_40%)]",
    badge: "bg-[hsl(210_60%_92%)] text-[hsl(210_60%_35%)]",
    gradient: "from-[hsl(210_60%_97%)] to-[hsl(200_50%_96%)]",
    headerGradient: "from-[hsl(210_60%_50%)] to-[hsl(200_55%_55%)]",
    ring: "ring-[hsl(210_60%_80%)]",
    dotBg: "bg-[hsl(210_60%_50%)]"
  },
  emotii: {
    border: "border-[hsl(145_45%_80%)]",
    accent: "bg-[hsl(145_45%_93%)]",
    text: "text-[hsl(145_50%_30%)]",
    badge: "bg-[hsl(145_45%_90%)] text-[hsl(145_50%_28%)]",
    gradient: "from-[hsl(145_45%_96%)] to-[hsl(150_40%_95%)]",
    headerGradient: "from-[hsl(145_50%_42%)] to-[hsl(150_45%_50%)]",
    ring: "ring-[hsl(145_45%_75%)]",
    dotBg: "bg-[hsl(145_50%_42%)]"
  },
  motivatie: {
    border: "border-[hsl(30_70%_82%)]",
    accent: "bg-[hsl(30_70%_94%)]",
    text: "text-[hsl(30_60%_35%)]",
    badge: "bg-[hsl(30_70%_92%)] text-[hsl(30_60%_30%)]",
    gradient: "from-[hsl(30_70%_97%)] to-[hsl(25_60%_95%)]",
    headerGradient: "from-[hsl(30_65%_55%)] to-[hsl(25_60%_60%)]",
    ring: "ring-[hsl(30_70%_78%)]",
    dotBg: "bg-[hsl(30_65%_55%)]"
  }
};

const ageBadgeColors: Record<string, string> = {
  "10–14 ani": "bg-[hsl(160_45%_90%)] text-[hsl(160_50%_28%)]",
  "14–18 ani": "bg-[hsl(270_40%_92%)] text-[hsl(270_45%_35%)]",
  "18+": "bg-[hsl(220_15%_90%)] text-[hsl(220_15%_35%)]"
};

const ageFilters = [
{ value: "all", label: "Toate vârstele" },
{ value: "10–14 ani", label: "10–14 ani" },
{ value: "14–18 ani", label: "14–18 ani" },
{ value: "18+", label: "18+" }];


function GameCard({ game }: {game: PsychologicalGame;}) {
  const [expanded, setExpanded] = useState(false);
  const colors = themeStyles[game.theme];

  const handlePrint = useCallback(() => {
    const printWindow = window.open("", "_blank");
    if (!printWindow) return;
    printWindow.document.write(`
      <!DOCTYPE html><html><head><title>${game.title}</title>
      <style>
        body { font-family: 'Segoe UI', sans-serif; padding: 40px; max-width: 700px; margin: auto; color: #1a1a1a; }
        h1 { font-size: 24px; margin-bottom: 4px; }
        .meta { color: #666; font-size: 14px; margin-bottom: 20px; }
        h2 { font-size: 16px; margin-top: 20px; border-bottom: 1px solid #ddd; padding-bottom: 4px; }
        ol { padding-left: 20px; } li { margin-bottom: 6px; }
        ul { padding-left: 20px; list-style: disc; }
        .badge { display: inline-block; background: #f0f0f0; padding: 2px 10px; border-radius: 12px; font-size: 13px; margin-right: 8px; }
      </style></head><body>
      <h1>${game.title}</h1>
      <div class="meta">
        <span class="badge">${game.ageGroup}</span>
        <span class="badge">${game.participants}</span>
        <span class="badge">${game.duration}</span>
      </div>
      <h2>Scop psihologic</h2><p>${game.purpose}</p>
      <h2>Descriere</h2><p>${game.description}</p>
      <h2>Materiale necesare</h2><ul>${game.materials.map((m) => `<li>${m}</li>`).join("")}</ul>
      <h2>Instrucțiuni pas cu pas</h2><ol>${game.instructions.map((i) => `<li>${i}</li>`).join("")}</ol>
      <h2>Competență dezvoltată</h2><p>${game.competence}</p>
      </body></html>
    `);
    printWindow.document.close();
    printWindow.print();
  }, [game]);

  return (
    <div className={`rounded-2xl border ${colors.border} bg-gradient-to-br ${colors.gradient} overflow-hidden transition-all duration-300 hover:shadow-lg`}>
      <div className="p-5 md:p-6">
        <div className="flex items-start justify-between gap-3 mb-3">
          <h3 className="text-xl md:text-2xl font-semibold text-foreground font-serif">{game.title}</h3>
          <div className="flex items-center gap-1 shrink-0">
            <ReportFlag itemTitle={game.title} itemType="joc" />
            <Button variant="ghost" size="icon" onClick={handlePrint} className="hover:bg-white/60" title="Tipărește acest joc">
              <Printer className="h-4 w-4 text-muted-foreground" />
            </Button>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 mb-4">
          <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${ageBadgeColors[game.ageGroup] || "bg-muted text-muted-foreground"}`}>{game.ageGroup}</span>
          <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-white/70 text-foreground/70 flex items-center gap-1"><Users className="h-3 w-3" /> {game.participants}</span>
          <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-white/70 text-foreground/70 flex items-center gap-1"><Clock className="h-3 w-3" /> {game.duration}</span>
        </div>

        <p className="text-sm text-foreground/70 leading-relaxed mb-3">{game.description}</p>

        <div className={`flex items-start gap-2 p-3 rounded-xl ${colors.accent}/50`}>
          <Brain className={`h-4 w-4 mt-0.5 shrink-0 ${colors.text}`} />
          <div>
            <span className={`text-xs font-semibold ${colors.text} uppercase tracking-wide`}>Scop psihologic</span>
            <p className="text-sm text-foreground/80 mt-0.5">{game.purpose}</p>
          </div>
        </div>

        <div className="flex items-center gap-2 mt-3">
          <Sparkles className={`h-4 w-4 ${colors.text}`} />
          <span className="text-xs font-medium text-foreground/60">Competență:</span>
          <span className={`text-xs font-semibold ${colors.text}`}>{game.competence}</span>
        </div>
      </div>

      <div className="px-5 md:px-6 pb-1">
        <Button
          variant="ghost"
          onClick={() => setExpanded(!expanded)}
          className={`w-full justify-between text-sm font-medium ${colors.text} hover:bg-white/50 mb-1`}>
          
          <span className="flex items-center gap-2">
            <BookOpen className="h-4 w-4" />
            {expanded ? "Ascunde instrucțiunile" : "Vezi instrucțiunile"}
          </span>
          {expanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
        </Button>
      </div>

      {expanded &&
      <div className="px-5 md:px-6 pb-5 md:pb-6 animate-fade-up">
          <div className="mb-4">
            <h4 className="text-sm font-semibold text-foreground/80 mb-2 flex items-center gap-2">
              <Package className="h-4 w-4" /> Materiale necesare
            </h4>
            <ul className="space-y-1">
              {game.materials.map((m, i) =>
            <li key={i} className="text-sm text-foreground/70 flex items-start gap-2">
                  <span className={`mt-1.5 h-1.5 w-1.5 rounded-full shrink-0 ${colors.dotBg}`} />
                  {m}
                </li>
            )}
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-foreground/80 mb-2 flex items-center gap-2">
              <BookOpen className="h-4 w-4" /> Instrucțiuni pas cu pas
            </h4>
            <ol className="space-y-2">
              {game.instructions.map((step, i) =>
            <li key={i} className="flex items-start gap-3 text-sm text-foreground/70">
                  <span className={`flex items-center justify-center h-6 w-6 rounded-full text-xs font-bold shrink-0 ${colors.badge}`}>{i + 1}</span>
                  <span className="pt-0.5">{step}</span>
                </li>
            )}
            </ol>
          </div>
        </div>
      }
    </div>);

}

export default function JocuriPsihologicePage() {
  const [ageFilter, setAgeFilter] = useState("all");
  const sectionRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const gamesRef = useRef<HTMLDivElement>(null);

  const scrollTo = (id: string) => {
    sectionRefs.current[id]?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const scrollToGames = () => {
    gamesRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const filteredGames = ageFilter === "all" ? games : games.filter((g) => g.ageGroup === ageFilter);

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="relative pt-28 pb-16 md:pt-40 md:pb-24 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[hsl(210_50%_95%)] via-[hsl(145_30%_96%)] to-[hsl(30_40%_96%)] opacity-60" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,hsl(270_40%_92%/0.4),transparent_60%)]" />
        <div className="relative max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-white/60 backdrop-blur-sm border border-border/50 rounded-full px-4 py-1.5 mb-6 text-xs font-medium text-muted-foreground">
            <Sparkles className="h-3.5 w-3.5 text-primary" />
            9 activități interactive • 3 teme • 3 grupe de vârstă
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold font-serif text-foreground mb-5 leading-tight">
            Jocuri Psihologice pentru<br className="hidden sm:block" /> Dezvoltare Personală
          </h1>
          <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed mb-8 whitespace-pre-line">
            9 activități interactive pentru dezvoltarea{"\n"}
            comunicării, inteligenței emoționale și motivației.
          </p>
          <Button onClick={scrollToGames} size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full px-8 gap-2 text-base shadow-lg shadow-primary/20">
            Explorează jocurile
            <ArrowDown className="h-4 w-4" />
          </Button>
        </div>
      </section>

      {/* Intro Section */}
      <section className="py-12 md:py-20 px-4 bg-card border-y border-border/50">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold font-serif text-foreground text-center mb-4">
            De ce jocuri psihologice?
          </h2>
          <p className="text-muted-foreground text-center max-w-2xl mx-auto mb-10 leading-relaxed">
            Jocurile psihologice sunt instrumente valoroase în dezvoltarea personală și educație.
            Ele creează un spațiu sigur pentru explorarea emoțiilor, exersarea comunicării autentice
            și construirea motivației intrinseci.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[{ icon: MessageCircle, title: "Comunicare", desc: "Dezvoltă ascultarea activă, claritatea în exprimare și dialogul constructiv." },
            { icon: Eye, title: "Conștientizare emoțională", desc: "Stimulează recunoașterea, vocabularul și reglarea emoțională." },
            { icon: Flame, title: "Motivație personală", desc: "Întărește stabilirea obiectivelor, planificarea și auto-eficacitatea." },
            { icon: Handshake, title: "Empatie și cooperare", desc: "Facilitează înțelegerea perspectivelor celorlalți și colaborarea." }].
            map(({ icon: I, title, desc }) =>
            <div key={title} className="bg-background rounded-xl p-5 border border-border/60 hover:shadow-md transition-shadow">
                <div className="h-10 w-10 rounded-xl bg-accent flex items-center justify-center mb-3">
                  <I className="h-5 w-5 text-accent-foreground" />
                </div>
                <h3 className="font-semibold text-foreground text-sm mb-1.5">{title}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">{desc}</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Sticky Nav + Filter */}
      <nav ref={gamesRef} className="sticky top-16 z-30 bg-background/90 backdrop-blur-md border-b border-border py-3 px-4 scroll-mt-16">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex gap-2">
            {themes.map((t) => {
              const Icon = themeIcons[t.id];
              const colors = themeStyles[t.id];
              return (
                <button
                  key={t.id}
                  onClick={() => scrollTo(t.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all ${colors.badge} hover:ring-2 ${colors.ring} cursor-pointer`}>
                  
                  <Icon className="h-4 w-4" />
                  <span className="hidden sm:inline">{t.label}</span>
                </button>);

            })}
          </div>
          <div className="flex gap-1.5">
            {ageFilters.map((f) =>
            <button
              key={f.value}
              onClick={() => setAgeFilter(f.value)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer ${
              ageFilter === f.value ?
              "bg-foreground text-background shadow-sm" :
              "bg-muted/50 text-muted-foreground hover:bg-muted"}`
              }>
              
                {f.label}
              </button>
            )}
          </div>
        </div>
      </nav>

      {/* Game Sections */}
      <main className="max-w-5xl mx-auto px-4 py-10 md:py-16 space-y-16 md:space-y-24">
        {themes.map((theme) => {
          const Icon = themeIcons[theme.id];
          const colors = themeStyles[theme.id];
          const themeGames = filteredGames.filter((g) => g.theme === theme.id);

          if (themeGames.length === 0) return null;

          return (
            <section
              key={theme.id}
              ref={(el: HTMLDivElement | null) => {sectionRefs.current[theme.id] = el;}}
              className="scroll-mt-36">
              
              <div className="flex items-center gap-3 mb-8">
                <div className={`p-3 rounded-2xl bg-gradient-to-br ${colors.headerGradient} text-white`}>
                  <Icon className="h-6 w-6" />
                </div>
                <div>
                  <h2 className="text-2xl md:text-3xl font-bold font-serif text-foreground">{theme.label}</h2>
                  <p className="text-sm text-muted-foreground">{themeGames.length} {themeGames.length === 1 ? "joc" : "jocuri"}</p>
                </div>
              </div>
              <div className="grid gap-6 md:gap-8">
                {themeGames.map((game) =>
                <GameCard key={game.id} game={game} />
                )}
              </div>
            </section>);

        })}

        {filteredGames.length === 0 &&
        <div className="text-center py-16">
            <SmilePlus className="h-12 w-12 text-muted-foreground/30 mx-auto mb-4" />
            <p className="text-muted-foreground">Nu există jocuri pentru acest filtru.</p>
          </div>
        }
      </main>

      <Footer />
    </div>);

}