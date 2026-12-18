import logo from "@/assets/logo-psihohelp.png.asset.json";

export const BrandLogo = ({ className = "h-11", light = false }: { className?: string; light?: boolean }) => (
  <span className={`inline-flex items-center gap-2.5 ${light ? "text-background" : "text-foreground"}`}>
    <span aria-hidden="true" className={`${className} aspect-square shrink-0 ${light ? "bg-background" : "bg-primary"}`} style={{ maskImage: `url(${logo.url})`, WebkitMaskImage: `url(${logo.url})`, maskSize: "contain", WebkitMaskSize: "contain", maskRepeat: "no-repeat", WebkitMaskRepeat: "no-repeat", maskPosition: "center", WebkitMaskPosition: "center" }} />
    <span className="font-display text-2xl font-semibold tracking-wide">PsihoHelp</span>
  </span>
);
