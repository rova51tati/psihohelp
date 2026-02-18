export interface TipiQuestion {
  id: number;
  text: string;
  trait: "E" | "A" | "C" | "N" | "O";
  reversed: boolean;
}

export const tipiQuestions: TipiQuestion[] = [
  { id: 1, text: "Sunt extravertit/ă, sociabil/ă.", trait: "E", reversed: false },
  { id: 2, text: "Sunt critic/ă, uneori necooperant/ă.", trait: "A", reversed: true },
  { id: 3, text: "Sunt conștiincios/oasă, ordonat/ă.", trait: "C", reversed: false },
  { id: 4, text: "Sunt anxios/oasă, ușor de stresat.", trait: "N", reversed: false },
  { id: 5, text: "Sunt deschis/ă la experiențe noi, complex/ă.", trait: "O", reversed: false },
  { id: 6, text: "Sunt rezervat/ă.", trait: "E", reversed: true },
  { id: 7, text: "Sunt tolerant/ă, iertător/oare.", trait: "A", reversed: false },
  { id: 8, text: "Sunt dezorganizat/ă, neglijent/ă.", trait: "C", reversed: true },
  { id: 9, text: "Sunt calm/ă, stabil/ă emoțional.", trait: "N", reversed: true },
  { id: 10, text: "Sunt convențional/ă, fără multă creativitate.", trait: "O", reversed: true },
];

export const tipiOptions = [
  "Deloc caracteristic",
  "Puțin caracteristic",
  "Oarecum necaracteristic",
  "Nici/nici",
  "Oarecum caracteristic",
  "Destul de caracteristic",
  "Extrem de caracteristic",
];

export const traitNames: Record<string, string> = {
  E: "Extraversie",
  A: "Agreabilitate",
  C: "Conștiinciozitate",
  N: "Nevrotism (instabilitate emoțională)",
  O: "Deschidere la experiențe",
};

export function calculateTipiScore(answers: Record<number, number>): {
  traits: Record<string, number>;
  interpretation: string;
} {
  const traitScores: Record<string, number[]> = { E: [], A: [], C: [], N: [], O: [] };

  for (const q of tipiQuestions) {
    const raw = answers[q.id]; // 0-based index
    if (raw === undefined) continue;
    const score = raw + 1; // 1-7
    const adjusted = q.reversed ? 8 - score : score;
    traitScores[q.trait].push(adjusted);
  }

  const traits: Record<string, number> = {};
  for (const [trait, scores] of Object.entries(traitScores)) {
    traits[trait] = scores.length > 0 ? Math.round((scores.reduce((a, b) => a + b, 0) / scores.length) * 10) / 10 : 0;
  }

  const dominant = Object.entries(traits).sort((a, b) => b[1] - a[1])[0];
  const interpretation = dominant
    ? `Trăsătură dominantă: ${traitNames[dominant[0]]} (${dominant[1]}/7)`
    : "Profil echilibrat";

  return { traits, interpretation };
}
