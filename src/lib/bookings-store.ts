import { generateTimeSlots } from "@/data/services";

const STORAGE_KEY = "eva-bookings";

export interface BookingEntry {
  psychologistId: string;
  date: string; // yyyy-MM-dd
  time: string; // HH:mm
}

function generateInitialBookings(): BookingEntry[] {
  const entries: BookingEntry[] = [];
  const today = new Date();
  const allSlots = generateTimeSlots();
  const psychologists = ["voica-denise", "ciorean-vasile"];

  psychologists.forEach((psyId, pIdx) => {
    const seed = pIdx === 0 ? 3 : 7;
    for (let i = 1; i <= 14; i++) {
      const date = new Date(today);
      date.setDate(date.getDate() + i);
      const day = date.getDay();
      if (day === 0 || day === 6) continue;

      const key = date.toISOString().split("T")[0];
      const count = 2 + ((i * seed) % 3);
      const usedIndices = new Set<number>();
      for (let j = 0; j < count; j++) {
        let idx: number;
        do {
          idx = (i * seed + j * 5) % allSlots.length;
        } while (usedIndices.has(idx));
        usedIndices.add(idx);
        entries.push({ psychologistId: psyId, date: key, time: allSlots[idx] });
      }
    }
  });

  return entries;
}

export function getBookings(): BookingEntry[] {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored) {
    try {
      return JSON.parse(stored);
    } catch {
      // fall through
    }
  }
  const initial = generateInitialBookings();
  localStorage.setItem(STORAGE_KEY, JSON.stringify(initial));
  return initial;
}

export function getBookedSlotsForPsychologist(psychologistId: string): Record<string, string[]> {
  const bookings = getBookings();
  const result: Record<string, string[]> = {};
  bookings
    .filter((b) => b.psychologistId === psychologistId)
    .forEach((b) => {
      if (!result[b.date]) result[b.date] = [];
      result[b.date].push(b.time);
    });
  // Sort each day's slots
  Object.values(result).forEach((arr) => arr.sort());
  return result;
}

export function addBooking(entry: BookingEntry): void {
  const bookings = getBookings();
  // Avoid duplicates
  const exists = bookings.some(
    (b) => b.psychologistId === entry.psychologistId && b.date === entry.date && b.time === entry.time
  );
  if (!exists) {
    bookings.push(entry);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(bookings));
  }
}

export function removeBooking(entry: BookingEntry): void {
  const bookings = getBookings().filter(
    (b) => !(b.psychologistId === entry.psychologistId && b.date === entry.date && b.time === entry.time)
  );
  localStorage.setItem(STORAGE_KEY, JSON.stringify(bookings));
}
