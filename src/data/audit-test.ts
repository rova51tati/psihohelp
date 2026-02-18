export interface AuditQuestion {
  id: number;
  text: string;
  options: string[];
}

export const auditQuestions: AuditQuestion[] = [
  {
    id: 1,
    text: "Cât de des consumi băuturi alcoolice?",
    options: ["Niciodată", "Lunar sau mai rar", "De 2–4 ori pe lună", "De 2–3 ori pe săptămână", "De 4 ori sau mai mult pe săptămână"],
  },
  {
    id: 2,
    text: "Câte băuturi standard consumi într-o zi obișnuită în care bei?",
    options: ["1 sau 2", "3 sau 4", "5 sau 6", "7, 8 sau 9", "10 sau mai mult"],
  },
  {
    id: 3,
    text: "Cât de des consumi 6 sau mai multe băuturi standard la o singură ocazie?",
    options: ["Niciodată", "Mai rar decât lunar", "Lunar", "Săptămânal", "Zilnic sau aproape zilnic"],
  },
  {
    id: 4,
    text: "Cât de des ai observat că nu te poți opri din băut după ce ai început?",
    options: ["Niciodată", "Mai rar decât lunar", "Lunar", "Săptămânal", "Zilnic sau aproape zilnic"],
  },
  {
    id: 5,
    text: "Cât de des ai eșuat în îndeplinirea sarcinilor obișnuite din cauza consumului de alcool?",
    options: ["Niciodată", "Mai rar decât lunar", "Lunar", "Săptămânal", "Zilnic sau aproape zilnic"],
  },
  {
    id: 6,
    text: "Cât de des ai avut nevoie de o băutură dimineața, după o noapte în care ai consumat mult alcool?",
    options: ["Niciodată", "Mai rar decât lunar", "Lunar", "Săptămânal", "Zilnic sau aproape zilnic"],
  },
  {
    id: 7,
    text: "Cât de des ai simțit vină sau remușcări după ce ai băut?",
    options: ["Niciodată", "Mai rar decât lunar", "Lunar", "Săptămânal", "Zilnic sau aproape zilnic"],
  },
  {
    id: 8,
    text: "Cât de des nu ai reușit să-ți amintești ce s-a întâmplat seara anterioară, din cauza alcoolului?",
    options: ["Niciodată", "Mai rar decât lunar", "Lunar", "Săptămânal", "Zilnic sau aproape zilnic"],
  },
  {
    id: 9,
    text: "Ai suferit vreun accident sau te-ai rănit (tu sau altcineva) din cauza consumului de alcool?",
    options: ["Nu", "Da, dar nu în ultimul an", "Da, în ultimul an"],
  },
  {
    id: 10,
    text: "A menționat vreodată un prieten, medic sau altă persoană că ar trebui să reduci consumul de alcool, sau ți-a făcut cineva observații legate de băut?",
    options: ["Nu", "Da, dar nu în ultimul an", "Da, în ultimul an"],
  },
];

export function calculateAuditScore(answers: Record<number, number>): {
  total: number;
  interpretation: string;
} {
  let total = 0;
  for (const q of auditQuestions) {
    const answer = answers[q.id];
    if (answer === undefined) continue;
    // Q1-Q8: 0,1,2,3,4; Q9-Q10: 0,2,4
    if (q.id === 9 || q.id === 10) {
      total += [0, 2, 4][answer] ?? 0;
    } else {
      total += answer;
    }
  }

  let interpretation: string;
  if (total <= 7) {
    interpretation = "Consum cu risc scăzut";
  } else if (total <= 15) {
    interpretation = "Consum riscant";
  } else if (total <= 19) {
    interpretation = "Consum nociv";
  } else {
    interpretation = "Posibilă dependență";
  }

  return { total, interpretation };
}
