export interface PsychologicalGame {
  id: number;
  title: string;
  theme: "comunicare" | "emotii" | "motivatie";
  ageGroup: string;
  purpose: string;
  participants: string;
  duration: string;
  materials: string[];
  instructions: string[];
  competence: string;
  description: string;
}

export const themes = [
  { id: "comunicare", label: "Comunicare", icon: "MessageCircle" },
  { id: "emotii", label: "Emoții", icon: "Heart" },
  { id: "motivatie", label: "Motivație", icon: "Target" },
] as const;

export const games: PsychologicalGame[] = [
  // COMUNICARE
  {
    id: 1,
    title: "Mesajul Pierdut",
    theme: "comunicare",
    ageGroup: "10–14 ani",
    purpose: "Să învețe de ce mesajele se modifică atunci când nu vorbim clar și cum pot comunica asertiv — direct, respectuos și complet",
    participants: "8–20 participanți",
    duration: "25–35 minute",
    materials: [
      "Bilete cu mesaje scurte pregătite de facilitator",
      "Tablă sau flipchart pentru notarea mesajelor",
      "Markere colorate",
      "Spațiu suficient pentru a sta în cerc",
    ],
    instructions: [
      "Participanții se așază în cerc.",
      "Facilitatorul scrie un mesaj pe un bilet, care conține 3 informații cheie (ex: 'Mihai te roagă să-i aduci caietul albastru de matematică de pe banca a treia').",
      "Primul participant citește mesajul în gând, apoi îl transmite prin șoaptă celui de lângă el, o singură dată.",
      "Fiecare participant transmite mai departe ce a înțeles, fără să ceară repetare.",
      "Ultimul participant spune cu voce tare ce a auzit.",
      "Facilitatorul scrie pe tablă mesajul original și mesajul final, unul lângă altul.",
      "Grupul identifică împreună ce informații s-au pierdut, ce s-a schimbat și ce s-a adăugat fără să fie real.",
      "Se repetă jocul, dar acum fiecare participant poate pune O întrebare de clarificare înainte de a transmite mai departe.",
      "Se compară rezultatul din runda a doua cu cel din prima rundă.",
      "Discuție finală: Ce ne ajută să transmitem un mesaj complet? Cum putem spune lucrurile clar, fără să pierdem ce e important? Ce înseamnă să comunici asertiv?",
    ],
    competence: "Comunicare asertivă, ascultare atentă, claritate în exprimare, verificarea înțelegerii",
    description: "Descoperă cum un mesaj se schimbă pe drum când îl transmitem din om în om. Apoi repetă cu o regulă nouă — pot pune o întrebare de clarificare — și văd diferența. Învață ce înseamnă să comunice clar, complet și asertiv.",
  },
  {
    id: 2,
    title: "Povestea din Trei Perspective",
    theme: "comunicare",
    ageGroup: "14–18 ani",
    purpose: "Dezvoltarea empatiei și înțelegerea modului în care perspectiva influențează comunicarea",
    participants: "4–16 participanți (grupuri de 4)",
    duration: "30–40 minute",
    materials: ["Fișe cu scenarii scurte", "Pixuri și hârtie", "Cartonașe cu roluri: martorul, protagonistul, reporterul"],
    instructions: [
      "Se formează grupuri de câte 4 persoane.",
      "Un participant spune o scurtă întâmplare reală din viața lui.",
      "Ceilalți trei primesc fiecare un rol: martorul (cel care a văzut tot), protagonistul (cel care a trăit situația), reporterul (cel care povestește obiectiv).",
      "Fiecare repovestește întâmplarea din perspectiva rolului primit.",
      "Grupul ascultă toate cele trei versiuni.",
      "Se discută diferențele: Ce s-a schimbat? Ce detalii au fost omise sau amplificate?",
      "Reflecție: Cum influențează perspectiva noastră modul în care comunicăm?",
    ],
    competence: "Empatie, gândire critică, comunicare perspectivistă",
    description: "Un participant spune o scurtă întâmplare reală. Alți trei participanți o povestesc din perspective diferite (martorul, protagonistul, reporterul). Grupul discută cum perspectiva influențează comunicarea.",
  },
  {
    id: 3,
    title: "Ascultarea Activă",
    theme: "comunicare",
    ageGroup: "18+",
    purpose: "Exersarea abilității de a asculta cu adevărat și de a reformula pentru verificarea înțelegerii",
    participants: "2–20 participanți (în perechi)",
    duration: "25–35 minute",
    materials: ["Cronometru sau telefon", "Fișe cu subiecte opționale de conversație", "Spațiu liniștit"],
    instructions: [
      "Participanții se împart în perechi.",
      "Se stabilește cine vorbește primul (Persoana A) și cine ascultă (Persoana B).",
      "Persoana A vorbește timp de 3 minute despre o experiență personală semnificativă.",
      "Persoana B ascultă în tăcere, fără a întrerupe, doar oferind contact vizual și semnale non-verbale.",
      'După cele 3 minute, Persoana B reformulează ce a auzit: „Am înțeles că..."',
      "Persoana A confirmă sau corectează.",
      "Se inversează rolurile.",
      "La final, grupul discută: Cum a fost să fii ascultat? Ce a fost dificil?",
    ],
    competence: "Ascultare activă, empatie, reformulare",
    description: "Participanții lucrează în perechi. Unul vorbește despre o experiență personală timp de 3 minute, iar celălalt trebuie doar să asculte și apoi să reformuleze mesajul pentru a verifica înțelegerea.",
  },
  // EMOȚII
  {
    id: 4,
    title: "Termometrul Emoțiilor",
    theme: "emotii",
    ageGroup: "10–14 ani",
    purpose: "Dezvoltarea vocabularului emoțional și a conștientizării intensității emoțiilor",
    participants: "5–25 participanți",
    duration: "20–30 minute",
    materials: ["Fișe cu situații pregătite", "Termometru desenat pe tablă sau poster (scara 1–5)", "Stickere sau markere colorate"],
    instructions: [
      "Se prezintă termometrul emoțiilor pe tablă (1 = emoție foarte slabă, 5 = emoție foarte puternică).",
      'Facilitatorul citește o situație (ex: „Prietenul tău te ignoră la școală").',
      "Fiecare copil indică nivelul emoțional pe scara de la 1 la 5.",
      "Se discută: Ce emoție simți? De ce ai ales acest nivel?",
      "Se repetă cu alte 4-5 situații.",
      "La final se discută: Este normal ca oameni diferiți să simtă la nivele diferite?",
    ],
    competence: "Conștientizare emoțională, vocabular emoțional, autoreglare",
    description:
      "Copiii primesc situații și trebuie să indice nivelul emoțional pe o scară de la 1 la 5 și să explice ce simt.",
  },
  {
    id: 5,
    title: "Detectivul Emoțiilor",
    theme: "emotii",
    ageGroup: "14–18 ani",
    purpose:
      "Identificarea și analiza emoțiilor complexe în context social, înțelegerea cum emoțiile ascunse influențează comportamentele și cum să recunoști semnalele non-verbale ale emoțiilor",
    participants: "4–20 participanți (grupuri de 4)",
    duration: "30–40 minute",
    materials: [
      "Fișe cu scenarii sociale complexe",
      "Tabel de analiză (emoție, cauză, reacție, alternativă)",
      "Pixuri",
    ],
    instructions: [
      'Se formează echipe de „detectivi emoționali" (grupuri de 4).',
      "Fiecare grup primește un scenariu social complex (ex: Un coleg este exclus din grupul de prieteni).",
      "Echipa trebuie să identifice: Ce emoții sunt implicate? Ale cui sunt? Care sunt cauzele?",
      "Se completează tabelul de analiză cu emoțiile descoperite.",
      'Fiecare echipă prezintă „cazul" și soluțiile propuse.',
      "Se discută în grup mare: Cum putem recunoaște emoțiile celorlalți?",
    ],
    competence: "Inteligență emoțională, empatie, gândire analitică",
    description:
      "Participanții primesc scenarii sociale și trebuie să identifice emoțiile implicate, cauzele lor, semnalele non-verbale asociate și să propună modalități constructive de gestionare. Învață să citească emoțiile ascunse din spatele comportamentelor.",
  },
  {
    id: 6,
    title: "Harta Emoțională a Vieții",
    theme: "emotii",
    ageGroup: "18+",
    purpose: "Explorarea și procesarea experiențelor de viață semnificative prin prisma emoțiilor asociate",
    participants: "2–15 participanți",
    duration: "40–60 minute",
    materials: ["Coli mari de hârtie (A3 sau flipchart)", "Markere colorate, creioane, carioci", "Stickere sau post-it-uri colorate", "Muzică ambientală liniștitoare (opțional)"],
    instructions: [
      "Fiecare participant primește o coală mare de hârtie.",
      "Fiecare participant desenează o hartă a momentelor importante din viața sa.",
      "Pe hartă, participanții marchează 5-7 momente importante din viața lor.",
      "Lângă fiecare moment, se notează emoția principală și se colorează cu o culoare care o reprezintă.",
      "Se adaugă un scurt text explicativ pentru fiecare moment.",
      "Cei care doresc pot prezenta harta lor grupului.",
      "Se discută: Ce pattern-uri observi? Cum te-au format aceste experiențe?",
    ],
    competence: "Autocunoaștere, procesare emoțională, reziliență",
    description: "Participanții desenează o hartă a momentelor importante din viața lor și marchează emoțiile principale asociate fiecărui moment.",
  },
  // MOTIVAȚIE
  {
    id: 7,
    title: "Comoara Obiectivelor",
    theme: "motivatie",
    ageGroup: "10–14 ani",
    purpose: "Dezvoltarea abilității de a formula obiective și planuri concrete pentru atingerea lor",
    participants: "5–25 participanți",
    duration: "25–35 minute",
    materials: ["Bilete colorate", "O cutie decorată (comoara)", "Pixuri și markere", "Stickere motivaționale"],
    instructions: [
      'Facilitatorul prezintă „comoara" – o cutie specială unde se păstrează obiectivele valoroase.',
      "Fiecare copil primește 2-3 bilete colorate.",
      'Pe fiecare bilet scrie un obiectiv personal (ex: „Vreau să citesc o carte pe lună").',
      "Pentru fiecare obiectiv, se notează pe verso 2-3 pași concreți.",
      "Biletele se pun în cutia comorii.",
      "Fiecare copil extrage un bilet (nu pe al său) și citește obiectivul cu voce tare.",
      "Grupul discută: Cum putem să ne ajutăm reciproc să ne atingem obiectivele?",
    ],
    competence: "Motivație intrinsecă, planificare, stabilirea obiectivelor",
    description: "Copiii scriu obiective mici pe bilețele și le pun într-o cutie simbolică a comorii. Se discută pașii pentru atingerea lor.",
  },
  {
    id: 8,
    title: "Scara Motivației",
    theme: "motivatie",
    ageGroup: "14–18 ani",
    purpose: "Structurarea obiectivelor mari în pași mici, concreți și realizabili",
    participants: "4–20 participanți",
    duration: "30–40 minute",
    materials: ["Fișe cu șablonul scării (5-7 trepte)", "Pixuri colorate", "Post-it-uri", "Poster pentru afișare"],
    instructions: [
      "Fiecare participant alege un obiectiv important pe termen mediu sau lung.",
      "Se desenează o scară cu 5-7 trepte pe fișă.",
      "Pe prima treaptă (jos) se scrie situația actuală.",
      "Pe ultima treaptă (sus) se scrie obiectivul final.",
      "Pe treptele intermediare se scriu pașii concreți necesari.",
      "Se adaugă un termen limită estimat pentru fiecare treaptă.",
      "Participanții prezintă scara lor grupului și primesc feedback constructiv.",
      "Se discută: Ce obstacole ar putea apărea? Cum le depășim?",
    ],
    competence: "Planificare strategică, motivație, auto-eficacitate",
    description: 'Participanții aleg un obiectiv și construiesc o „scară" cu pași concreți pentru a-l atinge.',
  },
  {
    id: 9,
    title: "Interviul cu Sinele din Viitor",
    theme: "motivatie",
    ageGroup: "18+",
    purpose: "Vizualizarea viitorului dorit și întărirea motivației prin proiecție pozitivă",
    participants: "2–16 participanți (în perechi)",
    duration: "35–50 minute",
    materials: ["Fișe cu întrebări ghid", "Pixuri", "Spațiu liniștit pentru lucru în perechi", "Cronometru"],
    instructions: [
      'Se explică conceptul: „Imaginează-te peste 5-10 ani, într-o versiune care și-a atins obiectivele".'
,      "Participanții se împart în perechi.",
      'Unul joacă rolul „sinelui din viitor", celălalt este „jurnalistul" care pune întrebări.',
      "Jurnalistul folosește întrebările ghid: Cum arată viața ta? Ce ai realizat? Ce sfat i-ai da sinelui din prezent?",
      "Interviul durează 7-10 minute.",
      "Se inversează rolurile.",
      "La final, fiecare scrie 3 lucruri pe care le-a descoperit despre sine.",
      "Discuție în grup: Ce v-a surprins? Ce v-a motivat cel mai mult?",
    ],
    competence: "Motivație intrinsecă, vizualizare, auto-reflecție",
    description: "Participanții scriu sau discută în perechi un interviu imaginar cu versiunea lor din viitor care și-a îndeplinit obiectivele.",
  },
];
