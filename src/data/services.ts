export interface ServiceInfo {
  slug: string;
  title: string;
  price: number; // RON
  duration: number; // minutes
}

export interface PsychologistInfo {
  id: string;
  name: string;
}

export const psychologists: PsychologistInfo[] = [
  { id: "voica-denise", name: "Psihologul nostru · Calendar 1" },
  { id: "ciorean-vasile", name: "Psihologul nostru · Calendar 2" },
];

export const bookableServices: ServiceInfo[] = [
  { slug: "psihologie-clinica", title: "Psihologie clinică", price: 250, duration: 50 },
  { slug: "consiliere-1-la-1", title: "Consiliere 1 la 1", price: 200, duration: 50 },
  { slug: "ateliere-dezvoltare-personala", title: "Ateliere de dezvoltare personală", price: 150, duration: 50 },
  { slug: "grupuri-suport-adulti", title: "Grupuri Suport Adulți", price: 100, duration: 50 },
  { slug: "consiliere-dependente", title: "Consiliere în dependențe", price: 200, duration: 50 },
];

// Generate 50-minute time slots from 09:00 to 20:00 (last slot starts at 19:00)
export function generateTimeSlots(): string[] {
  const slots: string[] = [];
  for (let hour = 9; hour <= 19; hour++) {
    // Slot at :00
    slots.push(`${hour.toString().padStart(2, "0")}:00`);
    // No second slot needed since 50min + 10min gap = 60min per slot
  }
  return slots;
}

export function getSlotEnd(startTime: string): string {
  const [h, m] = startTime.split(":").map(Number);
  const totalMinutes = h * 60 + m + 50;
  const endH = Math.floor(totalMinutes / 60);
  const endM = totalMinutes % 60;
  return `${endH.toString().padStart(2, "0")}:${endM.toString().padStart(2, "0")}`;
}

// Mock booked slots per psychologist (for demo purposes)
export function getMockBookedSlots(psychologistId: string): Record<string, string[]> {
  // Format: { "YYYY-MM-DD": ["09:00", "14:00"] }
  const today = new Date();
  const result: Record<string, string[]> = {};
  // Use psychologist id as seed for different patterns
  const seed = psychologistId === "voica-denise" ? 3 : 7;

  for (let i = 1; i <= 14; i++) {
    const date = new Date(today);
    date.setDate(date.getDate() + i);
    const day = date.getDay();
    if (day === 0 || day === 6) continue;

    const key = date.toISOString().split("T")[0];
    const allSlots = generateTimeSlots();
    const booked: string[] = [];
    const count = 2 + ((i * seed) % 3);
    const usedIndices = new Set<number>();
    for (let j = 0; j < count; j++) {
      let idx: number;
      do {
        idx = ((i * seed + j * 5) % allSlots.length);
      } while (usedIndices.has(idx));
      usedIndices.add(idx);
      booked.push(allSlots[idx]);
    }
    result[key] = booked.sort();
  }

  return result;
}
