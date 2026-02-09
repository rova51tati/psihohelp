export interface QidsQuestion {
  id: number;
  text: string;
  options: string[];
}

export const qidsQuestions: QidsQuestion[] = [
  {
    id: 1,
    text: "Perioada de adormire:",
    options: [
      "Niciodată nu îmi ia mai mult de 30 de minute ca să adorm.",
      "Îmi ia cel puțin 30 de minute pentru a adormi, în mai puțin de jumătate din cazuri.",
      "Îmi ia cel puțin 30 de minute pentru a adormi, în mai mult de jumătate din cazuri.",
      "Îmi ia cel puțin 60 de minute pentru a adormi, în mai mult de jumătate de cazuri.",
    ],
  },
  {
    id: 2,
    text: "Somnul pe timpul nopții:",
    options: [
      "Nu mă trezesc în timpul nopții.",
      "Am un somn agitat și ușor, cu câteva treziri scurte în fiecare noapte.",
      "Mă trezesc cel puțin o dată pe noapte, dar adorm ușor la loc.",
      "Mă trezesc de mai multe ori pe noapte și stau treaz cel puțin 20 de minute, în cele mai multe cazuri.",
    ],
  },
  {
    id: 3,
    text: "Trezirea prea devreme:",
    options: [
      "În majoritatea cazurilor mă trezesc cu maximum 30 de minute înainte de ora de trezire.",
      "În mai bine de jumătate din cazuri mă trezesc cu mai mult de 30 de minute mai devreme de ora de trezire.",
      "Aproape întotdeauna mă trezesc cu cel puțin 1 oră mai devreme de ora de trezire, dar până la urmă reușesc să adorm la loc.",
      "Mă trezesc cu cel puțin 1 oră mai devreme de ora de trezire și nu mai reușesc să adorm la loc.",
    ],
  },
  {
    id: 4,
    text: "Dormitul excesiv:",
    options: [
      "Dorm maximum 7-8 ore pe noapte și nu dorm deloc în timpul zilei.",
      "Dorm maximum 10 ore într-un interval de 24 de ore, incluzând somnul din timpul zilei.",
      "Dorm maximum 12 ore într-un interval de 24 de ore, incluzând somnul din timpul zilei.",
      "Dorm peste 12 ore într-un interval de 24 de ore, incluzând somnul din timpul zilei.",
    ],
  },
  {
    id: 5,
    text: "Sentimente de tristețe:",
    options: [
      "Nu mă simt trist/ă.",
      "Mă simt trist/ă mai puțin de jumătate din timp.",
      "Mă simt trist/ă mai mult de jumătate din timp.",
      "Mă simt trist/ă aproape tot timpul.",
    ],
  },
  {
    id: 6,
    text: "Apetit scăzut:",
    options: [
      "Apetitul meu obișnuit nu a scăzut.",
      "Mănânc mai rar sau cantități mai mici de mâncare decât de obicei.",
      "Mănânc mult mai puțin decât în mod obișnuit și numai dacă mă forțez.",
      "Abia mănânc într-un interval de 24 de ore și doar cu efort sau la insistențele celorlalți.",
    ],
  },
  {
    id: 7,
    text: "Apetit crescut:",
    options: [
      "Apetitul meu obișnuit nu a crescut.",
      "Simt nevoia să mănânc mai des decât de obicei.",
      "Mănânc mai des și/ori mai mult decât obișnuiam.",
      "Simt nevoia să mă supraalimentez atât la orele de masă obișnuite, cât și între mese.",
    ],
  },
  {
    id: 8,
    text: "Pierdere în greutate (în ultimele 2 săptămâni):",
    options: [
      "Nu am slăbit.",
      "Simt că am slăbit puțin.",
      "Am slăbit 1 kg sau mai mult.",
      "Am slăbit 2,5 kg sau mai mult.",
    ],
  },
  {
    id: 9,
    text: "Creștere în greutate:",
    options: [
      "Nu m-am îngrășat.",
      "Simt că m-am îngrășat puțin.",
      "M-am îngrășat 1 kg sau mai mult.",
      "M-am îngrășat 2,5 kg sau mai mult.",
    ],
  },
  {
    id: 10,
    text: "Concentrare/ luarea deciziilor:",
    options: [
      "Nu este nicio schimbare în capacitatea mea obișnuită de mă concentra sau de a lua decizii.",
      "Uneori sunt nehotărât ori simt că mintea îmi zboară.",
      "Aproape tot timpul mă străduiesc să mă concentrez ori să iau decizii.",
      "Nu mă pot concentra nici să citesc şi nici să iau nici măcar niște decizii minore.",
    ],
  },
  {
    id: 11,
    text: "Imagine de sine:",
    options: [
      "Mă consider la fel de valoros și simt că merit la fel de mult ca oricare alt om.",
      "Mă culpabilizez mai mult decât de obicei.",
      "Cred în mare măsură că le creez problemele celorlalți.",
      "Mă gândesc aproape tot timpul la defectele mele mici și mari.",
    ],
  },
  {
    id: 12,
    text: "Gânduri despre moarte sau suicid:",
    options: [
      "Nu mă gândesc la moarte sau la sinucidere.",
      "Simt că viața e pustie ori mă întreb dacă merită trăită.",
      "Mă gândesc la sinucidere sau la moarte timp câteva minute, de mai multe ori pe săptămână.",
      "Mă gândesc la sinucidere sau la moarte de mai multe ori pe zi, cu detalii specifice sau chiar am încercat să îmi iau viața.",
    ],
  },
  {
    id: 13,
    text: "Nivel general de interes:",
    options: [
      "Nu este nici o schimbare în nivelul meu obișnuit de interes pentru oameni și activități.",
      "Observ că am un nivel mai redus de interes față de ceilalți ori de activități.",
      "Nu mai sunt interesat decât de una sau două dintre activitățile care îmi plăceau.",
      "Nu mai resimt niciun fel de interes pentru activitățile care îmi plăceau în trecut.",
    ],
  },
  {
    id: 14,
    text: "Nivel de energie:",
    options: [
      "Nu există nicio schimbare în privința nivelului meu de energie.",
      "Obosesc mai ușor decât de obicei.",
      "Trebuie să fac un efort serios pentru a începe sau a finaliza activități de zi cu zi (de exemplu, cumpărături, teme de casă, gătit sau mers la serviciu).",
      "Nu sunt în stare să îndeplinesc activitățile mele zilnice obișnuite, fiindcă nu am energia necesară.",
    ],
  },
  {
    id: 15,
    text: "Senzația de lentoare:",
    options: [
      "Gândesc, vorbesc și mă mișc în ritmul meu obișnuit.",
      "Simt că gândirea îmi este mai înceată sau că vocea mea sună monoton.",
      "Am nevoie de mai multe secunde ca să răspund la întrebări și sunt sigur că gândesc mai încet.",
      "Deseori trebuie să depun un efort intens pentru a răspunde la întrebări.",
    ],
  },
  {
    id: 16,
    text: "Senzația de agitație:",
    options: [
      "Nu mă simt agitat.",
      "Sunt deseori lipsit de astâmpăr, îmi frâng mâinile ori trebuie să-mi schimb poziția.",
      "Simt un impuls să mă mișc ici și colo și sunt agitat.",
      "Uneori nu reușesc să stau jos mai mult timp, trebuie să mă ridic și să fac câțiva pași.",
    ],
  },
];

export function calculateQidsScore(answers: Record<number, number>): {
  total: number;
  severity: string;
  sleepScore: number;
  sadnessScore: number;
  weightScore: number;
  cognitiveScore: number;
  psychomotorScore: number;
} {
  // Sleep: max of items 1-4
  const sleepScore = Math.max(
    answers[1] ?? 0,
    answers[2] ?? 0,
    answers[3] ?? 0,
    answers[4] ?? 0
  );

  // Item 5: sadness
  const sadnessScore = answers[5] ?? 0;

  // Weight/appetite: max of items 6-9
  const weightScore = Math.max(
    answers[6] ?? 0,
    answers[7] ?? 0,
    answers[8] ?? 0,
    answers[9] ?? 0
  );

  // Cognitive: sum of items 10-14
  const cognitiveScore =
    (answers[10] ?? 0) +
    (answers[11] ?? 0) +
    (answers[12] ?? 0) +
    (answers[13] ?? 0) +
    (answers[14] ?? 0);

  // Psychomotor: max of items 15-16
  const psychomotorScore = Math.max(answers[15] ?? 0, answers[16] ?? 0);

  const total =
    sleepScore + sadnessScore + weightScore + cognitiveScore + psychomotorScore;

  let severity: string;
  if (total <= 5) {
    severity = "Fără simptomatologie depresivă semnificativă";
  } else if (total <= 10) {
    severity = "Depresie ușoară";
  } else if (total <= 15) {
    severity = "Depresie moderată";
  } else if (total <= 20) {
    severity = "Depresie severă";
  } else {
    severity = "Depresie foarte severă";
  }

  return {
    total,
    severity,
    sleepScore,
    sadnessScore,
    weightScore,
    cognitiveScore,
    psychomotorScore,
  };
}
