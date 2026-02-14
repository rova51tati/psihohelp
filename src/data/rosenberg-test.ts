export interface RosenbergQuestion {
  id: number;
  text: string;
  reversed: boolean;
}

export const rosenbergQuestions: RosenbergQuestion[] = [
  { id: 1, text: "În general, sunt mulțumit/ă de mine.", reversed: false },
  { id: 2, text: "Uneori cred că nu sunt bun/ă de nimic.", reversed: true },
  { id: 3, text: "Simt că am câteva calități bune.", reversed: false },
  { id: 4, text: "Sunt capabil/ă să fac lucrurile la fel de bine ca majoritatea celorlalți oameni.", reversed: false },
  { id: 5, text: "Simt că nu am prea multe motive de mândrie.", reversed: true },
  { id: 6, text: "Uneori mă simt cu adevărat inutil/ă.", reversed: true },
  { id: 7, text: "Simt că sunt o persoană de valoare, cel puțin la fel ca ceilalți.", reversed: false },
  { id: 8, text: "Aș dori să am mai mult respect față de mine însumi/însămi.", reversed: true },
  { id: 9, text: "Per total, tind să cred că sunt un eșec.", reversed: true },
  { id: 10, text: "Am o atitudine pozitivă față de mine.", reversed: false },
];

export const rosenbergOptions = [
  "Acord total",
  "Acord",
  "Dezacord",
  "Dezacord total",
];

export function calculateRosenbergScore(answers: Record<number, number>): {
  total: number;
  interpretation: string;
} {
  let total = 0;

  for (const q of rosenbergQuestions) {
    const answer = answers[q.id];
    if (answer === undefined) continue;

    // Normal items: 0=Acord total(3), 1=Acord(2), 2=Dezacord(1), 3=Dezacord total(0)
    // Reversed items: 0=Acord total(0), 1=Acord(1), 2=Dezacord(2), 3=Dezacord total(3)
    if (q.reversed) {
      total += answer; // 0,1,2,3
    } else {
      total += 3 - answer; // 3,2,1,0
    }
  }

  let interpretation: string;
  if (total >= 25) {
    interpretation = "Stimă de sine ridicată";
  } else if (total >= 15) {
    interpretation = "Stimă de sine normală";
  } else {
    interpretation = "Stimă de sine scăzută";
  }

  return { total, interpretation };
}
