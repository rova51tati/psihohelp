export interface Gad7Question {
  id: number;
  text: string;
}

export const gad7Questions: Gad7Question[] = [
  { id: 1, text: "M-am simțit nervos/ă, anxios/oasă sau încordat/ă." },
  { id: 2, text: "Nu am putut să mă opresc sau să controlez îngrijorarea." },
  { id: 3, text: "M-am îngrijorat prea mult despre diferite lucruri." },
  { id: 4, text: "Mi-a fost greu să mă relaxez." },
  { id: 5, text: "Am fost atât de neliniștit/ă încât mi-a fost greu să stau liniștit/ă." },
  { id: 6, text: "M-am enervat ușor sau m-am iritat repede." },
  { id: 7, text: "Am simțit frică, ca și cum s-ar putea întâmpla ceva îngrozitor." },
];

export const gad7Options = [
  "Deloc",
  "Câteva zile",
  "Mai mult de jumătate din zile",
  "Aproape în fiecare zi",
];

export function calculateGad7Score(answers: Record<number, number>): {
  total: number;
  interpretation: string;
} {
  const total = Object.values(answers).reduce((sum, v) => sum + v, 0);

  let interpretation: string;
  if (total <= 4) {
    interpretation = "Anxietate minimă";
  } else if (total <= 9) {
    interpretation = "Anxietate ușoară";
  } else if (total <= 14) {
    interpretation = "Anxietate moderată";
  } else {
    interpretation = "Anxietate severă";
  }

  return { total, interpretation };
}
