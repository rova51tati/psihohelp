import { Button } from "@/components/ui/button";
const labels: Record<string, string> = { E: "Extraversie", A: "Agreabilitate", C: "Conștiinciozitate", N: "Stabilitate emoțională", O: "Deschidere", sleepScore: "Somn", sadnessScore: "Dispoziție", weightScore: "Apetit și greutate", cognitiveScore: "Alte simptome", psychomotorScore: "Activitate psihomotorie", satisfactionScore: "Satisfacție în relație", satisfactionInterpretation: "Interpretarea satisfacției", dominantLoveLanguage: "Limbajul iubirii" };
type Result = { total?: number; interpretation?: string; severity?: string; traits?: Record<string, number>; [key: string]: unknown };
export default function DemoTestResult({ result, onReset }: { result: Result; onReset: () => void }) {
  return <div className="rounded-xl border border-border bg-card p-6 md:p-8 space-y-5">
    <h2 className="font-display text-2xl font-semibold">Rezultatul tău orientativ</h2>
    <p className="font-body text-sm text-muted-foreground">Demonstrație educațională: răspunsurile și rezultatele rămân doar în această pagină. Nu se salvează și nu se trimit prin email.</p>
    {typeof result.total === "number" && <p className="font-display text-3xl text-primary">Scor total: {result.total}</p>}
    <p className="font-body font-semibold">{result.interpretation || result.severity}</p>
    <dl className="space-y-2">{Object.entries(result.traits || result).filter(([key]) => labels[key]).map(([key, value]) => <div key={key} className="flex justify-between gap-4 font-body text-sm"><dt>{labels[key]}</dt><dd className="font-medium text-right">{String(value)}</dd></div>)}</dl>
    <p className="font-body text-sm text-muted-foreground">Acest rezultat nu este un diagnostic și nu înlocuiește evaluarea unui specialist. Folosește date fictive pentru explorarea proiectului.</p>
    <Button variant="outline" onClick={onReset}>Reia testul</Button>
  </div>;
}
