export type Slot = {
  start: string; // HH:MM
  end: string;   // HH:MM
  booked: boolean;
};

import { Provider } from '../components/Appointments/ProviderSearch/ProviderCard';

// utility functions for time handling

export function parseTimeToMinutes(t: string) {
  const [hh, mm] = t.split(':').map((x) => parseInt(x, 10));
  return hh * 60 + mm;
}

export function minutesToTimeStr(m: number) {
  const hh = Math.floor(m / 60);
  const mm = m % 60;
  const pad = (n: number) => (n < 10 ? `0${n}` : `${n}`);
  return `${pad(hh)}:${pad(mm)}`;
}

export function weekdayFromDate(dateStr: string) {
  const d = new Date(dateStr + 'T00:00:00');
  // getDay: 0 (Sun) .. 6 (Sat)
  const n = d.getDay();
  const names = ['sunday','monday','tuesday','wednesday','thursday','friday','saturday'];
  return names[n];
}

export function generateSlotsForDate(provider: Provider, date: string, existingBooked: { start: string; end: string }[] = []): Slot[] {
  const day = weekdayFromDate(date);
  const availability = (provider as any).availability || {};
  const range = availability[day];
  if (!range || range.toLowerCase() === 'closed') return [];

  // range expected like "09:00-17:00"
  const [startStr, endStr] = range.split('-');
  const startM = parseTimeToMinutes(startStr);
  const endM = parseTimeToMinutes(endStr);
  const slotDuration = (provider as any).slotDuration || 30;

  const slots: Slot[] = [];
  for (let t = startM; t + slotDuration <= endM; t += slotDuration) {
    const slotStart = t;
    const slotEnd = t + slotDuration;
    const s = minutesToTimeStr(slotStart);
    const e = minutesToTimeStr(slotEnd);

    // check overlap with existingBooked
    const booked = existingBooked.some((b) => {
      const bStart = parseTimeToMinutes(b.start);
      const bEnd = parseTimeToMinutes(b.end);
      // overlap if bStart < slotEnd && bEnd > slotStart
      return bStart < slotEnd && bEnd > slotStart;
    });

    slots.push({ start: s, end: e, booked });
  }

  return slots;
}
