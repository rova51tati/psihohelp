import { useState, useRef, useCallback } from "react";
import { games, themes, type PsychologicalGame } from "@/data/psychological-games";
import { MessageCircle, Heart, Target, ChevronDown, ChevronUp, Printer, Users, Clock, Package, Brain, Sparkles, BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const themeIcons = {
  comunicare: MessageCircle,
  emotii: Heart,
  motivatie: Target,
};

const themeColors = {
  comunicare: {
    bg: "bg-blue-50",
    border: "border-blue-200",
    accent: "bg-blue-100",
    text: "text-blue-700",
    badge: "bg-blue-100 text-blue-800",
    iconBg: "bg-blue-100",
    gradient: "from-blue-50 to-sky-50",
    headerGradient: "from-blue-500 to-sky-500",
    ring: "ring-blue-200",
  },
  emotii: {
    bg: "bg-rose-50",
    border: "border-rose-200",
    accent: "bg-rose-100",
    text: "text-rose-700",
    badge: "bg-rose-100 text-rose-800",
    iconBg: "bg-rose-100",
    gradient: "from-rose-50 to-pink-50",
    headerGradient: "from-rose-500 to-pink-500",
    ring: "ring-rose-200",
  },
  motivatie: {
    bg: "bg-amber-50",
    border: "border-amber-200",
    accent: "bg-amber-100",
    text: "text-amber-700",
    badge: "bg-amber-100 text-amber-800",
    iconBg: "bg-amber-100",
    gradient: "from-amber-50 to-orange-50",
    headerGradient: "from-amber-500 to-orange-500",
    ring: "ring-amber-200",
  },
};

const ageBadgeColors: Record<string, string> = {
  "10–14 ani": "bg-emerald-100 text-emerald-800",
  "14–18 ani": "bg-violet-100 text-violet-800",
  "18+": "bg-slate-100 text-slate-700",
};

function GameCard({ game }: { game: PsychologicalGame }) {
  const [expanded, setExpanded] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
  const colors = themeColors[game.theme];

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
      <h2>Materiale necesare</h2><ul>${game.materials.map(m => `<li>${m}</li>`).join("")}</ul>
      <h2>Instrucțiuni pas cu pas</h2><ol>${game.instructions.map(i => `<li>${i}</li>`).join("")}</ol>
      <h2>Competență dezvoltată</h2><p>${game.competence}</p>
      </body></html>
    `);
    printWindow.document.close();
    printWindow.print();
  }, [game]);

  return (
    <div
      ref={cardRef}
      className={`rounded-2xl border ${colors.border} bg-gradient-to-br ${colors.gradient} overflow-hidden transition-all duration-300 hover:shadow-lg`}
    >
      {/* Card Header */}
      <div className="p-5 md:p-6">
        <div className="flex items-start justify-between gap-3 mb-3">
          <h3 className="text-xl md:text-2xl font-semibold text-foreground font-serif">
            {game.title}
          </h3>
          <Button
            variant="ghost"
            size="icon"
            onClick={handlePrint}
            className="shrink-0 hover:bg-white/60"
            title="Printează acest joc"
          >
            <Printer className="h-4 w-4 text-muted-foreground" />
          </Button>
        </div>

        {/* Badges */}
        <div className="flex flex-wrap gap-2 mb-4">
          <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${ageBadgeColors[game.ageGroup] || "bg-muted text-muted-foreground"}`}>
            {game.ageGroup}
          </span>
          <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-white/70 text-foreground/70 flex items-center gap-1">
            <Users className="h-3 w-3" /> {game.participants}
          </span>
          <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-white/70 text-foreground/70 flex items-center gap-1">
            <Clock className="h-3 w-3" /> {game.duration}
          </span>
        </div>

        {/* Description */}
        <p className="text-sm text-foreground/70 leading-relaxed mb-3">
          {game.description}
        </p>

        {/* Purpose */}
        <div className={`flex items-start gap-2 p-3 rounded-xl ${colors.accent}/50`}>
          <Brain className={`h-4 w-4 mt-0.5 shrink-0 ${colors.text}`} />
          <div>
            <span className={`text-xs font-semibold ${colors.text} uppercase tracking-wide`}>Scop psihologic</span>
            <p className="text-sm text-foreground/80 mt-0.5">{game.purpose}</p>
          </div>
        </div>

        {/* Competence */}
        <div className="flex items-center gap-2 mt-3">
          <Sparkles className={`h-4 w-4 ${colors.text}`} />
          <span className="text-xs font-medium text-foreground/60">Competență:</span>
          <span className={`text-xs font-semibold ${colors.text}`}>{game.competence}</span>
        </div>
      </div>

      {/* Expandable Section */}
      <div className="px-5 md:px-6 pb-1">
        <Button
          variant="ghost"
          onClick={() => setExpanded(!expanded)}
          className={`w-full justify-between text-sm font-medium ${colors.text} hover:bg-white/50 mb-1`}
        >
          <span className="flex items-center gap-2">
            <BookOpen className="h-4 w-4" />
            {expanded ? "Ascunde instrucțiunile" : "Arată instrucțiunile complete"}
          </span>
          {expanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
        </Button>
      </div>

      {expanded && (
        <div className="px-5 md:px-6 pb-5 md:pb-6 animate-fade-up">
          {/* Materials */}
          <div className="mb-4">
            <h4 className="text-sm font-semibold text-foreground/80 mb-2 flex items-center gap-2">
              <Package className="h-4 w-4" /> Materiale necesare
            </h4>
            <ul className="space-y-1">
              {game.materials.map((m, i) => (
                <li key={i} className="text-sm text-foreground/70 flex items-start gap-2">
                  <span className={`mt-1.5 h-1.5 w-1.5 rounded-full shrink-0 ${colors.text.replace("text-", "bg-")}`} />
                  {m}
                </li>
              ))}
            </ul>
          </div>

          {/* Instructions */}
          <div>
            <h4 className="text-sm font-semibold text-foreground/80 mb-2 flex items-center gap-2">
              <BookOpen className="h-4 w-4" /> Instrucțiuni pas cu pas
            </h4>
            <ol className="space-y-2">
              {game.instructions.map((step, i) => (
                <li key={i} className="flex items-start gap-3 text-sm text-foreground/70">
                  <span className={`flex items-center justify-center h-6 w-6 rounded-full text-xs font-bold shrink-0 ${colors.badge}`}>
                    {i + 1}
                  </span>
                  <span className="pt-0.5">{step}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      )}
    </div>
  );
}

export default function JocuriPsihologicePage() {
  const sectionRefs = useRef<Record<string, HTMLDivElement | null>>({});

  const scrollTo = (id: string) => {
    sectionRefs.current[id]?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero / Intro */}
      <section className="pt-28 pb-12 md:pt-36 md:pb-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-3xl md:text-5xl font-bold font-serif text-foreground mb-4">
            Jocuri Psihologice pentru Dezvoltare Personală
          </h1>
          <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            O colecție de 9 activități interactive destinate profesorilor, psihologilor, consilierilor școlari
            și facilitatorilor de grup. Fiecare joc este conceput pentru a dezvolta competențe emoționale,
            de comunicare și motivaționale la diferite grupe de vârstă.
          </p>
        </div>
      </section>

      {/* Sticky Nav */}
      <nav className="sticky top-16 z-30 bg-background/90 backdrop-blur-md border-b border-border py-3 px-4">
        <div className="max-w-4xl mx-auto flex justify-center gap-2 md:gap-4">
          {themes.map((t) => {
            const Icon = themeIcons[t.id];
            const colors = themeColors[t.id];
            return (
              <button
                key={t.id}
                onClick={() => scrollTo(t.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all
                  ${colors.badge} hover:ring-2 ${colors.ring} cursor-pointer`}
              >
                <Icon className="h-4 w-4" />
                <span className="hidden sm:inline">{t.label}</span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Sections */}
      <main className="max-w-5xl mx-auto px-4 py-10 md:py-16 space-y-16 md:space-y-24">
        {themes.map((theme) => {
          const Icon = themeIcons[theme.id];
          const colors = themeColors[theme.id];
          const themeGames = games.filter((g) => g.theme === theme.id);
          return (
            <section
              key={theme.id}
              ref={(el: HTMLDivElement | null) => { sectionRefs.current[theme.id] = el; }}
              className="scroll-mt-36"
            >
              {/* Section Header */}
              <div className="flex items-center gap-3 mb-8">
                <div className={`p-3 rounded-2xl bg-gradient-to-br ${colors.headerGradient} text-white`}>
                  <Icon className="h-6 w-6" />
                </div>
                <div>
                  <h2 className="text-2xl md:text-3xl font-bold font-serif text-foreground">
                    {theme.label}
                  </h2>
                  <p className="text-sm text-muted-foreground">3 jocuri • 10–18+ ani</p>
                </div>
              </div>

              {/* Game Cards */}
              <div className="grid gap-6 md:gap-8">
                {themeGames.map((game) => (
                  <GameCard key={game.id} game={game} />
                ))}
              </div>
            </section>
          );
        })}
      </main>

      {/* Info Section */}
      <section className="bg-gradient-to-br from-accent to-background py-12 md:py-16 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-2xl md:text-3xl font-bold font-serif text-foreground mb-4">
            De ce jocuri psihologice?
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-6">
            Jocurile psihologice sunt instrumente valoroase în dezvoltarea personală și educație.
            Ele creează un spațiu sigur pentru explorarea emoțiilor, exersarea comunicării autentice
            și construirea motivației intrinseci. Prin joc, participanții învață natural, fără presiunea
            evaluării, dezvoltând competențe esențiale pentru viață.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-left">
            {[
              { icon: MessageCircle, title: "Comunicare", desc: "Dezvoltă ascultarea activă, empatia și claritatea în exprimare." },
              { icon: Heart, title: "Emoții", desc: "Stimulează conștientizarea, vocabularul și reglarea emoțională." },
              { icon: Target, title: "Motivație", desc: "Întărește stabilirea obiectivelor, planificarea și auto-eficacitatea." },
            ].map(({ icon: I, title, desc }) => (
              <div key={title} className="bg-background/70 rounded-xl p-4 border border-border">
                <I className="h-5 w-5 text-primary mb-2" />
                <h3 className="font-semibold text-foreground text-sm mb-1">{title}</h3>
                <p className="text-xs text-muted-foreground">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
