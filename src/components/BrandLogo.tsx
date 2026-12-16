import logo from "@/assets/logo-psihohelp.png.asset.json";

export const BrandLogo = ({ className = "h-11", light = false }: { className?: string; light?: boolean }) => (
  <span className={`inline-flex items-center gap-2.5 ${light ? "text-background" : "text-foreground"}`}>
    <img src={logo.url} alt="" className={`${className} w-auto object-contain ${light ? "brightness-0 invert" : ""}`} width="96" height="96" />
    <span className="font-display text-2xl font-semibold tracking-wide">PsihoHelp</span>
  </span>
);
