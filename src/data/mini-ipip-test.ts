export interface MiniIpipQuestion {
  id: number;
  text: string;
  trait: "E" | "A" | "C" | "N" | "O";
  reversed: boolean;
}

export const miniIpipQuestions: MiniIpipQuestion[] = [
  // Extraversie
  { id: 1, text: "Îmi place să fiu în centrul atenției.", trait: "E", reversed: false },
  { id: 2, text: "Mă simt energizat/ă în prezența altora.", trait: "E", reversed: false },
  { id: 3, text: "Sunt o persoană vorbăreață.", trait: "E", reversed: false },
  { id: 4, text: "Mă simt confortabil/ă în grupuri mari.", trait: "E", reversed: false },
  // Agreabilitate
  { id: 5, text: "Îmi place să ajut alte persoane.", trait: "A", reversed: false },
  { id: 6, text: "Sunt o persoană cooperantă.", trait: "A", reversed: false },
  { id: 7, text: "Mă interesează binele altora.", trait: "A", reversed: false },
  { id: 8, text: "Evit conflictele inutile.", trait: "A", reversed: false },
  // Conștiinciozitate
  { id: 9, text: "Îmi îndeplinesc sarcinile la timp.", trait: "C", reversed: false },
  { id: 10, text: "Sunt organizat/ă.", trait: "C", reversed: false },
  { id: 11, text: "Sunt responsabil/ă.", trait: "C", reversed: false },
  { id: 12, text: "Urmez planurile pe care mi le stabilesc.", trait: "C", reversed: false },
  // Stabilitate emoțională (Nevrotism inversat)
  { id: 13, text: "Mă îngrijorez ușor.", trait: "N", reversed: true },
  { id: 14, text: "Îmi pierd calmul repede.", trait: "N", reversed: true },
  { id: 15, text: "Mă simt adesea stresat/ă.", trait: "N", reversed: true },
  { id: 16, text: "Mă simt liniștit/ă în general.", trait: "N", reversed: false },
  // Deschidere
  { id: 17, text: "Apreciez arta și creativitatea.", trait: "O", reversed: false },
  { id: 18, text: "Îmi place să învăț lucruri noi.", trait: "O", reversed: false },
  { id: 19, text: "Sunt curios/oasă.", trait: "O", reversed: false },
  { id: 20, text: "Îmi place să explorez idei noi.", trait: "O", reversed: false },
];

export const miniIpipOptions = [
  "Foarte fals",
  "Fals",
  "Nici fals, nici adevărat",
  "Adevărat",
  "Foarte adevărat",
];

export const traitNames: Record<string, string> = {
  E: "Extraversie",
  A: "Agreabilitate",
  C: "Conștiinciozitate",
  N: "Stabilitate Emoțională",
  O: "Deschidere",
};

export function calculateMiniIpipScore(answers: Record<number, number>): {
  traits: Record<string, number>;
  interpretation: string;
} {
  const traitScores: Record<string, number[]> = { E: [], A: [], C: [], N: [], O: [] };

  for (const q of miniIpipQuestions) {
    const raw = answers[q.id]; // 0-based
    if (raw === undefined) continue;
    const score = raw + 1; // 1-5
    const adjusted = q.reversed ? 6 - score : score;
    traitScores[q.trait].push(adjusted);
  }

  const traits: Record<string, number> = {};
  for (const [trait, scores] of Object.entries(traitScores)) {
    traits[trait] = scores.length > 0 ? Math.round((scores.reduce((a, b) => a + b, 0) / scores.length) * 10) / 10 : 0;
  }

  const dominant = Object.entries(traits).sort((a, b) => b[1] - a[1])[0];
  const interpretation = dominant
    ? `Trăsătură dominantă: ${traitNames[dominant[0]]} (${dominant[1]}/5)`
    : "Profil echilibrat";

  return { traits, interpretation };
}
