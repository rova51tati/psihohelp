export interface RelationalQuestion {
  id: number;
  text: string;
  type: "satisfaction" | "love_language";
  loveLanguage?: string;
}

export const relationalQuestions: RelationalQuestion[] = [
  // Satisfacție relațională (1-5)
  { id: 1, text: "Simt că partenerul/a meu/mea mă apreciază.", type: "satisfaction" },
  { id: 2, text: "Comunicarea dintre noi este deschisă și onestă.", type: "satisfaction" },
  { id: 3, text: "Mă simt în siguranță emoțional în relație.", type: "satisfaction" },
  { id: 4, text: "Mă simt conectat/ă cu partenerul/a meu/mea.", type: "satisfaction" },
  { id: 5, text: "Petrecem suficient timp de calitate împreună.", type: "satisfaction" },
  // Limbajele iubirii
  { id: 6, text: "Prefer afecțiunea fizică (îmbrățișări, atingeri, gesturi de tandreț).", type: "love_language", loveLanguage: "Atingere fizică" },
  { id: 7, text: "Prefer cuvintele de apreciere și încurajare din partea partenerului/ei.", type: "love_language", loveLanguage: "Cuvinte de apreciere" },
  { id: 8, text: "Prefer să petrecem timp de calitate împreună, fără distrageri.", type: "love_language", loveLanguage: "Timp de calitate" },
  { id: 9, text: "Prefer ajutorul concret și serviciile oferite (a face ceva pentru mine).", type: "love_language", loveLanguage: "Acte de serviciu" },
  { id: 10, text: "Prefer darurile simbolice, ca semn al gândirii la mine.", type: "love_language", loveLanguage: "Daruri" },
];

export const relationalOptions = ["1 – Deloc", "2", "3", "4", "5 – Complet"];

export function calculateRelationalScore(answers: Record<number, number>): {
  satisfactionScore: number;
  satisfactionInterpretation: string;
  dominantLoveLanguage: string;
  interpretation: string;
} {
  // Satisfaction: Q1-Q5, score 1-5 (index 0-4 → +1)
  let satTotal = 0;
  let satCount = 0;
  for (let id = 1; id <= 5; id++) {
    if (answers[id] !== undefined) {
      satTotal += answers[id] + 1;
      satCount++;
    }
  }
  const satisfactionScore = satCount > 0 ? Math.round((satTotal / satCount) * 10) / 10 : 0;

  let satisfactionInterpretation: string;
  if (satisfactionScore >= 4) {
    satisfactionInterpretation = "Satisfacție ridicată în relație";
  } else if (satisfactionScore >= 2.5) {
    satisfactionInterpretation = "Satisfacție moderată în relație";
  } else {
    satisfactionInterpretation = "Satisfacție scăzută în relație";
  }

  // Love language: highest score among Q6-Q10
  let maxScore = -1;
  let dominantLoveLanguage = "Nedeterminat";
  for (let id = 6; id <= 10; id++) {
    const q = relationalQuestions.find((q) => q.id === id);
    if (answers[id] !== undefined && answers[id] > maxScore && q?.loveLanguage) {
      maxScore = answers[id];
      dominantLoveLanguage = q.loveLanguage;
    }
  }

  const interpretation = `${satisfactionInterpretation} · Limbajul iubirii dominant: ${dominantLoveLanguage}`;

  return { satisfactionScore, satisfactionInterpretation, dominantLoveLanguage, interpretation };
}
